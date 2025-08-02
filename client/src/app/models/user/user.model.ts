export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  roles?: string[];
}

export interface AuthResponseDto {
  isSuccess: boolean;
  message: string;
  token?: string;
}

export interface UserDetailDto {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  phoneNumberConfirmed?: boolean;
  accessFailedCount?: number;
  roles: string[];
}

export interface RoleDto {
  id: string;
  name: string;
  totalUsers: number;
}

export interface RoleAssignDto {
  userId: string;
  roleId: string;
}
