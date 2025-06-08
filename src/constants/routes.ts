import { SERVICES_URL } from "@config";
import { ICommonRoute } from "@models";

const publicRoutes: ICommonRoute[] = [
  {
    path: "/",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/login",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/register",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/google",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/google/callback",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/facebook",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/facebook/callback",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/forgot-password",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/reset-password",
    target: SERVICES_URL.USER,
  },
];

const protectedRoutes: ICommonRoute[] = [
  {
    path: "/auth/logout",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/refresh-token",
    target: SERVICES_URL.USER,
  },
  {
    path: "/auth/change-password",
    target: SERVICES_URL.USER,
  },
  {
    path: "/permissions",
    target: SERVICES_URL.PERMISSION,
  },
  // {
  //   path: "/product",
  //   target: SERVICES_URL.PRODUCT,
  // },
  // {
  //   path: "/order",
  //   target: SERVICES_URL.ORDER,
  // },
  // {
  //   path: "/payment",
  //   target: SERVICES_URL.PAYMENT,
  // },
  // {
  //   path: "/inventory",
  //   target: SERVICES_URL.INVENTORY,
  // },
  // {
  //   path: "/administration",
  //   target: SERVICES_URL.ADMINISTRATION,
  // },
  // {
  //   path: "/notification",
  //   target: SERVICES_URL.NOTIFICATION,
  // },
];

export { protectedRoutes, publicRoutes };
