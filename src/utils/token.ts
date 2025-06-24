import { InternalAxiosRequestConfig } from "axios";
import { Request } from "express";

const getUserAccessToken = (req: InternalAxiosRequestConfig | Request): string | null => {
  const authHeader: string = req.headers.authorization;
  if (!authHeader) {
    return null;
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return null;
  }

  return token;
};

export { getUserAccessToken };
