const BASE = '/api/auth';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

// Register API
export const registerUser = (body) => {
  return request(`${BASE}/register`, {
    method: 'POST',
    body: JSON.stringify(body)
  });
};

// Login API
export const loginUser = (body) => {
  return request(`${BASE}/login`, {
    method: 'POST',
    body: JSON.stringify(body)
  });
};