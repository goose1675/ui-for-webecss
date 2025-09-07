const API_BASE_URL = import.meta.env.VITE_API_URL;

// Blog APIs
export async function getBlogs() {
  const res = await fetch(`${API_BASE_URL}/blogs`);
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
}

export async function createBlog(blog: any) {
  const res = await fetch(`${API_BASE_URL}/blogs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blog)
  });
  if (!res.ok) throw new Error("Failed to create blog");
  return res.json();
}

export async function deleteBlog(blogId: number, password: string) {
  const res = await fetch(`${API_BASE_URL}/blogs/${blogId}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  });
  if (!res.ok) throw new Error("Failed to delete blog");
  return res;
}

export async function updateBlog(blogId: number, blog: any) {
  const res = await fetch(`${API_BASE_URL}/blogs/${blogId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blog)
  });
  if (!res.ok) throw new Error("Failed to update blog");
  return res.json();
}

export async function likeBlog(blogId: number) {
  const res = await fetch(`${API_BASE_URL}/blogs/${blogId}/like`, {
    method: 'PUT'
  });
  if (!res.ok) throw new Error("Failed to like blog");
  return res.json();
}

// User APIs
export async function getUsers() {
  const res = await fetch(`${API_BASE_URL}/users`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export async function createUser(user: any) {
  const res = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });
  if (!res.ok) throw new Error("Failed to create user");
  return res.json();
}

export async function updateUser(userId: number, user: any) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
}

export async function deleteUser(userId: number) {
  const res = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error("Failed to delete user");
  return res;
}