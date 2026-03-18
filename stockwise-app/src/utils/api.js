const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('stockwise_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function signupUser({ email, password }) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Signup failed');
  }
  return data;
}

export async function loginUser({ email, password }) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Login failed');
  }

  // Persist token for subsequent requests
  if (data.token) {
    localStorage.setItem('stockwise_token', data.token);
  }

  return data;
}

export async function fetchAllUsers() {
  const res = await fetch(`${API_BASE}/auth/admin/users`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch users');
  }
  return data;
}

export async function approveUserApi(id) {
  const res = await fetch(`${API_BASE}/auth/admin/users/${id}/approve`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to approve user');
  }
  return data;
}

export async function deleteUserApi(id) {
  const res = await fetch(`${API_BASE}/auth/admin/users/${id}`, {
    method: 'DELETE',
    headers: {
      ...getAuthHeaders(),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to delete user');
  }
  return data;
}

export async function updateUserPasswordApi(id, password) {
  const res = await fetch(`${API_BASE}/auth/admin/users/${id}/password`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to update password');
  }
  return data;
}

