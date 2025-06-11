import { IRoleResponse } from "./role";

interface IUser {
  userId?: string;
  email?: string;
  password?: string;
  roleId?: string;
  googleId?: string;
  accessToken?: string;
  refreshToken?: string;
  isVerified?: boolean;
  isLocked?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface IUserProfile extends IUser {
  role?: IRoleResponse;
}

interface IJwTPayload {
  userId?: string;
  email?: string;
  roleId?: string;
}

export { IJwTPayload, IUser, IUserProfile };
