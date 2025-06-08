import jwt, { SignOptions } from "jsonwebtoken";
import { config, EXPIRE_TOKEN } from "../config";

export function generateToken(
  payload: Record<string, any>,
  options: SignOptions = {
    expiresIn: EXPIRE_TOKEN.general,
  }
): string {
  return jwt.sign(payload, config.JWT_SECRET, options);
}

export function verifyToken(token: string) {
  return jwt.verify(token, config.JWT_SECRET);
}

export function decodeToken(token: string) {
  return jwt.decode(token);
}

export function verifyTokenAsync(token: string | undefined): Promise<any> {
  if (typeof token !== "string") {
    return Promise.reject(new Error("Invalid token format"));
  }

  return new Promise((resolve, reject) => {
    jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
      if (err) return reject(err);
      resolve(decoded);
    });
  });
}
