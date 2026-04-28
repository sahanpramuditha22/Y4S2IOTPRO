/**
 * Wall and floor background for the live door view.
 * Light beige wall matching the reference; floor strip at bottom.
 */
export default function DoorWall({ className = "" }) {
  return (
    <div
      className={`absolute inset-0 door-bg flex flex-col pointer-events-none ${className}`}
      aria-hidden
    >
      <div className="flex-1" />
      <div className="h-8 door-floor" />
    </div>
  );
}
