/**
 * Scrollable event log with color-coded entries.
 * entries: Array<{ id, time, message, color }>
 * color: "green" | "amber" | "red" | "blue"
 */

const msgColors = {
  green: "text-primary",
  amber: "text-amber-700",
  red: "text-error",
  blue: "text-blue-600",
};

export function EventLog({ entries }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-outline-variant/30">
        <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.15em]">
          Event Log
        </span>
        <span className="font-label text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">
          {entries.length}
        </span>
      </div>

      <div className="max-h-[160px] overflow-y-auto">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="grid px-3.5 py-1.5 gap-2"
            style={{ gridTemplateColumns: "56px 1fr" }}
          >
            <span className="font-label text-[9px] text-on-surface-variant leading-relaxed">
              {entry.time}
            </span>
            <span
              className={`font-body text-[10px] leading-relaxed ${msgColors[entry.color] || "text-on-surface-variant"}`}
            >
              {entry.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
