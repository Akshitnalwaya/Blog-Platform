const API_BASE = '/api';

export const getAllPosts = async () => {
  const response = await fetch(`${API_BASE}/posts`);
  return response.json();
};

export const getPost = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}`);
  return response.json();
};

export const createPost = async (postData) => {
  const response = await fetch(`${API_BASE}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(postData)
  });
  return response.json();
};

export const updatePost = async (id, postData) => {
  const response = await fetch(`${API_BASE}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(postData)
  });
  return response.json();
};

export const deletePost = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}`, {
    method: 'DELETE'
  });
  return response.json();
};

export const login = async (credentials) => {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  return response.json();
};

export const logout = async () => {
  const response = await fetch(`${API_BASE}/auth/logout`, {
    method: 'POST'
  });
  return response.json();
};

export const checkAuth = async () => {
  const response = await fetch(`${API_BASE}/auth/check`);
  return response.json();
};
