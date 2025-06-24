import { NextFunction, Request, Response } from "express";

import { EHttpStatusCode } from "@enums";
import { MiddlewareError } from "@models";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const serverErrorMiddleware = (err: MiddlewareError, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AggregateError) {
    if (Array.isArray(err.errors)) {
      err.errors.forEach((subErr: MiddlewareError, idx: number) => {
        console.error(`  [${idx + 1}]`, subErr?.stack || subErr);
      });
    }
  } else {
    console.error(`[Error]`, err.stack || err);
  }

  res.status(EHttpStatusCode.InternalServerError).json({
    status: EHttpStatusCode.InternalServerError,
    message: err.message,
    data: null,
  });
};

export default serverErrorMiddleware;
