import { useState, useEffect } from "react";
import LiveDoorView from "../components/live-door/LiveDoorView";
import { SensorCard } from "../components/SensorCard";
import { DecisionEngine } from "../components/DecisionEngine";
import { EventLog } from "../components/EventLog";
import { TeamModules } from "../components/TeamModules";

// ── Palette ──────────────────────────────────────────────────────────────────
// Black:  #0f0f0f / #1a1a1a / #2a2a2a
// Brown:  #6b4c35 / #8b6247 / #a87c5f / #c9a882 / #e8d5be / #f5ede2
// Green:  #1a3a2a / #2d5a3d / #3d7a52 / #52a06b / #7ec896 / #b8e8c8
// White:  #ffffff / #fafaf8 / #f5f3ee

const T = {
  // Backgrounds
  pageBg: "#fafaf8",
  surfaceWhite: "#ffffff",
  surfaceCream: "#f5f3ee",
  surfaceBrown: "#f0e8dc",

  // Borders
  borderLight: "#e8d5be",
  borderMid: "#c9a882",
  borderDark: "#a87c5f",

  // Text
  textPrimary: "#0f0f0f",
  textSecond: "#2a2a2a",
  textMuted: "#6b4c35",
  textFaint: "#a87c5f",

  // Accents — Green
  greenDeep: "#1a3a2a",
  greenMid: "#2d5a3d",
  greenBright: "#3d7a52",
  greenLight: "#7ec896",
  greenPale: "#b8e8c8",
  greenBg: "rgba(61,122,82,0.08)",
  greenBorder: "rgba(61,122,82,0.25)",

  // Accents — Brown/Amber
  brownDeep: "#6b4c35",
  brownMid: "#8b6247",
  brownLight: "#c9a882",
  brownBg: "rgba(107,76,53,0.08)",
  brownBorder: "rgba(107,76,53,0.2)",

  // Danger (deep brown-red for alerts)
  dangerText: "#7a2e1a",
  dangerBg: "rgba(122,46,26,0.08)",
  dangerBorder: "rgba(122,46,26,0.2)",
};

