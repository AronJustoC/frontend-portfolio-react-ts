import { api } from "./api";

interface LoginCredencials {
  email: string;
  password: string;
}
interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export async function login(
  credentials: LoginCredencials,
): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/login", credentials);
  return response;
}
export function logout(): void {
  // En un caso real, aquí eliminarías el token de localStorage o de tu estado global.
  // localStorage.removeItem('authToken');
  console.log("Usuario ha cerrado sesión.");
}
