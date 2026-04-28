/**
 * Individual sensor status card. Light UI.
 * variant: "green" | "amber" | "red" | "blue" | "dim"
 */
const variantStyles = {
  green: {
    border: "border-outline-variant/30",
    value: "text-primary",
  },
  amber: {
    border: "border-amber-400/40",
    value: "text-amber-700",
  },
  red: {
    border: "border-red-400/40",
    value: "text-error",
  },
  blue: {
    border: "border-blue-400/40",
    value: "text-blue-600",
  },
  dim: {
    border: "border-outline-variant/30",
    value: "text-on-surface-variant",
  },
};

export function SensorCard({
  icon,
  label,
  value,
  meta,
  variant = "dim",
  iconColor = "text-on-surface-variant",
  alertBorder = false,
}) {
  const styles = variantStyles[variant] || variantStyles.dim;
  const isMaterialIcon =
    typeof icon === "string" && /[a-z_]+/.test(icon) && icon.length > 2;

  return (
    <div
      className={`bg-surface-container-lowest border rounded-lg p-3 transition-all duration-300 shadow-sm ${
        alertBorder ? "border-t-2 border-t-error/50" : styles.border
      }`}
    >
      {isMaterialIcon ? (
        <span
          className={`material-symbols-outlined text-xl mb-2 block ${iconColor}`}
          style={{ fontSize: "22px" }}
        >
          {icon}
        </span>
      ) : (
        <div className="text-lg mb-2">{icon}</div>
      )}
      <div className="font-label text-[9px] text-on-surface-variant uppercase tracking-[0.1em] mb-1">
        {label}
      </div>
      <div
        className={`font-body text-[13px] font-bold transition-colors duration-300 ${styles.value}`}
      >
        {value}
      </div>
      <div className="font-label text-[9px] text-on-surface-variant/80 mt-1 tracking-[0.05em]">
        {meta}
      </div>
    </div>
  );
}
