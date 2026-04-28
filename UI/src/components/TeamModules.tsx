/**
 * Team module assignments — one row per team member.
 */

const members = [
  {
    id: "M1",
    name: "Member 1",
    module: "Mini Micro Limit Switch",
    pin: "Pin 2",
    color: "emerald",
  },
  {
    id: "M2",
    name: "Member 2",
    module: "RFID RC522",
    pin: "SPI",
    color: "amber",
  },
  {
    id: "M3",
    name: "Member 3",
    module: "SW-420 Vibration",
    pin: "Pin 3",
    color: "red",
  },
  {
    id: "M4",
    name: "Member 4",
    module: "PIR Motion",
    pin: "Pin 4",
    color: "blue",
  },
];

const avatarColors = {
  emerald: "bg-primary/15 text-primary",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-error/15 text-error",
  blue: "bg-blue-100 text-blue-700",
};

export function TeamModules() {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden shadow-sm">
      <div className="flex flex-col divide-y divide-outline-variant/20">
        {members.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-surface-container-high/50 transition-colors"
          >
            <div
              className={`w-7 h-7 rounded-md flex items-center justify-center font-label text-[11px] font-semibold flex-shrink-0 ${avatarColors[m.color]}`}
            >
              {m.id}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-medium text-on-surface leading-tight">
                {m.name}
              </p>
              <p className="font-label text-[10px] text-on-surface-variant leading-tight mt-0.5">
                {m.module}
              </p>
            </div>

            <span className="font-label text-[9px] text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded flex-shrink-0">
              {m.pin}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
