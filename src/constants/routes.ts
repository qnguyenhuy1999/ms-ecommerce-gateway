import { SERVICES_URL } from "@config";
import { ICommonRoute } from "@models";

const AUTH_ENDPOINT = {
  REFRESH: "/refresh-token",
};

const USER_ENDPOINT = {
  GET_CURRENT_USER_PROFILE: "/info",
};

const publicRoutes: ICommonRoute[] = [
  {
    path: "/users",
    subPath: "",
    target: SERVICES_URL.USER,
  },
];

const protectedRoutes: ICommonRoute[] = [
  {
    path: `/users`,
    subPath: "/logout",
    target: SERVICES_URL.USER,
  },
  {
    path: `/users`,
    subPath: "/refresh-token",
    target: SERVICES_URL.USER,
  },
  {
    path: `/users`,
    subPath: "/info",
    target: SERVICES_URL.USER,
  },
  {
    path: `/users`,
    subPath: "/update-password",
    target: SERVICES_URL.USER,
  },
  {
    path: "/permissions",
    subPath: "",
    target: SERVICES_URL.PERMISSION,
  },
  {
    path: "/products",
    subPath: "",
    target: SERVICES_URL.PRODUCT,
  },
  {
    path: "/orders",
    subPath: "",
    target: SERVICES_URL.ORDER,
  },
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

export { AUTH_ENDPOINT, protectedRoutes, publicRoutes, USER_ENDPOINT };
