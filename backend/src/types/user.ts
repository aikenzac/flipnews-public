export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatarUrl: string | null;
}

export type PublicUser = Omit<User, "password">;

export function toPublicUser(user: User): PublicUser {
  const { password, ...rest } = user;
  return rest;
}
