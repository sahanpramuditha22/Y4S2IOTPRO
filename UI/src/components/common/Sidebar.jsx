import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", icon: "dashboard", label: "Dashboard" },
  { to: "/access", icon: "vpn_key", label: "Access" },
  // { to: "/history", icon: "history", label: "History" },
  { to: "/analytics", icon: "analytics", label: "Analytics" },
  { to: "/settings", icon: "settings", label: "Settings" },
];

function SidebarContent({ onLinkClick }) {
  return (
    <>
      <div className="space-y-1">
        <h2 className="font-headline text-lg sm:text-xl text-on-surface">
          SmartDoor
        </h2>
        <p className="font-label text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-tighter opacity-70">
          Security Suite
        </p>
      </div>
      <nav className="flex flex-col gap-1 sm:gap-2">
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onLinkClick}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition-colors touch-manipulation ${
                isActive
                  ? "bg-surface-container-lowest ambient-shadow text-primary font-medium"
                  : "text-on-surface-variant hover:bg-surface-container-high active:bg-surface-container-high"
              }`
            }>
            <span
              className="material-symbols-outlined flex-shrink-0"
              style={{ fontSize: "22px" }}>
              {icon}
            </span>
            <span className="font-body">{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile: overlay */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Close menu"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile: drawer */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50 w-64 max-w-[85vw] bg-surface-container-low border-r border-outline-variant/15
          flex flex-col p-4 sm:p-6 gap-6 sm:gap-8
          transform transition-transform duration-200 ease-out
          lg:relative lg:translate-x-0 lg:shrink-0 lg:z-auto
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}>
        <div className="flex items-center justify-end lg:hidden shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-on-surface hover:bg-surface-container-high transition-colors touch-manipulation"
            aria-label="Close menu">
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "24px" }}>
              close
            </span>
          </button>
        </div>
        <SidebarContent onLinkClick={onClose} />
      </aside>
    </>
  );
}
