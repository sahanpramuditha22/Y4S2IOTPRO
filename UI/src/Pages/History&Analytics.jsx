import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
);

// ── Palette ───────────────────────────────────────────────────────────────────
const C = {
  pageBg: "#fafaf8",
  white: "#ffffff",
  cream: "#f5f3ee",
  creamDeep: "#ede5d8",
  borderLight: "#e8d5be",
  borderMid: "#c9a882",
  textPrimary: "#0f0f0f",
  textSecond: "#2a2a2a",
  textMuted: "#6b4c35",
  textFaint: "#a87c5f",
  greenDeep: "#1a3a2a",
  greenMid: "#2d5a3d",
  greenBright: "#3d7a52",
  greenLight: "#7ec896",
  greenPale: "#d4f0e0",
  greenBg: "rgba(45,90,61,0.07)",
  greenBorder: "rgba(45,90,61,0.22)",
  brownDeep: "#4a3020",
  brownMid: "#6b4c35",
  brownLight: "#a87c5f",
  brownPale: "#e8d5be",
  brownBg: "rgba(107,76,53,0.07)",
  brownBorder: "rgba(107,76,53,0.2)",
  alertRed: "#7a2e1a",
  alertRedBg: "rgba(122,46,26,0.07)",
  alertRedBdr: "rgba(122,46,26,0.2)",
  alertAmber: "#7a5a1a",
  alertAmberBg: "rgba(122,90,26,0.07)",
  alertAmberBdr: "rgba(122,90,26,0.2)",
};

// Helper function to extract time from timestamp
function extractTime(timestamp) {
  if (!timestamp) return "";
  if (timestamp.includes(" ")) {
    return timestamp.split(" ")[1];
  }
  return timestamp;
}

// Helper to get time in minutes since midnight (for slider)
function timeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const parts = timeStr.split(":");
  if (parts.length >= 2) {
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  }
  return 0;
}

// Helper to format minutes to HH:MM
function minutesToTime(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
}

// ── Chart config ──────────────────────────────────────────────────────────────
const baseChart = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: C.textFaint,
        boxWidth: 10,
        font: { size: 11, family: "'DM Mono', monospace" },
        padding: 10,
      },
    },
  },
};

const axisStyle = {
  grid: { color: "rgba(107,76,53,0.08)" },
  ticks: {
    color: C.textFaint,
    font: { size: 10, family: "'DM Mono', monospace" },
  },
};

// Default binary axis (generic Yes/No)
const binaryAxisY = {
  ...axisStyle,
  min: -0.2,
  max: 1.2,
  ticks: {
    color: C.textFaint,
    font: { size: 10, family: "'DM Mono', monospace" },
    stepSize: 1,
    callback: (val) => {
      if (val === 1) return "Yes";
      if (val === 0) return "No";
      return "";
    },
  },
};

// Door status axis (Locked/Unlocked)
const doorAxisY = {
  ...axisStyle,
  min: -0.2,
  max: 1.2,
  ticks: {
    color: C.textFaint,
    font: { size: 10, family: "'DM Mono', monospace" },
    stepSize: 1,
    callback: (val) => {
      if (val === 1) return "Locked";
      if (val === 0) return "Unlocked";
      return "";
    },
  },
};

// RFID axis (Detected/Not Detected)
const rfidAxisY = {
  ...axisStyle,
  min: -0.2,
  max: 1.2,
  ticks: {
    color: C.textFaint,
    font: { size: 10, family: "'DM Mono', monospace" },
    stepSize: 1,
    callback: (val) => {
      if (val === 1) return "Detected";
      if (val === 0) return "Not Detected";
      return "";
    },
  },
};

// PIR axis (Motion/No Motion)
const pirAxisY = {
  ...axisStyle,
  min: -0.2,
  max: 1.2,
  ticks: {
    color: C.textFaint,
    font: { size: 10, family: "'DM Mono', monospace" },
    stepSize: 1,
    callback: (val) => {
      if (val === 1) return "Motion";
      if (val === 0) return "No Motion";
      return "";
    },
  },
};

const fmt = (d) => d.toISOString().slice(0, 10);

function getDefaultDate() {
  const now = new Date();
  return fmt(now);
}