export default function Dashboard() {
  const [doorOpen, setDoorOpen] = useState(false);
  const [keysPresent, setKeysPresent] = useState(false);
  const [vibration, setVibration] = useState(false);
  const [userPresent, setUserPresent] = useState(true);
  const [logs, setLogs] = useState([
    {
      id: "1",
      time: "11:57:31",
      message: "RFID tag in range — keys present",
      color: "green",
    },
    {
      id: "2",
      time: "11:56:12",
      message: "PIR: User left detection zone",
      color: "red",
    },
    {
      id: "3",
      time: "00:00:00",
      message: "Door closed — reed switch nominal",
      color: "green",
    },
    {
      id: "4",
      time: "BOOT",
      message: "System started. All sensors online.",
      color: "blue",
    },
  ]);

  const addLog = (message, color) => {
    const now = new Date().toTimeString().slice(0, 8);
    setLogs((prev) => [
      { id: String(Date.now()), time: now, message, color },
      ...prev.slice(0, 9),
    ]);
  };

  const handleOpenDoor = () => {
    if (doorOpen) return;
    setDoorOpen(true);
    addLog("Door opened — reed switch triggered", "amber");
  };
  const handleCloseDoor = () => {
    if (!doorOpen) return;
    setDoorOpen(false);
    addLog("Door closed — secured", "green");
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.12) {
        setKeysPresent((prev) => {
          const nv = !prev;
          addLog(
            nv
              ? "RFID tag in range — keys present"
              : "RFID tag left range — keys absent",
            nv ? "green" : "blue",
          );
          return nv;
        });
      }
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!vibration && Math.random() < 0.08) {
        setVibration(true);
        addLog("SW-420: Key vibration detected at lock", "amber");
        setTimeout(() => {
          setVibration(false);
          addLog("Vibration cleared — 30s timer elapsed", "blue");
        }, 6000);
      }
    }, 5500);
    return () => clearInterval(interval);
  }, [vibration]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.07) {
        setUserPresent((prev) => {
          const nv = !prev;
          addLog(
            nv ? "PIR: User returned to zone" : "PIR: User left detection zone",
            nv ? "green" : "red",
          );
          return nv;
        });
      }
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        .dash-root { font-family: 'Syne', sans-serif; background: ${T.pageBg}; }
        .dash-label { font-family: 'DM Mono', monospace; }
        .door-toggle-btn {
          position: absolute; bottom: 16px; right: 16px; z-index: 20;
          display: flex; align-items: center; gap: 8px;
          padding: 8px 16px; border-radius: 8px;
          border: 1px solid ${T.borderMid};
          background: ${T.surfaceWhite};
          color: ${T.textPrimary};
          font-family: 'DM Mono', monospace; font-size: 11px;
          text-transform: uppercase; letter-spacing: 0.1em;
          cursor: pointer; transition: all 0.15s;
        }
        .door-toggle-btn:hover { background: ${T.surfaceCream}; border-color: ${T.brownDeep}; }
        .door-toggle-btn:active { transform: scale(0.98); }
        .sensor-section-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px; color: ${T.textFaint};
          text-transform: uppercase; letter-spacing: 0.22em;
          margin-bottom: 8px;
        }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${T.borderMid}; border-radius: 4px; }
      `}</style>

      <div
        className="dash-root"
        style={{ display: "flex", flexDirection: "row", minHeight: "100vh" }}>
        {/* Left: Live Door View */}
        <section
          style={{
            flex: 1,
            minHeight: 320,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(160deg, ${T.surfaceCream} 0%, ${T.surfaceBrown} 100%)`,
            borderRight: `1px solid ${T.borderLight}`,
          }}>
          {/* Top label */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 30,
            }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: T.greenBright,
                boxShadow: `0 0 6px ${T.greenBright}`,
              }}
            />
            <span
              className="dash-label"
              style={{
                fontSize: 10,
                color: T.textMuted,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
              }}>
              Live Door View
            </span>
          </div>

          <LiveDoorView doorOpen={doorOpen} />

          <button
            type="button"
            onClick={doorOpen ? handleCloseDoor : handleOpenDoor}
            className="door-toggle-btn">
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 16 }}>
              {doorOpen ? "lock_open" : "lock"}
            </span>
            <span>{doorOpen ? "Close Door" : "Open Door"}</span>
          </button>

          {/* Corner accent */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: 80,
              height: 80,
              borderTop: `1px solid ${T.borderLight}`,
              borderRight: `1px solid ${T.borderLight}`,
              borderTopRightRadius: 40,
              pointerEvents: "none",
              opacity: 0.4,
            }}
          />
        </section>

        {/* Right: Security Dashboard */}
        <section
          style={{
            width: 340,
            flexShrink: 0,
            background: T.surfaceWhite,
            borderLeft: `1px solid ${T.borderLight}`,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            maxHeight: "100vh",
            overflow: "hidden",
          }}>
          {/* Header */}
          <div
            style={{
              padding: "16px 20px",
              borderBottom: `1px solid ${T.borderLight}`,
              background: T.surfaceWhite,
              flexShrink: 0,
            }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 4,
              }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: T.greenMid,
                  border: `1px solid ${T.greenBright}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                }}>
                🔒
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 16,
                  fontWeight: 700,
                  color: T.textPrimary,
                  letterSpacing: "-0.02em",
                }}>
                Security Dashboard
              </h2>
            </div>
            <p
              className="dash-label"
              style={{
                margin: 0,
                fontSize: 10,
                color: T.textFaint,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
              }}>
              Arduino UNO · 4 active sensors
            </p>
          </div>

          {/* Scrollable body */}
          <div
            style={{
              overflowY: "auto",
              flex: 1,
              minHeight: 0,
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}>
            {/* Sensor Status */}
            <div>
              <p className="sensor-section-label">Sensor Status</p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                }}>
                <SensorCard
                  icon="sensor_door"
                  label="Reed Switch"
                  value={doorOpen ? "Open" : "Closed"}
                  meta="Member 1 · Pin 2"
                  variant={doorOpen ? "amber" : "green"}
                  iconColor="text-amber-700"
                />
                <SensorCard
                  icon="vpn_key"
                  label="RFID RC522"
                  value={keysPresent ? "Present" : "Absent"}
                  meta="Member 2 · SPI"
                  variant={keysPresent ? "green" : "dim"}
                  iconColor="text-amber-600"
                />
                <SensorCard
                  icon="vibration"
                  label="SW-420 Vibration"
                  value={vibration ? "Detected!" : "Idle"}
                  meta="Member 3 · Pin 3"
                  variant={vibration ? "red" : "dim"}
                  iconColor="text-orange-500"
                />
                <SensorCard
                  icon="person"
                  label="PIR Motion"
                  value={userPresent ? "Detected" : "No Motion"}
                  meta="Member 4 · Pin 4"
                  variant={userPresent ? "green" : "red"}
                  iconColor="text-blue-600"
                  alertBorder={!userPresent}
                />
              </div>
            </div>

            {/* Decision Engine */}
            <div>
              <p className="sensor-section-label">Decision Engine</p>
              <DecisionEngine
                doorOpen={doorOpen}
                keysPresent={keysPresent}
                vibration={vibration}
                userPresent={userPresent}
              />
            </div>

            {/* Event Log */}
            <div>
              <p className="sensor-section-label">Event Log</p>
              <EventLog entries={logs} />
            </div>

            {/* Team Modules */}
            <div>
              <p className="sensor-section-label">Team Modules</p>
              <TeamModules />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
