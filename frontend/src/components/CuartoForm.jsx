import { useState } from "react";

const VACIO = { tipo: "", numero: "", precio: "", numeroCamas: "" };

export default function CuartoForm({ inicial, onSubmit, onCancel, busy }) {
  const [form, setForm] = useState(inicial || VACIO);
  const [errs, setErrs] = useState({});

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function validar() {
    const e = {};
    if (!form.tipo || form.tipo.trim().length < 4) e.tipo = "Mínimo 4 caracteres.";
    if (!form.numero || Number(form.numero) <= 0) e.numero = "Debe ser positivo.";
    if (!form.precio || Number(form.precio) <= 0) e.precio = "Debe ser mayor a 0.";
    if (!form.numeroCamas || Number(form.numeroCamas) < 1) e.numeroCamas = "Al menos 1 cama.";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  function submit() {
    if (!validar()) return;
    onSubmit({
      tipo: form.tipo.trim(),
      numero: Number(form.numero),
      precio: Number(form.precio),
      numeroCamas: Number(form.numeroCamas),
    });
  }

  const F = ({ k, label, ...rest }) => (
    <div>
      <label className="label">{label}</label>
      <input className="field" value={form[k]} onChange={set(k)} {...rest} />
      {errs[k] && <p className="text-[11px] text-wine mt-1">{errs[k]}</p>}
    </div>
  );

  return (
    <div className="space-y-4">
      <F k="tipo" label="Tipo de habitación" placeholder="Suite Presidencial" />
      <div className="grid grid-cols-2 gap-3">
        <F k="numero" label="Número" type="number" placeholder="101" />
        <F k="numeroCamas" label="Camas" type="number" placeholder="2" />
      </div>
      <F k="precio" label="Precio por noche (MXN)" type="number" step="0.01" placeholder="1500.00" />

      <div className="flex gap-3 pt-2">
        <button className="btn-ghost flex-1" onClick={onCancel} disabled={busy}>Cancelar</button>
        <button className="btn-primary flex-1" onClick={submit} disabled={busy}>
          {busy ? "Guardando…" : "Guardar habitación"}
        </button>
      </div>
    </div>
  );
}
