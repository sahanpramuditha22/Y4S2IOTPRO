import { useState, useEffect } from "react";
import logo from "../../assets/images/logo.png";

function formatTime(date) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function Header({ onMenuClick }) {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatTime(new Date()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="h-14 md:h-16 px-4 sm:px-6 md:px-8 flex items-center justify-between bg-surface border-b border-outline-variant/15 z-20 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden flex items-center justify-center w-10 h-10 -ml-2 rounded-lg text-on-surface hover:bg-surface-container-high transition-colors touch-manipulation"
          aria-label="Open menu"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "24px" }}
          >
            menu
          </span>
        </button>
        <img
          src={logo}
          alt="SmartDoor"
          className="h-8 sm:h-9 w-auto object-contain"
        />
      </div>
      <div className="flex items-center gap-3 sm:gap-6 shrink-0">
        <div className="flex items-center gap-2 text-primary">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-label text-[10px] sm:text-xs uppercase tracking-widest hidden sm:inline">
            Live
          </span>
        </div>
        <span className="font-label text-xs sm:text-sm text-on-surface tabular-nums">
          {time}
        </span>
        <button
          type="button"
          className="flex items-center justify-center w-10 h-10 rounded-lg text-on-surface hover:bg-surface-container-high transition-colors touch-manipulation"
          aria-label="Home"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "22px" }}
          >
            home
          </span>
        </button>
      </div>
    </nav>
  );
}
