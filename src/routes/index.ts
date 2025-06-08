import { Request, Router } from "express";
import { ClientRequest } from "http";
import { createProxyMiddleware } from "http-proxy-middleware";
import { protectedRoutes, publicRoutes } from "../constants/routes";
import { authMiddleware } from "../middleware";
import { ICommonRoute } from "../model";

const router = Router();

const handleProxyReq = (proxyReq: ClientRequest, req: Request) => {
  if (req.body && ["POST", "PUT", "PATCH"].includes(req.method)) {
    const bodyData = JSON.stringify(req.body);
    proxyReq.setHeader("Content-Type", "application/json");
    proxyReq.setHeader("Content-Length", Buffer.byteLength(bodyData));
    proxyReq.write(bodyData);
  }
};

publicRoutes.forEach((route: ICommonRoute) => {
  router.use(
    route.path,
    createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: {
        [`^${route.path}`]: "",
      },
      onProxyReq: handleProxyReq,
    } as any)
  );
});

protectedRoutes.forEach((route: ICommonRoute) => {
  router.use(
    route.path,
    createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: {
        [`^${route.path}`]: "",
      },
      onProxyReq: handleProxyReq,
    } as any),
    authMiddleware
  );
});

export default router;
