import { protectedRoutes, publicRoutes } from "./constants";
import { ICommonRoute } from "./models";
import cors from "cors";
import express from "express";
import proxy from "express-http-proxy";
import helmet from "helmet";

import { config, corsOptions } from "@config";
import { authMiddleware, serverErrorMiddleware } from "@middlewares";
import { main as initMicroservices } from "@plugins";
import { eventManager } from "@services";

const app = express();
const port = config.port;

app.use(helmet());
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

type ProxyResData = string | Buffer<ArrayBufferLike> | Promise<string | Buffer<ArrayBufferLike>>;

async function startServer() {
  try {
    await initMicroservices();

    app.listen(port, () => {
      console.log(`🚀 Gateway Service is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("❌ Failed to start Gateway server:", error);
    process.exit(1);
  }
}

protectedRoutes.forEach(({ path, subPath, target }: ICommonRoute) => {
  app.use(
    `${path}${subPath}`,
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

publicRoutes.forEach(({ path, subPath, target }: ICommonRoute) => {
  app.use(
    `${path}${subPath}`,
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

app.use(serverErrorMiddleware);

startServer();
