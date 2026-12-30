const BASE = import.meta.env?.VITE_API_URL || '/api';
export const TOKEN = 'skilltrack_token';

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem(TOKEN);
  let res;
  try {
    res = await fetch(BASE + path, {
      method, body: body && JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    });
  } catch {
    throw new Error('Can’t reach the server. Check that the backend is running.');
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) window.dispatchEvent(new Event('session-expired'));
    throw Object.assign(new Error(json.message || `Request failed (${res.status}). Try again shortly.`), { status: res.status });
  }
  return json.data;
}
