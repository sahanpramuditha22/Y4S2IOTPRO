/**
 * Decision Engine — evaluates sensor states and renders alert chips.
 */

type ChipType = "ok" | "warn" | "danger" | "info";

const chipStyles: Record<ChipType, string> = {
  ok: "bg-primary/10 border-primary/20 text-primary",
  warn: "bg-amber-100 border-amber-300/40 text-amber-800",
  danger: "bg-error/10 border-error/20 text-error",
  info: "bg-blue-100 border-blue-300/40 text-blue-700",
};

const dotStyles: Record<ChipType, string> = {
  ok: "bg-primary",
  warn: "bg-amber-500",
  danger: "bg-error",
  info: "bg-blue-500",
};

export function DecisionEngine({
  doorOpen,
  keysPresent,
  vibration,
  userPresent,
}) {
  const chips: { type: ChipType; text: string }[] = [];

  if (doorOpen && !keysPresent) {
    chips.push({
      type: "danger",
      text: "Door open without keys — unauthorized?",
    });
  } else if (doorOpen && keysPresent) {
    chips.push({ type: "ok", text: "Authorized entry — keys confirmed" });
  } else {
    chips.push({ type: "ok", text: "Door secured — lock engaged" });
  }

  if (vibration) {
    chips.push({ type: "warn", text: "Vibration at lock — tamper alert" });
  }

  if (!userPresent && doorOpen) {
    chips.push({ type: "danger", text: "Door open, no user detected" });
  } else if (!userPresent) {
    chips.push({ type: "info", text: "No motion — area unoccupied" });
  } else {
    chips.push({ type: "ok", text: "User presence confirmed" });
  }

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden shadow-sm">
      <div className="flex flex-col gap-2 p-3">
        {chips.map((chip, i) => (
          <div
            key={i}
            className={`flex items-center gap-2 px-3 py-2 rounded-md border font-label text-[11px] transition-all duration-300 ${chipStyles[chip.type]}`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotStyles[chip.type]}`}
            />
            {chip.text}
          </div>
        ))}
      </div>
    </div>
  );
}
