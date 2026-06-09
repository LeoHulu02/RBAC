export type UserRole = "admin" | "employee";

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface SessionUser extends Omit<User, "password"> {
  permissions: string[];
  roleLabel: string;
}

export interface Session {
  user: SessionUser;
  loggedInAt: string;
  expiresAt: string;
}
