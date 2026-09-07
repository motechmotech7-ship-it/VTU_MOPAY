import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  Smartphone,
  Wifi,
  Receipt,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/airtime", label: "Buy airtime", icon: Smartphone },
  { to: "/data", label: "Buy data", icon: Wifi },
  { to: "/transactions", label: "Transactions", icon: Receipt },
  { to: "/profile", label: "Profile", icon: User },
];

function initials(name) {
  if (!name) return "U";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

function NavList({ onNavigate }) {
  return (
    <nav className="space-y-1">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-white/10 text-paper"
                : "text-paper/60 hover:bg-white/5 hover:text-paper"
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLabel = navItems.find((n) => n.to === location.pathname)?.label || "Dashboard";

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-ink-950 p-4 md:flex">
        <div className="mb-8 flex items-center gap-2 px-2 font-display text-lg font-semibold text-paper">
          <Wallet size={20} className="text-gold-400" />
          Mopay
        </div>

        <NavList />

        <div className="mt-auto pt-4">
          <div className="perforated-dark mb-4" />
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400 text-sm font-semibold text-ink-950">
              {initials(user?.fullName)}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-paper">{user?.fullName || "User"}</div>
              <div className="truncate text-xs text-paper/50">{user?.email}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-paper/60 hover:bg-white/5 hover:text-paper"
          >
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      {/* Mobile nav drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-ink-950/60" onClick={() => setMobileNavOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-ink-950 p-4">
            <div className="mb-8 flex items-center justify-between px-2">
              <div className="flex items-center gap-2 font-display text-lg font-semibold text-paper">
                <Wallet size={20} className="text-gold-400" />
                Mopay
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="text-paper/60 hover:text-paper"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <NavList onNavigate={() => setMobileNavOpen(false)} />
            <button
              onClick={logout}
              className="mt-auto flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-paper/60 hover:bg-white/5 hover:text-paper"
            >
              <LogOut size={18} />
              Log out
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="text-ink-700 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div className="font-display text-lg font-semibold text-ink-950">{currentLabel}</div>
          </div>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-50"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 text-xs font-semibold text-gold-400 md:hidden">
                {initials(user?.fullName)}
              </div>
              <span className="hidden text-sm font-medium text-ink-900 sm:inline">
                {user?.fullName || "User"}
              </span>
              <ChevronDown size={16} className="text-slate-400" />
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 z-20 mt-2 w-44 rounded-lg border border-slate-200 bg-white py-1 shadow-cardLg">
                  <NavLink
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 text-sm text-ink-700 hover:bg-slate-50"
                  >
                    Profile
                  </NavLink>
                  <button
                    onClick={logout}
                    className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Log out
                  </button>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
