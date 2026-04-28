/**
 * Lock status badge. Light UI.
 * Use aboveDoor={true} to place in flow above the door; otherwise positions below door.
 */
export default function DoorLock({
  doorOpen,
  aboveDoor = false,
  className = "",
}) {
  return (
    <div
      className={`
        z-20 flex items-center gap-3
        bg-surface-container-lowest border rounded-lg px-4 py-2.5 shadow-md
        pointer-events-none transition-all duration-300
        ${doorOpen ? "border-amber-400/50" : "border-outline-variant/30"}
        ${aboveDoor ? "relative" : "absolute"}
        ${className}
      `}
      style={
        aboveDoor
          ? undefined
          : {
              bottom: "calc(18% + 16px)",
              left: "50%",
              transform: "translateX(-50%)",
            }
      }>
      <span
        className={`w-2 h-2 rounded-full flex-shrink-0 ${doorOpen ? "bg-amber-500" : "bg-primary"}`}
        style={{ animation: "pulse 2s infinite" }}
      />
      <div>
        <p className="font-body text-[11px] font-medium text-on-surface leading-tight">
          {doorOpen ? "Door Open" : "Door Closed"}
        </p>
        <p className="font-label text-[9px] text-on-surface-variant uppercase tracking-wider leading-tight mt-0.5">
          {doorOpen ? "Lock Released · Monitoring" : "Lock Engaged · Secured"}
        </p>
      </div>
    </div>
  );
}
