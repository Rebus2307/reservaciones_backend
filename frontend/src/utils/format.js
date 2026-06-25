export const money = (n) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  }).format(Number(n || 0));

export const fecha = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
  return d.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const noches = (entrada, salida) => {
  if (!entrada || !salida) return 0;
  const a = new Date(entrada);
  const b = new Date(salida);
  return Math.max(0, Math.round((b - a) / 86400000));
};

// Convierte errores del backend (CustomErrorRecord) a un texto legible.
export function mensajeError(err) {
  const data = err?.response?.data;
  if (!data) return "No se pudo conectar con el servidor. Verifica que el Back End esté en ejecución.";
  if (typeof data === "string") return data;
  if (data.message) return data.message;
  if (data.error) return data.error;
  return "Ocurrió un error inesperado.";
}
