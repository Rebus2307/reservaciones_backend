import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mensajeError } from "../utils/format";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e?.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(username.trim(), password);
      navigate("/cuartos");
    } catch (err) {
      setError(
        err?.response?.status === 401
          ? "Usuario o contraseña incorrectos."
          : mensajeError(err)
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.1fr_1fr]">
      {/* Panel de marca — la fachada del hotel */}
      <div className="relative hidden lg:flex flex-col justify-between bg-ink text-cream p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #C8A56A 0 1px, transparent 1px 64px)",
        }} />
        <div className="relative">
          <div className="eyebrow text-brass2">Sistema de recepción</div>
          <div className="mt-3 flex items-center gap-2 font-display text-2xl tracking-tight">
            <span className="text-brass">✦</span> Hostal del Pinar
          </div>
        </div>

        <div className="relative max-w-md">
          <h1 className="font-display text-5xl leading-[1.05] text-cream">
            Cada llave, <span className="italic text-brass2">cada noche</span>, en un solo lugar.
          </h1>
          <p className="mt-5 text-sage leading-relaxed">
            Administra habitaciones y reservaciones desde la recepción. Acceso
            según tu rol — el personal gestiona estancias, la dirección controla
            el inventario.
          </p>
        </div>

        <div className="relative font-mono text-[11px] text-sage/70 tracking-wider">
          GESTIÓN DE HABITACIONES · RESERVACIONES · SPRING SECURITY
        </div>
      </div>

      {/* Formulario */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-cream">
        <form onSubmit={onSubmit} className="w-full max-w-sm">
          <div className="lg:hidden mb-8 font-display text-2xl text-pine">
            <span className="text-brass">✦</span> Hostal del Pinar
          </div>

          <div className="eyebrow">Bienvenido de vuelta</div>
          <h2 className="mt-2 font-display text-3xl text-ink">Inicia sesión</h2>
          <p className="mt-2 text-sm text-ink/55">
            Ingresa con tus credenciales del sistema.
          </p>

          <div className="mt-8 space-y-4">
            <div>
              <label className="label" htmlFor="u">Usuario</label>
              <input id="u" className="field" value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin" autoComplete="username" autoFocus />
            </div>
            <div>
              <label className="label" htmlFor="p">Contraseña</label>
              <input id="p" type="password" className="field" value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••" autoComplete="current-password" />
            </div>
          </div>

          {error && (
            <div className="mt-4 text-sm text-wine bg-wine/8 border border-wine/15 rounded-lg px-3.5 py-2.5">
              {error}
            </div>
          )}

          <button type="submit" disabled={busy || !username || !password}
            className="btn-primary w-full mt-6 py-3">
            {busy ? "Verificando…" : "Entrar a recepción"}
          </button>

          <div className="mt-6 text-[12px] text-ink/45 font-mono bg-cream2/60 rounded-lg px-3 py-2.5 leading-relaxed">
            Cuentas de prueba<br />
            admin / 123456 — dirección<br />
            user / 123456 — recepción
          </div>
        </form>
      </div>
    </div>
  );
}
