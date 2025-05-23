import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { config, corsOptions } from './config';
import verifyJWT from './middleware/verifyJWT.middleware';
import { ICommonRoute } from './model';
import { protectedRoutes, publicRoutes } from './routes/proxyRoutes';
import { loggerRequest } from './utils/logger';

const app = express();
const port = config.port;

app.use(express.json());

// Set security HTTP headers
app.use(helmet()); // Add Helmet middleware
app.use(cors(corsOptions)); // Enable CORS

// Proxy routes
publicRoutes.forEach((route: ICommonRoute) => {
  app.use(
    `/api${route.path}`,
    createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: {
        [`^/api${route.path}`]: route.path,
      },
    })
  );
});

protectedRoutes.forEach((route: ICommonRoute) => {
  app.use(
    `/api${route.path}`,
    verifyJWT,
    createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: {
        [`^/api${route.path}`]: '',
      },
    })
  );
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
