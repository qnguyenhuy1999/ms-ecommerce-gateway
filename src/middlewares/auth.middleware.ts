import { NextFunction, Request, Response } from "express";

import { ERROR_RESPONSE_MESSAGE } from "@constants";
import { EHttpStatusCode } from "@enums";
import { verifyTokenAsync } from "@utils";

const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const headers = req.headers;
  const accessToken = headers["access-token"];

  if (!accessToken) {
    res
      .status(EHttpStatusCode.Unauthorized)
      .clearCookie("refresh_token")
      .json({ status: EHttpStatusCode.Unauthorized, data: null, message: ERROR_RESPONSE_MESSAGE.tokenInvalid });
    return;
  }

  try {
    // call user repository there to verify the token
    const user = await verifyTokenAsync(accessToken as string);

    if (!user?.userId) {
      res
        .status(EHttpStatusCode.Unauthorized)
        .clearCookie("refresh_token")
        .json({ status: EHttpStatusCode.Unauthorized, data: null, message: ERROR_RESPONSE_MESSAGE.tokenInvalid });
      return;
    }

    next();
  } catch (error) {
    res.status(EHttpStatusCode.Unauthorized).json({ status: EHttpStatusCode.Unauthorized, data: null, message: ERROR_RESPONSE_MESSAGE.tokenInvalid });
  }
};

export default authMiddleware;
