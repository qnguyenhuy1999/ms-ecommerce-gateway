import { NextFunction, Request, Response } from "express";

import { SERVICES_URL } from "@config";
import { ERROR_RESPONSE_MESSAGE, USER_ENDPOINT } from "@constants";
import { EHttpStatusCode } from "@enums";
import { IJwTPayload, IUser } from "@models";
import { axiosInstance, cacheGet, cacheSet } from "@plugins";
import { decodeToken, getUserAccessToken, verifyToken } from "@utils";

const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accessToken = getUserAccessToken(req);
    const isValidToken = verifyToken(accessToken as string);

    if (!accessToken || !isValidToken) {
      res
        .status(EHttpStatusCode.Unauthorized)
        .clearCookie("refresh_token")
        .json({ status: EHttpStatusCode.Unauthorized, data: null, message: ERROR_RESPONSE_MESSAGE.tokenInvalid });
      return;
    }

    const decoded = decodeToken(accessToken) as IJwTPayload;
    const { userId } = decoded;

    let userData = (await cacheGet(`user:${userId}`)) as IUser;
    if (userData) {
      req.user = userData;
      next();
      return;
    }

    let role = null;

    const { data: userInfo } = await axiosInstance.get(`${SERVICES_URL.USER}${USER_ENDPOINT.GET_CURRENT_USER_PROFILE}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!userInfo) {
      res
        .status(EHttpStatusCode.Unauthorized)
        .clearCookie("refresh_token")
        .json({ status: EHttpStatusCode.Unauthorized, data: null, message: ERROR_RESPONSE_MESSAGE.tokenInvalid });
      return;
    }

    if (decoded?.roleId) {
      role = await axiosInstance.get(`${SERVICES_URL.PERMISSION}/${decoded.roleId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
    }

    userData = {
      ...userInfo.data,
      role: role,
    };

    await cacheSet(`user:${userId}`, userData);
    next();
  } catch (error) {
    res.status(EHttpStatusCode.Unauthorized).json({ status: EHttpStatusCode.Unauthorized, data: null, message: ERROR_RESPONSE_MESSAGE.tokenInvalid });
  }
};

export default authMiddleware;
