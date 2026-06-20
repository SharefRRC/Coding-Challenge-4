export interface Project {
  id: number;
  name: string;
  status: string;
  createdAt: string;
}

export interface AuthenticatedLocals {
  uid?: string;
  role?: string;
}