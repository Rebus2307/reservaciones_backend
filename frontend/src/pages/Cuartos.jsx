import { useEffect, useState } from "react";
import { cuartosApi } from "../api/services";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { money, mensajeError } from "../utils/format";
import Modal from "../components/Modal";
import CuartoForm from "../components/CuartoForm";

function KeyTag({ cuarto, isAdmin, onEdit, onToggle, onDelete }) {
  return (
    <div className="group relative bg-linen rounded-tag shadow-tag border border-ink/8 overflow-hidden hover:shadow-lift transition-shadow">
      {/* perforación del llavero */}
      <div className="flex items-stretch">
        <div className="w-12 bg-pine flex flex-col items-center justify-center gap-2 py-4">
          <div className="w-3 h-3 rounded-full bg-cream/30 ring-2 ring-cream/20" />
          <div className="writing-vertical font-mono text-[10px] text-cream/70 tracking-widest"
            style={{ writingMode: "vertical-rl" }}>
            HAB · {String(cuarto.numero).padStart(3, "0")}
          </div>
        </div>

        <div className="flex-1 p-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="eyebrow">{cuarto.tipo}</div>
              <div className="mt-1 font-display text-3xl text-ink leading-none">
                {money(cuarto.precio)}
                <span className="text-sm font-sans text-ink/40 ml-1">/ noche</span>
              </div>
            </div>
            <span className={`chip ${cuarto.disponible ? "bg-pine/10 text-pine" : "bg-ink/8 text-ink/45"}`}>
              {cuarto.disponible ? "Disponible" : "Ocupada"}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4 text-sm text-ink/55">
            <span className="flex items-center gap-1.5">
              <span className="text-brass">⌬</span> {cuarto.numeroCamas} {cuarto.numeroCamas === 1 ? "cama" : "camas"}
            </span>
            <span className="font-mono text-xs">N.º {cuarto.numero}</span>
          </div>

          {isAdmin && (
            <div className="mt-4 pt-4 border-t border-ink/8 flex flex-wrap gap-2">
              <button className="btn-ghost text-xs px-3 py-1.5" onClick={() => onEdit(cuarto)}>Editar</button>
              <button className="btn-ghost text-xs px-3 py-1.5" onClick={() => onToggle(cuarto)}>
                {cuarto.disponible ? "Marcar ocupada" : "Marcar libre"}
              </button>
              <button className="btn-danger text-xs px-3 py-1.5" onClick={() => onDelete(cuarto)}>Eliminar</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Cuartos() {
  const { isAdmin } = useAuth();
  const { push } = useToast();
  const [cuartos, setCuartos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState("todas");
  const [modal, setModal] = useState(null); // {modo:'crear'|'editar', cuarto}
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(null);

  async function cargar() {
    setLoading(true);
    try {
      setCuartos(await cuartosApi.listar());
    } catch (err) {
      push(mensajeError(err), "error");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { cargar(); }, []);

  const visibles = cuartos.filter((c) =>
    filtro === "todas" ? true : filtro === "disp" ? c.disponible : !c.disponible
  );

  async function guardar(dto) {
    setBusy(true);
    try {
      if (modal.modo === "crear") {
        await cuartosApi.crear(dto);
        push("Habitación registrada.");
      } else {
        await cuartosApi.actualizar(modal.cuarto.id, dto);
        push("Habitación actualizada.");
      }
      setModal(null);
      cargar();
    } catch (err) {
      push(mensajeError(err), "error");
    } finally {
      setBusy(false);
    }
  }

  async function toggle(c) {
    try {
      await cuartosApi.disponibilidad(c.id, !c.disponible);
      push("Disponibilidad actualizada.");
      cargar();
    } catch (err) {
      push(mensajeError(err), "error");
    }
  }

  async function eliminar() {
    try {
      await cuartosApi.eliminar(confirm.id);
      push("Habitación eliminada.");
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
          <div className="eyebrow">Inventario</div>
          <h1 className="font-display text-4xl text-ink mt-1">Habitaciones</h1>
        </div>
        {isAdmin && (
          <button className="btn-brass" onClick={() => setModal({ modo: "crear" })}>
            + Nueva habitación
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-6">
        {[["todas", "Todas"], ["disp", "Disponibles"], ["ocu", "Ocupadas"]].map(([k, l]) => (
          <button key={k} onClick={() => setFiltro(k)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filtro === k ? "bg-pine text-cream" : "bg-ink/5 text-ink/55 hover:bg-ink/10"
            }`}>
            {l}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded-tag bg-ink/5 animate-pulse" />
          ))}
        </div>
      ) : visibles.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-ink/15 rounded-2xl">
          <div className="font-display text-2xl text-ink/40">Sin habitaciones que mostrar</div>
          <p className="text-sm text-ink/45 mt-2">
            {isAdmin ? "Registra la primera habitación para empezar." : "Aún no hay habitaciones en este filtro."}
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          {visibles.map((c) => (
            <KeyTag key={c.id} cuarto={c} isAdmin={isAdmin}
              onEdit={(c) => setModal({ modo: "editar", cuarto: c })}
              onToggle={toggle} onDelete={(c) => setConfirm(c)} />
          ))}
        </div>
      )}

      <Modal open={!!modal} onClose={() => setModal(null)}
        title={modal?.modo === "crear" ? "Nueva habitación" : "Editar habitación"}>
        {modal && (
          <CuartoForm
            inicial={modal.cuarto && {
              tipo: modal.cuarto.tipo, numero: modal.cuarto.numero,
              precio: modal.cuarto.precio, numeroCamas: modal.cuarto.numeroCamas,
            }}
            onSubmit={guardar} onCancel={() => setModal(null)} busy={busy} />
        )}
      </Modal>

      <Modal open={!!confirm} onClose={() => setConfirm(null)} title="Eliminar habitación">
        <p className="text-sm text-ink/70">
          ¿Eliminar la habitación <strong>N.º {confirm?.numero}</strong> ({confirm?.tipo})?
          Esta acción no se puede deshacer.
        </p>
        <div className="flex gap-3 mt-6">
          <button className="btn-ghost flex-1" onClick={() => setConfirm(null)}>Cancelar</button>
          <button className="btn-danger flex-1" onClick={eliminar}>Sí, eliminar</button>
        </div>
      </Modal>
    </div>
  );
}
