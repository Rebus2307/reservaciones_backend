import api from "./client";

export const authApi = {
  me: () => api.get("/auth/me").then((r) => r.data),
};

export const cuartosApi = {
  listar: () => api.get("/cuartos").then((r) => r.data),
  disponibles: () => api.get("/cuartos/disponibles").then((r) => r.data),
  obtener: (id) => api.get(`/cuartos/${id}`).then((r) => r.data),
  crear: (dto) => api.post("/cuartos", dto).then((r) => r.data),
  actualizar: (id, dto) => api.put(`/cuartos/${id}`, dto).then((r) => r.data),
  disponibilidad: (id, disponible) =>
    api.patch(`/cuartos/${id}/disponibilidad`, { disponible }).then((r) => r.data),
  eliminar: (id) => api.delete(`/cuartos/${id}`),
};

export const reservacionesApi = {
  listar: () => api.get("/reservaciones").then((r) => r.data),
  obtener: (id) => api.get(`/reservaciones/${id}`).then((r) => r.data),
  porUsuario: (idUsuario) =>
    api.get(`/reservaciones/usuario/${idUsuario}`).then((r) => r.data),
  porCuarto: (idCuarto) =>
    api.get(`/reservaciones/cuarto/${idCuarto}`).then((r) => r.data),
  crear: (dto) => api.post("/reservaciones", dto).then((r) => r.data),
  actualizar: (id, dto) =>
    api.put(`/reservaciones/${id}`, dto).then((r) => r.data),
  cancelar: (id) =>
    api.patch(`/reservaciones/${id}/cancelar`).then((r) => r.data),
  eliminar: (id) => api.delete(`/reservaciones/${id}`),
};
