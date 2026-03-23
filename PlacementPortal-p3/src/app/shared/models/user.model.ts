// user.model.ts
export interface User {
  id: number;              // unique id
  name: string;            // full name
  email: string;           // login email
  password: string;        // plain for now (mock phase only)
  role: 'Student' | 'Company' | 'Admin'; // RBAC role
}