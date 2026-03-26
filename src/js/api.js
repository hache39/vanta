// ─── Cliente de la API ───
const BASE_URL = 'http://127.0.0.1:8000';

async function request(method, endpoint, body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${endpoint}`, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Error ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// ─── Usuarios ───
export const apiUsuarios = {
  getAll:  ()           => request('GET',    '/usuarios/'),
  getOne:  (id)         => request('GET',    `/usuarios/${id}`),
  create:  (data)       => request('POST',   '/usuarios/', data),
  update:  (id, data)   => request('PUT',    `/usuarios/${id}`, data),
  delete:  (id)         => request('DELETE', `/usuarios/${id}`),
};

// ─── Productos ───
export const apiProductos = {
  getAll:  ()           => request('GET',    '/productos/'),
  getOne:  (id)         => request('GET',    `/productos/${id}`),
  create:  (data)       => request('POST',   '/productos/', data),
  update:  (id, data)   => request('PUT',    `/productos/${id}`, data),
  delete:  (id)         => request('DELETE', `/productos/${id}`),
};