// ── Sub-components ────────────────────────────────────────────────────────────
function SummaryCard({ label, value, delta, deltaUp, accent }) {
  const deltaColor = deltaUp ? C.alertRed : C.greenBright;
  const arrow = deltaUp ? "▲" : "▼";
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 12,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 5,
        flex: "1 1 130px",
      }}>
      <span
        style={{
          fontSize: 10,
          color: C.textFaint,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          fontFamily: "'DM Mono', monospace",
        }}>
        {label}
      </span>
      <span
        style={{
          fontSize: 30,
          fontWeight: 800,
          color: accent || C.textPrimary,
          fontFamily: "'Syne', sans-serif",
          lineHeight: 1,
        }}>
        {value}
      </span>
      {delta && (
        <span
          style={{
            fontSize: 10,
            color: deltaColor,
            fontFamily: "'DM Mono', monospace",
          }}>
          {arrow} {delta}
        </span>
      )}
    </div>
  );
}

function StatBadge({ label, value, color }) {
  return (
    <div
      style={{
        background: C.cream,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 8,
        padding: "9px 14px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minWidth: 72,
      }}>
      <span
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: color || C.textPrimary,
          fontFamily: "'Syne', sans-serif",
        }}>
        {value ?? "—"}
      </span>
      <span
        style={{
          fontSize: 9,
          color: C.textFaint,
          marginTop: 2,
          textAlign: "center",
          fontFamily: "'DM Mono', monospace",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}>
        {label}
      </span>
    </div>
  );
}

function ChartCard({
  title,
  icon,
  statBadges,
  children,
  timeRange,
  onTimeRangeChange,
}) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 14,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13 }}>{icon}</span>
        <h2
          style={{
            margin: 0,
            fontSize: 12,
            fontWeight: 700,
            color: C.textSecond,
            fontFamily: "'Syne', sans-serif",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
          }}>
          {title}
        </h2>
      </div>
      {statBadges && (
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {statBadges}
        </div>
      )}
      <div style={{ height: 210 }}>{children}</div>

      {/* Time Range Slider for this chart */}
      {onTimeRangeChange && timeRange && (
        <div style={{ marginTop: 12 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 9,
              color: C.textFaint,
              fontFamily: "'DM Mono', monospace",
              marginBottom: 6,
            }}>
            <span>{minutesToTime(timeRange[0])}</span>
            <span>{minutesToTime(timeRange[1])}</span>
          </div>
          <input
            type="range"
            min={0}
            max={1440}
            step={30}
            value={timeRange[0]}
            onChange={(e) => {
              const newStart = parseInt(e.target.value);
              if (newStart < timeRange[1]) {
                onTimeRangeChange([newStart, timeRange[1]]);
              }
            }}
            style={{
              width: "100%",
              height: 3,
              WebkitAppearance: "none",
              background: C.borderLight,
              borderRadius: 3,
              marginBottom: 4,
            }}
          />
          <input
            type="range"
            min={0}
            max={1440}
            step={30}
            value={timeRange[1]}
            onChange={(e) => {
              const newEnd = parseInt(e.target.value);
              if (newEnd > timeRange[0]) {
                onTimeRangeChange([timeRange[0], newEnd]);
              }
            }}
            style={{
              width: "100%",
              height: 3,
              WebkitAppearance: "none",
              background: C.borderLight,
              borderRadius: 3,
            }}
          />
        </div>
      )}
    </div>
  );
}

function StatusBadge({ level }) {
  const map = {
    Low: { color: C.greenBright, bg: C.greenBg, border: C.greenBorder },
    Medium: {
      color: C.alertAmber,
      bg: C.alertAmberBg,
      border: C.alertAmberBdr,
    },
    High: { color: C.alertRed, bg: C.alertRedBg, border: C.alertRedBdr },
  };
  const s = map[level] || map.Low;
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 600,
        padding: "2px 9px",
        borderRadius: 20,
        background: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
        fontFamily: "'DM Mono', monospace",
      }}>
      {level}
    </span>
  );
}

