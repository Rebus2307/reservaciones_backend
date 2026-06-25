import { useEffect, useState } from "react";
import { cuartosApi } from "../api/services";
import { money, noches, mensajeError } from "../utils/format";

export default function ReservacionForm({ user, isAdmin, onSubmit, onCancel, busy }) {
  const [cuartos, setCuartos] = useState([]);
  const [form, setForm] = useState({
    idUsuario: user?.idUsuario || "",
    idCuarto: "",
    fechaEntrada: "",
    fechaSalida: "",
  });
  const [errs, setErrs] = useState({});
  const [loadErr, setLoadErr] = useState("");

  useEffect(() => {
    cuartosApi.disponibles()
      .then(setCuartos)
      .catch((e) => setLoadErr(mensajeError(e)));
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const cuartoSel = cuartos.find((c) => String(c.id) === String(form.idCuarto));
  const n = noches(form.fechaEntrada, form.fechaSalida);
  const total = cuartoSel ? n * Number(cuartoSel.precio) : 0;

  function validar() {
    const e = {};
    if (!form.idUsuario) e.idUsuario = "Requerido.";
    if (!form.idCuarto) e.idCuarto = "Elige una habitación.";
    if (!form.fechaEntrada) e.fechaEntrada = "Requerida.";
    if (!form.fechaSalida) e.fechaSalida = "Requerida.";
    if (form.fechaEntrada && form.fechaSalida && form.fechaSalida <= form.fechaEntrada)
      e.fechaSalida = "Debe ser posterior a la entrada.";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  function submit() {
    if (!validar()) return;
    onSubmit({
      idUsuario: Number(form.idUsuario),
      idCuarto: Number(form.idCuarto),
      fechaEntrada: form.fechaEntrada,
      fechaSalida: form.fechaSalida,
    });
  }

  const hoy = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-4">
      {loadErr && (
        <div className="text-sm text-wine bg-wine/8 border border-wine/15 rounded-lg px-3 py-2">{loadErr}</div>
      )}

      {isAdmin && (
        <div>
          <label className="label">ID de usuario</label>
          <input className="field" type="number" value={form.idUsuario}
            onChange={set("idUsuario")} placeholder="1" />
          {errs.idUsuario && <p className="text-[11px] text-wine mt-1">{errs.idUsuario}</p>}
        </div>
      )}

      <div>
        <label className="label">Habitación</label>
        <select className="field" value={form.idCuarto} onChange={set("idCuarto")}>
          <option value="">Selecciona una habitación disponible…</option>
          {cuartos.map((c) => (
            <option key={c.id} value={c.id}>
              N.º {c.numero} · {c.tipo} · {money(c.precio)}/noche
            </option>
          ))}
        </select>
        {errs.idCuarto && <p className="text-[11px] text-wine mt-1">{errs.idCuarto}</p>}
        {!loadErr && cuartos.length === 0 && (
          <p className="text-[11px] text-ink/45 mt-1">No hay habitaciones disponibles en este momento.</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Entrada</label>
          <input className="field" type="date" min={hoy} value={form.fechaEntrada} onChange={set("fechaEntrada")} />
          {errs.fechaEntrada && <p className="text-[11px] text-wine mt-1">{errs.fechaEntrada}</p>}
        </div>
        <div>
          <label className="label">Salida</label>
          <input className="field" type="date" min={form.fechaEntrada || hoy} value={form.fechaSalida} onChange={set("fechaSalida")} />
          {errs.fechaSalida && <p className="text-[11px] text-wine mt-1">{errs.fechaSalida}</p>}
        </div>
      </div>

      {cuartoSel && n > 0 && (
        <div className="bg-pine/5 border border-pine/10 rounded-lg px-4 py-3 flex items-center justify-between">
          <span className="text-sm text-ink/60">{n} {n === 1 ? "noche" : "noches"} · {money(cuartoSel.precio)}</span>
          <span className="font-display text-xl text-pine">{money(total)}</span>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button className="btn-ghost flex-1" onClick={onCancel} disabled={busy}>Cancelar</button>
        <button className="btn-primary flex-1" onClick={submit} disabled={busy}>
          {busy ? "Reservando…" : "Confirmar reservación"}
        </button>
      </div>
    </div>
  );
}
