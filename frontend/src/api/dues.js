const BASE = '/api/dues';

function getToken() {
  const raw = localStorage.getItem('duesafe_auth');
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed.token || null;
  } catch {
    return raw;
  }
}

async function request(url, options = {}) {
  const token = getToken();

  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization:`Bearer ${token}`} : {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getDues = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return request(`${BASE}?${qs}`);
};
export const getStats = () => request(`${BASE}/stats`);
export const createDue = (body) => request(BASE, { method: 'POST', body: JSON.stringify(body) });
export const updateDue = (id, body) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const markPaid = (id) => request(`${BASE}/${id}/pay`, { method: 'PATCH' });
export const deleteDue = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
