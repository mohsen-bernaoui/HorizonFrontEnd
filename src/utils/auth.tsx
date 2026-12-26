import { jwtDecode } from "jwt-decode";

type Session = { role: string; username: string; exp?: number };

// A token that cannot be read, or has expired, means signed out.
const session = (): Session | null => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const claims = jwtDecode<Session>(token);
    if (!claims.exp || claims.exp * 1000 > Date.now()) return claims;
  } catch {
    // not a token
  }
  localStorage.removeItem("token");
  return null;
};

export const getUserRole = () => session()?.role ?? null;
export const getUserName = () => session()?.username ?? null;
