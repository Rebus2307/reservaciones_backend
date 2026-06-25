import { useEffect, useState } from "react";
import { reservacionesApi } from "../api/services";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { fecha, noches, mensajeError } from "../utils/format";
import Modal from "../components/Modal";
import ReservacionForm from "../components/ReservacionForm";
import EstadoBadge from "../components/EstadoBadge";

export default function Reservaciones() {
  const { user, isAdmin } = useAuth();
  const { push } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(null); // {tipo:'cancelar'|'eliminar', r}

  async function cargar() {
    setLoading(true);
    try {
      // ADMIN ve todas; USER ve solo las suyas.
      const data = isAdmin
        ? await reservacionesApi.listar()
        : await reservacionesApi.porUsuario(user.idUsuario);
      setItems(data.sort((a, b) => b.idReservacion - a.idReservacion));
    } catch (err) {
      push(mensajeError(err), "error");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { cargar(); }, []);

  async function crear(dto) {
    setBusy(true);
    try {
      await reservacionesApi.crear(dto);
      push("Reservación confirmada.");
      setModal(false);
      cargar();
    } catch (err) {
      push(mensajeError(err), "error");
    } finally {
      setBusy(false);
    }
  }

  async function ejecutarConfirm() {
    const { tipo, r } = confirm;
    try {
      if (tipo === "cancelar") {
        await reservacionesApi.cancelar(r.idReservacion);
        push("Reservación cancelada.");
      } else {
        await reservacionesApi.eliminar(r.idReservacion);
        push("Reservación eliminada.");
      }
      setConfirm(null);
      cargar();
    } catch (err) {
      push(mensajeError(err), "error");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <div className="eyebrow">{isAdmin ? "Todas las estancias" : "Tus estancias"}</div>
          <h1 className="font-display text-4xl text-ink mt-1">Reservaciones</h1>
        </div>
        <button className="btn-brass" onClick={() => setModal(true)}>+ Nueva reservación</button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-20 rounded-xl bg-ink/5 animate-pulse" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-ink/15 rounded-2xl">
          <div className="font-display text-2xl text-ink/40">Aún no hay reservaciones</div>
          <p className="text-sm text-ink/45 mt-2">Crea la primera estancia con el botón de arriba.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-ink/8 bg-linen">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left font-mono text-[10px] uppercase tracking-wider text-ink/45 border-b border-ink/8">
                <th className="px-5 py-3 font-medium">Folio</th>
                {isAdmin && <th className="px-5 py-3 font-medium">Huésped</th>}
                <th className="px-5 py-3 font-medium">Habitación</th>
                <th className="px-5 py-3 font-medium">Estancia</th>
                <th className="px-5 py-3 font-medium">Estado</th>
                <th className="px-5 py-3 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => {
                const activa = r.estado === "ACTIVA";
                return (
                  <tr key={r.idReservacion} className="border-b border-ink/5 last:border-0 hover:bg-cream/50">
                    <td className="px-5 py-4 font-mono text-ink/70">
                      #{String(r.idReservacion).padStart(4, "0")}
                    </td>
                    {isAdmin && <td className="px-5 py-4 text-ink/70">Usuario {r.idUsuario}</td>}
                    <td className="px-5 py-4 text-ink/70">Hab. {r.idCuarto}</td>
                    <td className="px-5 py-4">
                      <div className="text-ink">{fecha(r.fechaEntrada)} → {fecha(r.fechaSalida)}</div>
                      <div className="text-[11px] text-ink/45">{noches(r.fechaEntrada, r.fechaSalida)} noches</div>
                    </td>
                    <td className="px-5 py-4"><EstadoBadge estado={r.estado} /></td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {activa && (
                          <button className="btn-ghost text-xs px-3 py-1.5"
                            onClick={() => setConfirm({ tipo: "cancelar", r })}>
                            Cancelar
                          </button>
                        )}
                        {isAdmin && (
                          <button className="btn-danger text-xs px-3 py-1.5"
                            onClick={() => setConfirm({ tipo: "eliminar", r })}>
                            Eliminar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="Nueva reservación" width="max-w-lg">
        <ReservacionForm user={user} isAdmin={isAdmin}
          onSubmit={crear} onCancel={() => setModal(false)} busy={busy} />
      </Modal>

      <Modal open={!!confirm} onClose={() => setConfirm(null)}
        title={confirm?.tipo === "cancelar" ? "Cancelar reservación" : "Eliminar reservación"}>
        <p className="text-sm text-ink/70">
          {confirm?.tipo === "cancelar"
            ? "La reservación pasará a estado cancelado y liberará la habitación."
            : "Esta acción eliminará permanentemente la reservación."}
        </p>
        <div className="flex gap-3 mt-6">
          <button className="btn-ghost flex-1" onClick={() => setConfirm(null)}>Volver</button>
          <button className={confirm?.tipo === "cancelar" ? "btn-primary flex-1" : "btn-danger flex-1"}
            onClick={ejecutarConfirm}>
            {confirm?.tipo === "cancelar" ? "Sí, cancelar" : "Sí, eliminar"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
