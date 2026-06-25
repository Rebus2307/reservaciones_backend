import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const link = ({ isActive }) =>
    `relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
      isActive ? "text-pine bg-pine/8" : "text-ink/55 hover:text-ink hover:bg-ink/5"
    }`;

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 bg-cream/85 backdrop-blur border-b border-ink/8">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="font-display text-lg text-pine flex items-center gap-1.5">
              <span className="text-brass">✦</span> Hostal del Pinar
            </div>
            <nav className="hidden sm:flex items-center gap-1">
              <NavLink to="/cuartos" className={link}>Habitaciones</NavLink>
              <NavLink to="/reservaciones" className={link}>Reservaciones</NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="text-sm font-medium text-ink">{user?.username}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-brass">
                {isAdmin ? "Dirección" : "Recepción"}
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-pine text-cream grid place-items-center font-display text-sm">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <button
              onClick={() => { logout(); navigate("/login"); }}
              className="btn-ghost text-xs px-3 py-2"
            >
              Salir
            </button>
          </div>
        </div>

        {/* nav móvil */}
        <nav className="sm:hidden flex items-center gap-1 px-5 pb-3">
          <NavLink to="/cuartos" className={link}>Habitaciones</NavLink>
          <NavLink to="/reservaciones" className={link}>Reservaciones</NavLink>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-8">
        <Outlet />
      </main>
    </div>
  );
}
