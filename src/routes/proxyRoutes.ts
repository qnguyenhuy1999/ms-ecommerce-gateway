import { SERVICES_URL } from "../config";
import { ICommonRoute } from "../model";

const publicRoutes: ICommonRoute[] = [
    {
        path: '/auth',
        target: SERVICES_URL.AUTH
    },
]

const protectedRoutes: ICommonRoute[] = [
    {
        path: '/user',
        target: SERVICES_URL.USER
    },
    {
        path: '/product',
        target: SERVICES_URL.PRODUCT
    },
    {
        path: '/order',
        target: SERVICES_URL.ORDER
    },
    {
        path: '/payment',
        target: SERVICES_URL.PAYMENT
    },
    {
        path: '/inventory',
        target: SERVICES_URL.INVENTORY
    },
    {
        path: '/administration',
        target: SERVICES_URL.ADMINISTRATION
    },
    {
        path: '/notification',
        target: SERVICES_URL.NOTIFICATION
    },
]

export { protectedRoutes, publicRoutes };