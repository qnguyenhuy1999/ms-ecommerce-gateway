import jwt, { SignOptions } from "jsonwebtoken";

import { EXPIRE_TOKEN, config } from "@config";

export function generateToken(
  payload: Record<string, any>,
  options: SignOptions = {
    expiresIn: EXPIRE_TOKEN.general,
  }
): string {
  return jwt.sign(payload, config.JWT_SECRET, options);
}

export function verifyToken(token: string | undefined | null): boolean {
  if (!token) return false;
  try {
    jwt.verify(token, config.JWT_SECRET);
    return true;
  } catch (error) {
    console.error("Token verification failed:", error);
    return false;
  }
}

export function decodeToken(token: string) {
  return jwt.decode(token);
}
