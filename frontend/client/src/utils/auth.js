export const TOKEN_KEY = 'slc_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export const authHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// 🔥 ADD THIS LINE (your IP)
const API_BASE = "http://10.116.200.232:5001";

export const apiFetch = async (path, options = {}) => {
  const res = await fetch(`${API_BASE}/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...options.headers
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  return res.json();
};