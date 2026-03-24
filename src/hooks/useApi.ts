import { useAuth } from "../context/AuthContext";

const BASE = import.meta.env.VITE_API_BE;

export const useApi = () => {
  const { token } = useAuth();

  const headers = (isJson = true): HeadersInit => ({
    ...(isJson ? { "Content-Type": "application/json" } : {}),
    Authorization: `Bearer ${token}`,
  });

  const get = async (path: string) => {
    const res = await fetch(`${BASE}${path}`, { headers: headers() });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Request gagal");
    return json;
  };

  const post = async (path: string, body: object | FormData) => {
    const isForm = body instanceof FormData;
    const res = await fetch(`${BASE}${path}`, {
      method: "POST",
      headers: headers(!isForm),
      body: isForm ? body : JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Request gagal");
    return json;
  };

  const put = async (path: string, body: object) => {
    const res = await fetch(`${BASE}${path}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Request gagal");
    return json;
  };

  const del = async (path: string) => {
    const res = await fetch(`${BASE}${path}`, {
      method: "DELETE",
      headers: headers(),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Request gagal");
    return json;
  };

  return { get, post, put, del };
};
