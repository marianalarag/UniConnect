const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.mensaje || 'No se pudo completar la solicitud');
  }

  return data;
}

export const api = {
  health: () => request('/health'),
  buscarUsuarios: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') query.append(key, value);
    });
    return request(`/usuarios/buscar?${query.toString()}`);
  },
  obtenerUsuario: (id) => request(`/usuarios/${id}`),
  actualizarUsuario: (id, payload) =>
    request(`/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  crearConexion: (payload) =>
    request('/conexiones', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  actualizarConexion: (id, estado) =>
    request(`/conexiones/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ estado })
    }),
  listarPendientes: (usuarioId) => request(`/conexiones/pendientes/${usuarioId}`),
  listarConexiones: (usuarioId) => request(`/usuarios/${usuarioId}/conexiones`),
  crearPublicacion: (payload) =>
    request('/publicaciones', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  obtenerFeed: (usuarioId) => request(`/feed/${usuarioId}`),
  alternarLike: (publicacionId, usuarioId) =>
    request(`/publicaciones/${publicacionId}/like`, {
      method: 'POST',
      body: JSON.stringify({ usuario_id: usuarioId })
    }),
  listarComentarios: (publicacionId) => request(`/publicaciones/${publicacionId}/comentarios`),
  crearComentario: (publicacionId, payload) =>
    request(`/publicaciones/${publicacionId}/comentarios`, {
      method: 'POST',
      body: JSON.stringify(payload)
    })
};
