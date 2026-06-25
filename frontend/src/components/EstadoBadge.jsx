const MAP = {
  ACTIVA:    { txt: "Activa",    cls: "bg-pine/10 text-pine" },
  CANCELADA: { txt: "Cancelada", cls: "bg-wine/10 text-wine" },
  FINALIZADA:{ txt: "Finalizada",cls: "bg-ink/8 text-ink/55" },
};

export default function EstadoBadge({ estado }) {
  const m = MAP[estado] || { txt: estado || "—", cls: "bg-ink/8 text-ink/55" };
  return <span className={`chip ${m.cls}`}>{m.txt}</span>;
}
