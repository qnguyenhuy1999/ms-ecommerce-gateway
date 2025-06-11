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
    target: SERVICES_URL.USER,
  },
];

const protectedRoutes: ICommonRoute[] = [
  {
    path: `/users/logout`,
    target: SERVICES_URL.USER,
  },
  {
    path: `/users/refresh-token`,
    target: SERVICES_URL.USER,
  },
  {
    path: `/users/change-password`,
    target: SERVICES_URL.USER,
  },
  {
    path: `/users/info`,
    target: SERVICES_URL.USER,
  },
  {
    path: `/users/info/:id`,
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

export { AUTH_ENDPOINT, protectedRoutes, publicRoutes, USER_ENDPOINT };
