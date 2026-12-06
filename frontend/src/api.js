// Small wrapper around fetch for the İTÜ Café backend.

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.message ?? `Request failed (${response.status})`);
  }
  return body;
}

export const api = {
  login: (username, password) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  getMenu: () => request('/api/coffees'),
  getUser: (userId) => request(`/api/users/${userId}`),
  getPurchases: (userId) => request(`/api/users/${userId}/purchases`),
  buy: (userId, coffeeId) =>
    request('/api/purchases', { method: 'POST', body: JSON.stringify({ userId, coffeeId }) }),
};
