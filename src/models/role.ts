interface IPermission {
  adminPermissionId?: string;
  permissionCode?: string;
  name?: string;
  description?: string;
}

interface IRole {
  adminRoleId: string;
  roleCode?: string;
  name: string;
  description?: string;
}

interface IRoleResponse {
  adminRoleId: string;
  // TODO: Update role code using default
  roleCode?: string;
  name: string;
  description?: string;
  permissions: IPermission[];
}

interface IUpdateRoleRequest {
  adminRoleId: string;
  name: string;
  description?: string;
  permissions: IPermission[];
}

type ICreateRoleRequest = Omit<IUpdateRoleRequest, "adminRoleId">;

type ICreateRoleResponse = IRoleResponse;

export { ICreateRoleRequest, ICreateRoleResponse, IPermission, IRole, IRoleResponse, IUpdateRoleRequest };
