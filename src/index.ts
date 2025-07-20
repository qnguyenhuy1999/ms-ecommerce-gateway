import { protectedRoutes, publicRoutes } from "./constants";
import { ICommonRoute } from "./models";
import cors from "cors";
import express from "express";
import proxy from "express-http-proxy";
import helmet from "helmet";

import { config, corsOptions } from "@config";
import { authMiddleware, serverErrorMiddleware } from "@middlewares";
import { shutdownServices, startServices } from "@plugins";

const app = express();
const PORT = config.port;

app.use(helmet());
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

type ProxyResData = string | Buffer<ArrayBufferLike> | Promise<string | Buffer<ArrayBufferLike>>;

async function startServer() {
  try {
    await startServices();

    const server = app.listen(PORT, () => {
      console.log("🚀 Gateway Service is running on http://localhost:" + PORT);
    });

    const graceful = async (): Promise<void> => {
      console.log("Shutting down...");
      server.close();
      await shutdownServices();
      process.exit(0);
    };

    process.on("SIGINT", () => {
      graceful().catch((err) => console.error(err));
    });
    process.on("SIGTERM", () => {
      graceful().catch((err) => console.error(err));
    });
  } catch (error) {
    console.error("Failed to start server:", error);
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

app.use(serverErrorMiddleware);

startServer();
