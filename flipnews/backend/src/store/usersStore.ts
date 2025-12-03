import { User } from "../types/user";

let users: User[] = [];

function generateId(): string {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
}

export function getUsers(): User[] {
  return users;
}

export function findUserByEmail(email: string): User | undefined {
  return users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
}

export function findUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function addUser(input: {
  name: string;
  email: string;
  password: string;
}): User {
  const user: User = {
    id: generateId(),
    name: input.name.trim(),
    email: input.email.trim(),
    password: input.password,
    avatarUrl: null
  };
  users.push(user);
  return user;
}

export function updateUser(user: User): User {
  const idx = users.findIndex((u) => u.id === user.id);
  if (idx !== -1) {
    users[idx] = user;
  }
  return user;
}

export function deleteUser(id: string): boolean {
  const before = users.length;
  users = users.filter((u) => u.id !== id);
  return users.length < before;
}