function UserRow({ initials, name, info, risk, accentColor }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "9px 0",
        borderBottom: `1px solid ${C.borderLight}`,
      }}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: accentColor || C.cream,
          border: `1px solid ${C.borderMid}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          fontWeight: 700,
          color: C.textPrimary,
          fontFamily: "'Syne', sans-serif",
          flexShrink: 0,
        }}>
        {initials}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: C.textPrimary,
            fontFamily: "'Syne', sans-serif",
          }}>
          {name}
        </div>
        <div
          style={{
            fontSize: 10,
            color: C.textFaint,
            fontFamily: "'DM Mono', monospace",
            marginTop: 1,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}>
          {info}
        </div>
      </div>
      <StatusBadge level={risk} />
    </div>
  );
}

function DeviationBar({ user, percent, color }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 3,
        }}>
        <span
          style={{
            fontSize: 10,
            color: C.textMuted,
            fontFamily: "'DM Mono', monospace",
          }}>
          {user}
        </span>
        <span
          style={{
            fontSize: 10,
            color,
            fontFamily: "'DM Mono', monospace",
            fontWeight: 600,
          }}>
          {percent}%
        </span>
      </div>
      <div style={{ height: 3, borderRadius: 3, background: C.borderLight }}>
        <div
          style={{
            height: "100%",
            borderRadius: 3,
            width: `${percent}%`,
            background: color,
            transition: "width 0.6s ease",
          }}
        />
      </div>
    </div>
  );
}

function AlertRow({ time, user, event, deviation, status }) {
  const s =
    {
      ANOMALY: { color: C.alertRed, bg: C.alertRedBg, border: C.alertRedBdr },
      WARNING: {
        color: C.alertAmber,
        bg: C.alertAmberBg,
        border: C.alertAmberBdr,
      },
      NORMAL: { color: C.greenBright, bg: C.greenBg, border: C.greenBorder },
    }[status] || {};
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 0",
        borderBottom: `1px solid ${C.borderLight}`,
        fontSize: 10,
        fontFamily: "'DM Mono', monospace",
      }}>
      <span style={{ color: C.textFaint, minWidth: 52, flexShrink: 0 }}>
        {time}
      </span>
      <span style={{ color: C.textMuted, minWidth: 48, flexShrink: 0 }}>
        {user}
      </span>
      <span
        style={{
          color: C.textSecond,
          flex: 1,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
        {event}
      </span>
      <span
        style={{
          color: C.textFaint,
          minWidth: 32,
          textAlign: "right",
          flexShrink: 0,
        }}>
        {deviation}
      </span>
      <span
        style={{
          padding: "2px 7px",
          borderRadius: 20,
          fontSize: 9,
          fontWeight: 600,
          color: s.color,
          background: s.bg,
          border: `1px solid ${s.border}`,
          flexShrink: 0,
        }}>
        {status}
      </span>
    </div>
  );
}

function EmptyState() {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: C.borderMid,
        fontSize: 11,
        fontFamily: "'DM Mono', monospace",
      }}>
      No data for selected date
    </div>
  );
}

function StatusLineChart({
  stats,
  color,
  labelTrue,
  labelFalse,
  timeRange,
  yAxisConfig,
}) {
  if (!stats || !stats.labels || stats.labels.length === 0)
    return <EmptyState />;

  // Filter data based on time range
  const filteredLabels = [];
  const filteredData = [];

  stats.labels.forEach((label, index) => {
    const timeStr = extractTime(label);
    const minutes = timeToMinutes(timeStr);
    if (minutes >= timeRange[0] && minutes <= timeRange[1]) {
      filteredLabels.push(timeStr);
      filteredData.push(stats.data[index]);
    }
  });

  if (filteredLabels.length === 0) return <EmptyState />;

  // Use provided yAxisConfig or default to binaryAxisY
  const yAxis = yAxisConfig || binaryAxisY;

  return (
    <Line
      data={{
        labels: filteredLabels,
        datasets: [
          {
            label: "Status",
            data: filteredData,
            fill: true,
            borderColor: color,
            backgroundColor: `${color}14`,
            tension: 0,
            stepped: "before",
            pointRadius: filteredData.length > 80 ? 0 : 2,
            pointBackgroundColor: color,
            borderWidth: 1.5,
          },
        ],
      }}
      options={{
        ...baseChart,
        scales: {
          x: {
            ...axisStyle,
            title: {
              display: true,
              text: "Time (HH:MM:SS)",
              color: C.textFaint,
              font: { size: 10, family: "'DM Mono', monospace" },
            },
            ticks: {
              ...axisStyle.ticks,
              maxTicksLimit: 8,
              autoSkip: true,
              maxRotation: 45,
              minRotation: 0,
            },
          },
          y: yAxis,
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => (ctx.parsed.y === 1 ? labelTrue : labelFalse),
            },
          },
        },
      }}
    />
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
function HistoryAnalytics() {
  const defaultDate = getDefaultDate();
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [rfidStats, setRfidStats] = useState(null);
  const [pirStats, setPirStats] = useState(null);
  const [limitStats, setLimitStats] = useState(null);
  const [vibrationStats, setVibrationStats] = useState(null);
  const [loading, setLoading] = useState(false);

  // Time range for each chart (minutes from midnight)
  const [rfidTimeRange, setRfidTimeRange] = useState([0, 1440]);
  const [pirTimeRange, setPirTimeRange] = useState([0, 1440]);
  const [doorTimeRange, setDoorTimeRange] = useState([0, 1440]);
  const [vibrationTimeRange, setVibrationTimeRange] = useState([0, 1440]);

  useEffect(() => {
    if (!selectedDate) return;

    async function fetchStats() {
      setLoading(true);
      try {
        const API_BASE = "http://localhost:5000";
        // Use same start and end date for full day
        const params = `?start=${selectedDate}&end=${selectedDate}`;

        console.log(`Fetching data for date: ${selectedDate} (00:00 to 23:59)`);

        const [rfidRes, pirRes, limitRes, vibrationRes] = await Promise.all([
          fetch(`${API_BASE}/api/analytics/rfid/unified${params}`),
          fetch(`${API_BASE}/api/analytics/pir${params}`),
          fetch(`${API_BASE}/api/analytics/limit${params}`),
          fetch(`${API_BASE}/api/analytics/vibration/unified${params}`),
        ]);

        const [rfid, pir, limit, vibration] = await Promise.all([
          rfidRes.json(),
          pirRes.json(),
          limitRes.json(),
          vibrationRes.json(),
        ]);

        console.log("RFID Data:", rfid);
        console.log("PIR Data:", pir);
        console.log("Limit Data:", limit);
        console.log("Vibration Data:", vibration);

        setRfidStats(rfid);
        setPirStats(pir);
        setLimitStats(limit);
        setVibrationStats(vibration);

        // Reset time ranges when new date is selected
        setRfidTimeRange([0, 1440]);
        setPirTimeRange([0, 1440]);
        setDoorTimeRange([0, 1440]);
        setVibrationTimeRange([0, 1440]);
      } catch (err) {
        console.error("Failed to fetch analytics data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, [selectedDate]);

  const doorOpenCnt = limitStats?.data?.filter((v) => v === 1).length ?? null;
  const doorTotal = limitStats?.data?.length ?? null;

  const rfidDetected = rfidStats?.data?.filter((v) => v === 1).length ?? null;
  const rfidTotal = rfidStats?.data?.length ?? null;
  const pirDetected = pirStats?.data?.filter((v) => v === 1).length ?? null;
  const pirTotal = pirStats?.data?.length ?? null;
  const vibMax = vibrationStats?.data?.length
    ? Math.max(...vibrationStats.data)
    : null;
  const vibAvg = vibrationStats?.data?.length
    ? (
        vibrationStats.data.reduce((a, b) => a + b, 0) /
        vibrationStats.data.length
      ).toFixed(1)
    : null;

  const inputStyle = {
    background: "transparent",
    border: "none",
    outline: "none",
    color: C.textPrimary,
    fontSize: 12,
    padding: "0 10px",
    height: 34,
    flex: 1,
    minWidth: 0,
    colorScheme: "light",
    fontFamily: "'DM Mono', monospace",
  };
  const inputWrap = {
    display: "flex",
    alignItems: "center",
    background: C.cream,
    border: `1px solid ${C.borderLight}`,
    borderRadius: 8,
    overflow: "hidden",
    flex: "1 1 200px",
    minWidth: 200,
  };
  const inputLabel = {
    padding: "0 10px",
    fontSize: 10,
    color: C.textFaint,
    borderRight: `1px solid ${C.borderLight}`,
    height: 34,
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    fontFamily: "'DM Mono', monospace",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };
  const btnBase = {
    display: "flex",
    alignItems: "center",
    gap: 6,
    height: 34,
    padding: "0 14px",
    borderRadius: 8,
    fontSize: 11,
    background: C.cream,
    border: `1px solid ${C.borderLight}`,
    cursor: "pointer",
    transition: "all 0.15s",
    fontFamily: "'DM Mono', monospace",
  };
  const sectionLabel = {
    fontSize: 10,
    color: C.textFaint,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontFamily: "'DM Mono', monospace",
    marginBottom: 10,
    display: "flex",
    alignItems: "center",
    gap: 6,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.borderMid}; border-radius: 4px; }
        input[type="date"]::-webkit-calendar-picker-indicator { cursor: pointer; opacity: 0.4; }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: ${C.brownMid};
          cursor: pointer;
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: C.pageBg,
          padding: "28px 28px",
          fontFamily: "'Syne', sans-serif",
        }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 28,
          }}>
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 4,
              }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: C.greenDeep,
                  border: `1px solid ${C.greenBright}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                }}>
                🔒
              </div>
              <div>
                <h1
                  style={{
                    margin: 0,
                    fontSize: 20,
                    fontWeight: 800,
                    color: C.textPrimary,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}>
                  Smart Door Lock
                </h1>
                <p
                  style={{
                    margin: 0,
                    fontSize: 10,
                    color: C.textFaint,
                    fontFamily: "'DM Mono', monospace",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}>
                  IoT Analytics · Daily Sensor History
                </p>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: C.greenBg,
              border: `1px solid ${C.greenBorder}`,
              borderRadius: 8,
              padding: "8px 14px",
            }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: C.greenBright,
                boxShadow: `0 0 6px ${C.greenBright}`,
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: C.greenMid,
                fontFamily: "'DM Mono', monospace",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}>
              Active · Monitoring
            </span>
          </div>
        </div>

        {/* Date Selector - Single Date */}
        <div
          style={{
            marginBottom: 26,
            padding: "14px 18px",
            background: C.white,
            border: `1px solid ${C.borderLight}`,
            borderRadius: 12,
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 10,
            }}>
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              style={{ color: C.textFaint }}>
              <rect
                x="1"
                y="2"
                width="14"
                height="13"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path d="M1 6h14" stroke="currentColor" strokeWidth="1.3" />
              <path
                d="M5 1v2M11 1v2"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: C.textFaint,
                fontFamily: "'DM Mono', monospace",
              }}>
              Select Date (Full Day: 00:00 - 23:59)
            </span>
            {loading && (
              <span
                style={{
                  fontSize: 10,
                  color: C.greenBright,
                  fontFamily: "'DM Mono', monospace",
                  marginLeft: 4,
                }}>
                · loading…
              </span>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}>
            <div style={inputWrap}>
              <span style={inputLabel}>Date</span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={inputStyle}
              />
            </div>
            <button
              onClick={() => setSelectedDate(getDefaultDate())}
              style={{
                ...btnBase,
                color: C.greenMid,
                borderColor: C.greenBorder,
                background: C.greenBg,
              }}>
              Today
            </button>
          </div>

          <p
            style={{
              margin: "8px 0 0",
              fontSize: 10,
              color: C.textFaint,
              fontFamily: "'DM Mono', monospace",
            }}>
            Showing data for {selectedDate} · Full day from 00:00 to 23:59
          </p>
        </div>

        {/* Summary Cards */}
        <div style={{ marginBottom: 8 }}>
          <span style={sectionLabel}>— Daily summary</span>
        </div>
        <div
          style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 24,
          }}>
          <SummaryCard
            label="Motion events"
            value={pirDetected || 0}
            delta=""
            deltaUp={false}
          />
          <SummaryCard
            label="Door unlocked"
            value={doorOpenCnt || 0}
            delta=""
            deltaUp={false}
          />
          <SummaryCard
            label="RFID detected"
            value={rfidDetected || 0}
            delta=""
            deltaUp={false}
            accent={C.brownMid}
          />
          <div
            style={{
              background: C.white,
              border: `1px solid ${C.borderLight}`,
              borderRadius: 12,
              padding: "16px 18px",
              display: "flex",
              flexDirection: "column",
              gap: 5,
              flex: "1 1 130px",
            }}>
            <span
              style={{
                fontSize: 10,
                color: C.textFaint,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "'DM Mono', monospace",
              }}>
              Risk level
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 2,
              }}>
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  color: C.textPrimary,
                  fontFamily: "'Syne', sans-serif",
                  lineHeight: 1,
                }}>
                Low
              </span>
              <StatusBadge level="Low" />
            </div>
            <span
              style={{
                fontSize: 10,
                color: C.textFaint,
                fontFamily: "'DM Mono', monospace",
              }}>
              Based on daily activity
            </span>
          </div>
          <div
            style={{
              background: C.greenDeep,
              border: `1px solid ${C.greenBright}`,
              borderRadius: 12,
              padding: "16px 18px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              flex: "1 1 130px",
            }}>
            <span
              style={{
                fontSize: 10,
                color: C.greenLight,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "'DM Mono', monospace",
              }}>
              Security score
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#ffffff",
                  fontFamily: "'Syne', sans-serif",
                  lineHeight: 1,
                }}>
                92
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: C.greenLight,
                  fontFamily: "'DM Mono', monospace",
                }}>
                /100
              </span>
            </div>
            <span
              style={{
                fontSize: 10,
                color: C.greenLight,
                fontFamily: "'DM Mono', monospace",
              }}>
              Stable
            </span>
          </div>
        </div>

        {/* Charts Grid with Time Sliders */}
        <div style={{ marginBottom: 12 }}>
          <span style={sectionLabel}>
            — Sensor analytics (use sliders to zoom)
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
            marginBottom: 20,
          }}>
          {/* RFID */}
          <ChartCard
            title="RFID Tag Status"
            icon="📡"
            statBadges={
              <>
                <StatBadge
                  label="Detected"
                  value={rfidDetected}
                  color={C.brownMid}
                />
                <StatBadge
                  label="Not Detected"
                  value={
                    rfidTotal !== null && rfidDetected !== null
                      ? rfidTotal - rfidDetected
                      : null
                  }
                  color={C.textFaint}
                />
                <StatBadge
                  label="Total"
                  value={rfidTotal}
                  color={C.textMuted}
                />
              </>
            }
            timeRange={rfidTimeRange}
            onTimeRangeChange={setRfidTimeRange}>
            <StatusLineChart
              stats={rfidStats}
              color={C.brownMid}
              labelTrue="Detected"
              labelFalse="Not Detected"
              timeRange={rfidTimeRange}
              yAxisConfig={rfidAxisY}
            />
          </ChartCard>

          {/* PIR */}
          <ChartCard
            title="PIR Motion Status"
            icon="👁️"
            statBadges={
              <>
                <StatBadge
                  label="Motion"
                  value={pirDetected}
                  color={C.greenBright}
                />
                <StatBadge
                  label="Idle"
                  value={
                    pirTotal !== null && pirDetected !== null
                      ? pirTotal - pirDetected
                      : null
                  }
                  color={C.textFaint}
                />
                <StatBadge label="Total" value={pirTotal} color={C.textMuted} />
              </>
            }
            timeRange={pirTimeRange}
            onTimeRangeChange={setPirTimeRange}>
            <StatusLineChart
              stats={pirStats}
              color={C.greenBright}
              labelTrue="Motion Detected"
              labelFalse="No Motion"
              timeRange={pirTimeRange}
              yAxisConfig={pirAxisY}
            />
          </ChartCard>

          {/* Door State */}
          <ChartCard
            title="Door State (Limit Switch)"
            icon="🚪"
            statBadges={
              <>
                <StatBadge
                  label="Open"
                  value={doorOpenCnt}
                  color={C.alertRed}
                />
                <StatBadge
                  label="Closed"
                  value={
                    doorTotal !== null && doorOpenCnt !== null
                      ? doorTotal - doorOpenCnt
                      : null
                  }
                  color={C.greenBright}
                />
                <StatBadge
                  label="Total"
                  value={doorTotal}
                  color={C.textMuted}
                />
              </>
            }
            timeRange={doorTimeRange}
            onTimeRangeChange={setDoorTimeRange}>
            <StatusLineChart
              stats={limitStats}
              color={C.brownDeep}
              labelTrue="Open (Not Locked)"
              labelFalse="Closed (Locked)"
              timeRange={doorTimeRange}
              yAxisConfig={doorAxisY}
            />
          </ChartCard>

          {/* Vibration */}
          <ChartCard
            title="Vibration Sensor Intensity"
            icon="📳"
            statBadges={
              <>
                <StatBadge label="Peak" value={vibMax} color={C.alertRed} />
                <StatBadge label="Avg" value={vibAvg} color={C.brownLight} />
                <StatBadge
                  label="Readings"
                  value={vibrationStats?.data?.length ?? null}
                  color={C.textMuted}
                />
              </>
            }
            timeRange={vibrationTimeRange}
            onTimeRangeChange={setVibrationTimeRange}>
            {vibrationStats &&
            vibrationStats.labels &&
            vibrationStats.labels.length > 0 ? (
              (() => {
                // Filter vibration data based on time range
                const filteredLabels = [];
                const filteredData = [];
                vibrationStats.labels.forEach((label, index) => {
                  const timeStr = extractTime(label);
                  const minutes = timeToMinutes(timeStr);
                  if (
                    minutes >= vibrationTimeRange[0] &&
                    minutes <= vibrationTimeRange[1]
                  ) {
                    filteredLabels.push(timeStr);
                    filteredData.push(vibrationStats.data[index]);
                  }
                });

                if (filteredLabels.length === 0) return <EmptyState />;

                return (
                  <Line
                    data={{
                      labels: filteredLabels,
                      datasets: [
                        {
                          label: "Vibration Intensity",
                          data: filteredData,
                          fill: true,
                          borderColor: C.brownMid,
                          backgroundColor: `${C.brownMid}12`,
                          tension: 0.4,
                          pointRadius: 2,
                          pointBackgroundColor: C.brownMid,
                        },
                      ],
                    }}
                    options={{
                      ...baseChart,
                      scales: {
                        x: {
                          ...axisStyle,
                          title: {
                            display: true,
                            text: "Time (HH:MM:SS)",
                            color: C.textFaint,
                            font: { size: 10 },
                          },
                          ticks: {
                            ...axisStyle.ticks,
                            maxTicksLimit: 6,
                            autoSkip: true,
                            maxRotation: 45,
                          },
                        },
                        y: {
                          ...axisStyle,
                          title: {
                            display: true,
                            text: "Intensity",
                            color: C.textFaint,
                            font: { size: 10 },
                          },
                        },
                      },
                    }}
                  />
                );
              })()
            ) : (
              <EmptyState />
            )}
          </ChartCard>
        </div>

        {/* Behavioral Intelligence */}
        <div style={{ marginBottom: 12 }}>
          <span style={sectionLabel}>— Behavioral intelligence</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            marginBottom: 20,
          }}>
          {/* Anomaly detection */}
          <div
            style={{
              background: C.white,
              border: `1px solid ${C.borderLight}`,
              borderRadius: 14,
              padding: "18px 20px",
            }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 14,
              }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  background: C.alertRedBg,
                  border: `1px solid ${C.alertRedBdr}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                }}>
                ⚠️
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 12,
                  fontWeight: 700,
                  color: C.textSecond,
                  fontFamily: "'Syne', sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}>
                Anomaly Detection
              </h2>
            </div>

            <p
              style={{
                margin: "0 0 8px",
                fontSize: 9,
                color: C.textFaint,
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}>
              Deviation by user
            </p>
            <DeviationBar user="User A" percent={12} color={C.greenBright} />
            <DeviationBar user="User B" percent={38} color={C.alertAmber} />
            <DeviationBar user="Guest" percent={95} color={C.alertRed} />

            <p
              style={{
                margin: "14px 0 8px",
                fontSize: 9,
                color: C.textFaint,
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}>
              Alert log
            </p>
            <div
              style={{
                fontSize: 9,
                color: C.borderMid,
                fontFamily: "'DM Mono', monospace",
                marginBottom: 4,
                display: "flex",
                gap: 8,
                padding: "0 0 4px",
                borderBottom: `1px solid ${C.borderLight}`,
              }}>
              <span style={{ minWidth: 52 }}>TIME</span>
              <span style={{ minWidth: 48 }}>USER</span>
              <span style={{ flex: 1 }}>EVENT</span>
              <span style={{ minWidth: 32, textAlign: "right" }}>DEV</span>
              <span style={{ minWidth: 58 }}>&nbsp;</span>
            </div>
            <AlertRow
              time="03:02"
              user="Guest"
              event="Unusual exit — 3 AM"
              deviation="95%"
              status="ANOMALY"
            />
            <AlertRow
              time="05:45"
              user="User B"
              event="Exit 2hr earlier than baseline"
              deviation="38%"
              status="WARNING"
            />
            <AlertRow
              time="07:30"
              user="User A"
              event="Routine exit, within range"
              deviation="12%"
              status="NORMAL"
            />
            <AlertRow
              time="07:31"
              user="System"
              event="Auto-lock triggered"
              deviation="—"
              status="NORMAL"
            />
          </div>

          {/* User overview */}
          <div
            style={{
              background: C.white,
              border: `1px solid ${C.borderLight}`,
              borderRadius: 14,
              padding: "18px 20px",
            }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 14,
              }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  background: C.brownBg,
                  border: `1px solid ${C.brownBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                }}>
                👥
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 12,
                  fontWeight: 700,
                  color: C.textSecond,
                  fontFamily: "'Syne', sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}>
                Multi-User Overview
              </h2>
            </div>

            <UserRow
              initials="UA"
              name="User A"
              info="Typical exit 7:30 AM · Locks in 2s · Forgot key: 0×"
              risk="Low"
              accentColor={C.greenPale}
            />
            <UserRow
              initials="UB"
              name="User B"
              info="Typical exit 7:45 AM · Locks in 5s · Forgot key: 2×"
              risk="Medium"
              accentColor={C.creamDeep}
            />
            <UserRow
              initials="GS"
              name="Guest"
              info="Irregular pattern · Key inside lock"
              risk="High"
              accentColor="#f5d5cc"
            />

            <p
              style={{
                margin: "14px 0 8px",
                fontSize: 9,
                color: C.textFaint,
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}>
              Activity timeline
            </p>
            {[
              {
                time: "03:02",
                user: "Guest",
                event: "Exit — anomaly detected",
                color: C.alertRed,
              },
              {
                time: "05:45",
                user: "User B",
                event: "Exit — 2hr before baseline",
                color: C.alertAmber,
              },
              {
                time: "07:30",
                user: "User A",
                event: "Exit — normal pattern",
                color: C.greenBright,
              },
              {
                time: "07:31",
                user: "System",
                event: "Auto-lock triggered",
                color: C.brownMid,
              },
            ].map((row, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 0",
                  borderBottom: `1px solid ${C.borderLight}`,
                }}>
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: row.color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    color: C.textFaint,
                    fontFamily: "'DM Mono', monospace",
                    minWidth: 50,
                    flexShrink: 0,
                  }}>
                  {row.time}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: C.textMuted,
                    fontFamily: "'DM Mono', monospace",
                    minWidth: 48,
                    flexShrink: 0,
                  }}>
                  {row.user}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: C.textSecond,
                    fontFamily: "'DM Mono', monospace",
                    flex: 1,
                  }}>
                  {row.event}
                </span>
              </div>
            ))}

            <div
              style={{
                marginTop: 14,
                padding: "10px 12px",
                background: C.greenBg,
                border: `1px solid ${C.greenBorder}`,
                borderRadius: 8,
                fontSize: 10,
                color: C.greenMid,
                fontFamily: "'DM Mono', monospace",
              }}>
              🕐 Next expected exit: User A — in ~15 min (based on 7-day
              pattern)
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            fontSize: 10,
            color: C.borderMid,
            fontFamily: "'DM Mono', monospace",
            paddingTop: 8,
            letterSpacing: "0.08em",
          }}>
          Smart Door Lock IoT Analytics · Daily Sensor History · {selectedDate}
        </div>
      </div>
    </>
  );
}

export default HistoryAnalytics;
