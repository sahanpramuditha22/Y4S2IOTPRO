/**
 * The door panel — wood texture, decorative panels, handle.
 * Animates open/closed with a 3-D perspective rotation.
 */
export default function DoorPanel({ isOpen, className = "" }) {
  return (
    <div
      className={`relative z-[6] w-full h-full border-2 sm:border-[3px] border-[#6b4423] overflow-hidden ${className}`}
      style={{
        background: "#8B5E3C",
        transformOrigin: "left center",
        transition: "transform 0.65s cubic-bezier(0.4,0,0.2,1)",
        transform: isOpen
          ? "perspective(600px) rotateY(-65deg)"
          : "perspective(600px) rotateY(0deg)",
        /* Wood grain */
        backgroundImage:
          "repeating-linear-gradient(175deg, transparent, transparent 8px, rgba(0,0,0,0.06) 8px, rgba(0,0,0,0.06) 9px)",
      }}
      aria-hidden
    >
      {/* Decorative inner panels */}
      <div className="absolute inset-[10px] flex flex-col gap-2 p-3">
        <div className="flex-1 border-2 border-black/20 rounded-sm bg-black/10" />
        <div className="flex-1 border-2 border-black/20 rounded-sm bg-black/10" />
      </div>

      {/* Door handle */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col items-center z-[7]">
        <div className="w-1.5 h-7 bg-yellow-600/80 rounded-full" />
        <div
          className="w-3.5 h-1.5 bg-yellow-600/80 rounded-full"
          style={{ marginTop: "-8px", marginRight: "10px" }}
        />
      </div>
    </div>
  );
}
