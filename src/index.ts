import { protectedRoutes, publicRoutes } from "./constants";
import { authMiddleware } from "./middlewares";
import { ICommonRoute } from "./models";
import cors from "cors";
import express from "express";
import proxy from "express-http-proxy";
import helmet from "helmet";

import { config, corsOptions } from "@config";
import { main as initMicroservices } from "@plugins";
import { eventManager } from "@services/event-manager.service";
import { gracefulShutdown } from "@utils/graceful-shutdown";

const app = express();
const port = config.port;

// Set security HTTP headers
app.use(helmet()); // Add Helmet middleware
app.use(cors(corsOptions)); // Enable CORS

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

type ProxyResData = string | Buffer<ArrayBufferLike> | Promise<string | Buffer<ArrayBufferLike>>;

// Initialize microservices and start server
async function startServer() {
  try {
    // Initialize microservices (Kafka, RabbitMQ, Elasticsearch)
    await initMicroservices();
    console.log("✅ Microservices initialized");

    // Register EventManager cleanup
    gracefulShutdown.registerCleanup(async () => {
      return new Promise<void>((resolve) => {
        server.close(() => {
          console.log("HTTP server closed");
          resolve();
        });
      });
    }, "EventManager");

    const server = app.listen(port, () => {
      console.log(`🚀 Gateway Service is running on http://localhost:${port}`);
      console.log(`📊 Monitoring: ${eventManager.getPendingRequestCount()} pending requests`);
    });

    // Register server cleanup
    gracefulShutdown.registerCleanup(async () => {
      return new Promise<void>((resolve) => {
        server.close(() => {
          console.log("HTTP server closed");
          resolve();
        });
      });
    }, "HTTP Server");
  } catch (error) {
    console.error("❌ Failed to start Gateway server:", error);
    process.exit(1);
  }
}

// #region routes
publicRoutes.forEach(({ path, target }: ICommonRoute) => {
  app.use(
    path,
    proxy(target, {
      proxyReqPathResolver: (req) => {
        const newPath = req.originalUrl.startsWith(path) ? req.originalUrl.slice(path.length) : req.originalUrl;
        return newPath || "/";
      },
      proxyReqBodyDecorator: (body: object) => {
        return body;
      },
      userResDecorator: (proxyRes, proxyResData: ProxyResData) => {
        return proxyResData;
      },
    })
  );
});

protectedRoutes.forEach(({ path, target }: ICommonRoute) => {
  app.use(
    path,
    authMiddleware,
    proxy(target, {
      proxyReqPathResolver: (req) => {
        const newPath = req.originalUrl.startsWith(path) ? req.originalUrl.slice(path.length) : req.originalUrl;
        return newPath || "/";
      },
      proxyReqBodyDecorator: (body: object) => {
        return body;
      },
      userResDecorator: (proxyRes, proxyResData: ProxyResData) => {
        return proxyResData;
      },
    })
  );
});
// #endregion routes

// Health check endpoint
app.get("/health", (req, res) => {
  const pendingRequests = eventManager.getPendingRequestCount();
  res.json({
    status: "healthy",
    service: "gateway",
    timestamp: new Date().toISOString(),
    pendingRequests,
    uptime: process.uptime(),
  });
});

// Start the server
startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
