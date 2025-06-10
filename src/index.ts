import { protectedRoutes, publicRoutes } from "./constants";
import { authMiddleware } from "./middlewares";
import { ICommonRoute } from "./models";
import { main } from "./plugins/micro-services";
import cors from "cors";
import express from "express";
import proxy from "express-http-proxy";
import helmet from "helmet";

import { config, corsOptions } from "@config";

const app = express();
const port = config.port;

// Set security HTTP headers
app.use(helmet()); // Add Helmet middleware
app.use(cors(corsOptions)); // Enable CORS

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

main().catch(console.error);

// #region routes
publicRoutes.forEach(({ path, target }: ICommonRoute) => {
  app.use(
    path,
    proxy(target, {
      proxyReqPathResolver: (req) => {
        const newPath = req.originalUrl.startsWith(path) ? req.originalUrl.slice(path.length) : req.originalUrl;
        return newPath || "/";
      },
      proxyReqBodyDecorator: (body) => {
        return body;
      },
      userResDecorator: async (proxyRes, proxyResData) => {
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
      proxyReqBodyDecorator: (body) => {
        return body;
      },
      userResDecorator: async (proxyRes, proxyResData) => {
        return proxyResData;
      },
    })
  );
});
// #endregion routes

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
