export interface Theme {
  id: number;
  name: string;
  colors: any;
}

export interface User {
  id: number;
  email: string;
  name: string;
  avatarUrl?: string;
  theme?: string;
  role?: string;
}
