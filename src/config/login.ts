import { SignOptions } from "jsonwebtoken";

const EXPIRE_TOKEN: Record<string, SignOptions["expiresIn"]> = {
  general: "1h",
  accessToken: "15m",
  refreshToken: "7d",
};

export { EXPIRE_TOKEN };
