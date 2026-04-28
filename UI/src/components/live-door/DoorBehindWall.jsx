/**
 * The interior space revealed when the door is open.
 * Darker than the wall so the difference is clearly visible.
 */
export default function DoorBehindWall({ isVisible, className = "" }) {
  return (
    <div
      className={`
        absolute inset-0 z-[4] flex items-center justify-center rounded-l-sm
        transition-opacity duration-500 pointer-events-none
        ${isVisible ? "opacity-100" : "opacity-0"}
        ${className}
      `}
      style={{
        background: "linear-gradient(160deg, #b5a99a 0%, #9a8f82 100%)",
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "inset 0 0 40px rgba(0,0,0,0.06)",
      }}
      aria-hidden
    >
      {/* Soft glow so it reads as an interior */}
      <div
        className="w-20 h-20 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
