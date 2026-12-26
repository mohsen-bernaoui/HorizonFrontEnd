import axios, { type AxiosInstance } from "axios";

export const API_URL: string = (import.meta.env.VITE_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const token = () => localStorage.getItem("token");

// An expired or revoked session goes back to the sign-in page.
function expire() {
  localStorage.removeItem("token");
  window.location.assign("/login");
}

// The API refuses anything without a token, so every request to it carries one.
function signed(client: AxiosInstance) {
  client.interceptors.request.use((config) => {
    const value = token();
    if (value && `${config.baseURL ?? ""}${config.url}`.startsWith(API_URL)) config.headers.Authorization = value;
    return config;
  });
  client.interceptors.response.use(undefined, (error) => {
    if (error.response?.status === 401) expire();
    return Promise.reject(error);
  });
  return client;
}

signed(axios);

/** An axios client for one part of the API. */
export const createApi = (path: string) => signed(axios.create({ baseURL: `${API_URL}${path}`, withCredentials: true }));

/** `fetch` with the token. */
export async function apiFetch(url: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const value = token();
  if (value) headers.set("Authorization", value);
  const response = await fetch(url, { ...init, headers });
  if (response.status === 401) expire();
  return response;
}
