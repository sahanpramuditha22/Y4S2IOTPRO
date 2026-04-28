import React, { useState } from "react";

// ── Palette (matches Dashboard + HistoryAnalytics) ────────────────────────────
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
  brownBg: "rgba(107,76,53,0.07)",
  brownBorder: "rgba(107,76,53,0.2)",
  alertRed: "#7a2e1a",
  alertRedBg: "rgba(122,46,26,0.07)",
  alertRedBdr: "rgba(122,46,26,0.2)",
  alertAmber: "#7a5a1a",
  alertAmberBg: "rgba(122,90,26,0.07)",
  alertAmberBdr: "rgba(122,90,26,0.2)",
};

// ── Reusable primitives ───────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <p
      style={{
        margin: "0 0 14px",
        fontSize: 10,
        color: C.textFaint,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        fontFamily: "'DM Mono', monospace",
      }}>
      — {children}
    </p>
  );
}

function Card({ children, style }) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 14,
        padding: "18px 20px",
        ...style,
      }}>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 40,
        height: 22,
        borderRadius: 11,
        border: "none",
        cursor: "pointer",
        background: checked ? C.greenBright : C.borderMid,
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
        padding: 0,
      }}>
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: C.white,
          position: "absolute",
          top: 3,
          left: checked ? 21 : 3,
          transition: "left 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
        }}
      />
    </button>
  );
}

function SettingRow({ label, description, children, last }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        paddingBottom: last ? 0 : 14,
        marginBottom: last ? 0 : 14,
        borderBottom: last ? "none" : `1px solid ${C.borderLight}`,
      }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: C.textPrimary,
            fontFamily: "'Syne', sans-serif",
          }}>
          {label}
        </div>
        {description && (
          <div
            style={{
              fontSize: 10,
              color: C.textFaint,
              fontFamily: "'DM Mono', monospace",
              marginTop: 2,
            }}>
            {description}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

function SelectInput({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        background: C.cream,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 7,
        padding: "5px 10px",
        fontSize: 11,
        color: C.textPrimary,
        fontFamily: "'DM Mono', monospace",
        cursor: "pointer",
        outline: "none",
      }}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        background: C.cream,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 7,
        padding: "6px 10px",
        fontSize: 11,
        color: C.textPrimary,
        fontFamily: "'DM Mono', monospace",
        outline: "none",
        width: 180,
      }}
    />
  );
}

function Badge({ children, color, bg, border }) {
  return (
    <span
      style={{
        fontSize: 9,
        fontWeight: 600,
        padding: "2px 8px",
        borderRadius: 20,
        color,
        background: bg,
        border: `1px solid ${border}`,
        fontFamily: "'DM Mono', monospace",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
      }}>
      {children}
    </span>
  );
}

function SaveBtn({ onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        height: 38,
        padding: "0 20px",
        borderRadius: 8,
        border: `1px solid ${C.greenBorder}`,
        background: C.greenBg,
        color: C.greenMid,
        fontFamily: "'DM Mono', monospace",
        fontSize: 11,
        cursor: "pointer",
        fontWeight: 600,
      }}>
      {label || "Save changes"}
    </button>
  );
}

// ── Automation card ───────────────────────────────────────────────────────────
function AutomationCard({ ifLabel, ifCondition, thenLabel }) {
  const [enabled, setEnabled] = useState(true);
  return (
    <div
      style={{
        background: C.cream,
        border: `1px solid ${C.borderLight}`,
        borderRadius: 10,
        padding: "12px 14px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
        <span
          style={{
            fontSize: 10,
            color: C.textFaint,
            fontFamily: "'DM Mono', monospace",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}>
          Automation
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Badge
            color={enabled ? C.greenBright : C.textFaint}
            bg={enabled ? C.greenBg : "transparent"}
            border={enabled ? C.greenBorder : C.borderLight}>
            {enabled ? "Active" : "Paused"}
          </Badge>
          <Toggle checked={enabled} onChange={setEnabled} />
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: 6,
          flexWrap: "wrap",
          alignItems: "center",
        }}>
        <span
          style={{
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            color: C.textFaint,
          }}>
          If
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            fontFamily: "'Syne', sans-serif",
            color: C.textPrimary,
            background: C.white,
            border: `1px solid ${C.borderLight}`,
            borderRadius: 5,
            padding: "2px 8px",
          }}>
          {ifLabel}
        </span>
        <span
          style={{
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            color: C.textFaint,
          }}>
          triggers
        </span>
        <span
          style={{
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            color: C.brownMid,
            background: C.brownBg,
            border: `1px solid ${C.brownBorder}`,
            borderRadius: 5,
            padding: "2px 8px",
          }}>
          {ifCondition}
        </span>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <span
          style={{
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            color: C.textFaint,
          }}>
          then
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            fontFamily: "'Syne', sans-serif",
            color: C.greenMid,
            background: C.greenBg,
            border: `1px solid ${C.greenBorder}`,
            borderRadius: 5,
            padding: "2px 8px",
          }}>
          {thenLabel}
        </span>
      </div>
    </div>
  );
}

// ── Tab panels ────────────────────────────────────────────────────────────────
function GeneralPanel() {
  const [lockName, setLockName] = useState("SmartDoorNODE_01");
  const [location, setLocation] = useState("ESTATE_HQ");
  const [timezone, setTimezone] = useState("Asia/Colombo");
  const [autoLock, setAutoLock] = useState(true);
  const [autoLockDelay, setAutoLockDelay] = useState("30");
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState("light");
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <SectionLabel>Device identity</SectionLabel>
        <SettingRow
          label="Lock name"
          description="Displayed across dashboard and reports">
          <TextInput
            value={lockName}
            onChange={setLockName}
            placeholder="Device name"
          />
        </SettingRow>
        <SettingRow
          label="Location tag"
          description="Site or estate identifier">
          <TextInput
            value={location}
            onChange={setLocation}
            placeholder="Location"
          />
        </SettingRow>
        <SettingRow
          label="Timezone"
          description="Used for timestamps and analytics"
          last>
          <SelectInput
            value={timezone}
            onChange={setTimezone}
            options={[
              { value: "Asia/Colombo", label: "Asia/Colombo (IST +5:30)" },
              { value: "Asia/Kolkata", label: "Asia/Kolkata (IST +5:30)" },
              { value: "Europe/London", label: "Europe/London (GMT)" },
              { value: "America/New_York", label: "America/New_York (EST)" },
            ]}
          />
        </SettingRow>
      </Card>

      <Card>
        <SectionLabel>Lock behaviour</SectionLabel>
        <SettingRow
          label="Auto-lock"
          description="Automatically lock after door closes">
          <Toggle checked={autoLock} onChange={setAutoLock} />
        </SettingRow>
        <SettingRow
          label="Auto-lock delay"
          description="Seconds before locking after door closure"
          last>
          <SelectInput
            value={autoLockDelay}
            onChange={setAutoLockDelay}
            options={[
              { value: "5", label: "5 seconds" },
              { value: "10", label: "10 seconds" },
              { value: "30", label: "30 seconds" },
              { value: "60", label: "1 minute" },
            ]}
          />
        </SettingRow>
      </Card>

      <Card>
        <SectionLabel>Display</SectionLabel>
        <SettingRow label="Language" description="Interface language">
          <SelectInput
            value={language}
            onChange={setLanguage}
            options={[
              { value: "en", label: "English" },
              { value: "si", label: "Sinhala" },
            ]}
          />
        </SettingRow>
        <SettingRow label="Theme" description="Visual appearance" last>
          <SelectInput
            value={theme}
            onChange={setTheme}
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
          />
        </SettingRow>
      </Card>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <SaveBtn onClick={save} label={saved ? "✓ Saved" : "Save changes"} />
        <button
          style={{
            height: 38,
            padding: "0 16px",
            borderRadius: 8,
            border: `1px solid ${C.borderLight}`,
            background: C.cream,
            color: C.textMuted,
            fontFamily: "'DM Mono', monospace",
            fontSize: 11,
            cursor: "pointer",
          }}>
          Reset
        </button>
      </div>
    </div>
  );
}

function NotificationsPanel() {
  const [criticalPush, setCriticalPush] = useState(true);
  const [systemEmail, setSystemEmail] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [motionAlert, setMotionAlert] = useState(true);
  const [vibrationAlert, setVibrationAlert] = useState(true);
  const [rfidAlert, setRfidAlert] = useState(false);
  const [quietHours, setQuietHours] = useState(true);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [quietFrom, setQuietFrom] = useState("22");
  const [quietTo, setQuietTo] = useState("6");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <SectionLabel>Alert channels</SectionLabel>
        <SettingRow
          label="Critical push notifications"
          description="Immediate alerts for anomalies and breaches">
          <Toggle checked={criticalPush} onChange={setCriticalPush} />
        </SettingRow>
        <SettingRow
          label="System status email logs"
          description="Daily digest of all sensor events">
          <Toggle checked={systemEmail} onChange={setSystemEmail} />
        </SettingRow>
        <SettingRow
          label="SMS priority alerts"
          description="Text messages for highest-severity events"
          last>
          <Toggle checked={smsAlerts} onChange={setSmsAlerts} />
        </SettingRow>
      </Card>

      <Card>
        <SectionLabel>Contact details</SectionLabel>
        <SettingRow label="Phone number" description="Used for SMS alerts">
          <TextInput
            value={phone}
            onChange={setPhone}
            placeholder="+94 77 000 0000"
          />
        </SettingRow>
        <SettingRow
          label="Email address"
          description="Used for log delivery"
          last>
          <TextInput
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
          />
        </SettingRow>
      </Card>

      <Card>
        <SectionLabel>Trigger events</SectionLabel>
        <SettingRow
          label="Motion detected"
          description="Alert when PIR sensor trips">
          <Toggle checked={motionAlert} onChange={setMotionAlert} />
        </SettingRow>
        <SettingRow
          label="Vibration alert"
          description="Alert on SW-420 activation">
          <Toggle checked={vibrationAlert} onChange={setVibrationAlert} />
        </SettingRow>
        <SettingRow
          label="RFID tag absent"
          description="Alert when key leaves range"
          last>
          <Toggle checked={rfidAlert} onChange={setRfidAlert} />
        </SettingRow>
      </Card>

      <Card>
        <SectionLabel>Quiet hours</SectionLabel>
        <SettingRow
          label="Enable quiet hours"
          description="Suppress non-critical alerts during set window">
          <Toggle checked={quietHours} onChange={setQuietHours} />
        </SettingRow>
        <SettingRow
          label="Quiet window"
          description="No non-critical notifications in this period"
          last>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <SelectInput
              value={quietFrom}
              onChange={setQuietFrom}
              options={[
                { value: "20", label: "8:00 PM" },
                { value: "21", label: "9:00 PM" },
                { value: "22", label: "10:00 PM" },
                { value: "23", label: "11:00 PM" },
              ]}
            />
            <span
              style={{
                fontSize: 10,
                color: C.textFaint,
                fontFamily: "'DM Mono', monospace",
              }}>
              to
            </span>
            <SelectInput
              value={quietTo}
              onChange={setQuietTo}
              options={[
                { value: "5", label: "5:00 AM" },
                { value: "6", label: "6:00 AM" },
                { value: "7", label: "7:00 AM" },
                { value: "8", label: "8:00 AM" },
              ]}
            />
          </div>
        </SettingRow>
      </Card>

      <SaveBtn label="Save notification settings" />
    </div>
  );
}

function HardwarePanel() {
  const [runningDiag, setRunningDiag] = useState(false);
  const [diagDone, setDiagDone] = useState(false);

  const runDiag = () => {
    setRunningDiag(true);
    setDiagDone(false);
    setTimeout(() => {
      setRunningDiag(false);
      setDiagDone(true);
    }, 2200);
  };

  const sensors = [
    {
      name: "Reed Switch (Limit)",
      pin: "Pin 2",
      status: "Online",
      member: "Member 1",
      value: "Closed",
      ok: true,
    },
    {
      name: "RFID RC522",
      pin: "SPI Bus",
      status: "Online",
      member: "Member 2",
      value: "Key in lock",
      ok: true,
    },
    {
      name: "SW-420 Vibration",
      pin: "Pin 3",
      status: "Online",
      member: "Member 3",
      value: "Idle",
      ok: true,
    },
    {
      name: "PIR HC-SR501",
      pin: "Pin 4",
      status: "Online",
      member: "Member 4",
      value: "No Motion",
      ok: true,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* System health hero */}
      <div
        style={{
          background: C.greenDeep,
          border: `1px solid ${C.greenBright}`,
          borderRadius: 14,
          padding: "20px 22px",
        }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}>
          <div>
            <p
              style={{
                margin: "0 0 4px",
                fontSize: 10,
                color: C.greenLight,
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}>
              Arduino UNO · System health
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 32,
                fontWeight: 800,
                color: "#fff",
                fontFamily: "'Syne', sans-serif",
                lineHeight: 1,
              }}>
              99.2%
            </p>
            <p
              style={{
                margin: "6px 0 0",
                fontSize: 10,
                color: "rgba(255,255,255,0.4)",
                fontFamily: "'DM Mono', monospace",
              }}>
              Running with 2.4ms latency · Encrypted flow active
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              alignItems: "flex-end",
            }}>
            {[
              {
                label: "Battery Level",
                value: "98%",
                sub: "Est. 14 days remaining",
              },
              { label: "Wi-Fi Signal", value: "−42 dBm", sub: "Strong signal" },
            ].map((item) => (
              <div key={item.label} style={{ textAlign: "right" }}>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#fff",
                    fontFamily: "'Syne', sans-serif",
                  }}>
                  {item.value}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,0.4)",
                    fontFamily: "'DM Mono', monospace",
                    marginLeft: 6,
                  }}>
                  {item.label}
                </span>
                <div
                  style={{
                    fontSize: 9,
                    color: "rgba(255,255,255,0.3)",
                    fontFamily: "'DM Mono', monospace",
                  }}>
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sensor status */}
      <Card>
        <SectionLabel>Sensor status</SectionLabel>
        {sensors.map((s, i) => (
          <div
            key={s.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              paddingBottom: i < sensors.length - 1 ? 12 : 0,
              marginBottom: i < sensors.length - 1 ? 12 : 0,
              borderBottom:
                i < sensors.length - 1 ? `1px solid ${C.borderLight}` : "none",
            }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: s.ok ? C.greenBright : C.alertRed,
                flexShrink: 0,
                boxShadow: s.ok ? `0 0 5px ${C.greenBright}` : "none",
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: C.textPrimary,
                  fontFamily: "'Syne', sans-serif",
                }}>
                {s.name}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: C.textFaint,
                  fontFamily: "'DM Mono', monospace",
                }}>
                {s.member} · {s.pin}
              </div>
            </div>
            <div
              style={{
                textAlign: "right",
                display: "flex",
                flexDirection: "column",
                gap: 3,
                alignItems: "flex-end",
              }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: C.textSecond,
                  fontFamily: "'DM Mono', monospace",
                }}>
                {s.value}
              </div>
              <Badge
                color={s.ok ? C.greenBright : C.alertRed}
                bg={s.ok ? C.greenBg : C.alertRedBg}
                border={s.ok ? C.greenBorder : C.alertRedBdr}>
                {s.status}
              </Badge>
            </div>
          </div>
        ))}
      </Card>

      {/* Diagnostics */}
      <Card>
        <SectionLabel>Diagnostics</SectionLabel>
        <SettingRow
          label="Run hardware diagnostic"
          description="Test all 4 sensors and report any faults"
          last>
          <button
            onClick={runDiag}
            disabled={runningDiag}
            style={{
              height: 34,
              padding: "0 14px",
              borderRadius: 7,
              border: `1px solid ${runningDiag ? C.greenBorder : C.brownBorder}`,
              background: runningDiag ? C.greenBg : C.brownBg,
              color: runningDiag ? C.greenMid : C.brownMid,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              cursor: runningDiag ? "default" : "pointer",
              fontWeight: 600,
              transition: "all 0.2s",
            }}>
            {runningDiag
              ? "Running…"
              : diagDone
                ? "✓ All clear"
                : "Run Diagnostics"}
          </button>
        </SettingRow>
        {diagDone && (
          <div
            style={{
              marginTop: 12,
              padding: "10px 12px",
              background: C.greenBg,
              border: `1px solid ${C.greenBorder}`,
              borderRadius: 8,
              fontSize: 10,
              color: C.greenMid,
              fontFamily: "'DM Mono', monospace",
            }}>
            ✓ All 4 sensors online · Latency 2.4ms · No faults detected ·
            End-to-end encryption active
          </div>
        )}
      </Card>

      {/* Armed status card */}
      <Card style={{ background: C.textPrimary, border: "1px solid #2a2a2a" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}>
          <div>
            <p
              style={{
                margin: "0 0 4px",
                fontSize: 10,
                color: "rgba(255,255,255,0.35)",
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}>
              Security
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 800,
                color: "#fff",
                fontFamily: "'Syne', sans-serif",
              }}>
              ARMED & ACTIVE
            </p>
            <p
              style={{
                margin: "3px 0 0",
                fontSize: 10,
                color: "rgba(255,255,255,0.35)",
                fontFamily: "'DM Mono', monospace",
              }}>
              All sensors online · Battery 98%
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: C.greenLight,
                boxShadow: `0 0 6px ${C.greenLight}`,
              }}
            />
            <span
              style={{
                fontSize: 10,
                color: C.greenLight,
                fontFamily: "'DM Mono', monospace",
              }}>
              LIVE
            </span>
          </div>
        </div>
        <p
          style={{
            margin: "12px 0 0",
            fontSize: 10,
            color: "rgba(255,255,255,0.25)",
            fontFamily: "'DM Mono', monospace",
          }}>
          All settings are locally stored and end-to-end encrypted. High-end
          residential encryption active.
        </p>
      </Card>
    </div>
  );
}

function AutomationsPanel() {
  const [automations, setAutomations] = useState([
    {
      id: 1,
      ifLabel: "Motion Sensor",
      ifCondition: "At Night",
      thenLabel: "Turn On Patio Lights",
    },
    {
      id: 2,
      ifLabel: "Front Door",
      ifCondition: "Unlocked",
      thenLabel: "Capture Snapshot",
    },
  ]);
  const [showNew, setShowNew] = useState(false);
  const [newIf, setNewIf] = useState("Motion Sensor");
  const [newCond, setNewCond] = useState("At Night");
  const [newThen, setNewThen] = useState("");

  const addAutomation = () => {
    if (!newThen.trim()) return;
    setAutomations((prev) => [
      ...prev,
      {
        id: Date.now(),
        ifLabel: newIf,
        ifCondition: newCond,
        thenLabel: newThen,
      },
    ]);
    setNewThen("");
    setShowNew(false);
  };

  const removeAutomation = (id) =>
    setAutomations((prev) => prev.filter((a) => a.id !== id));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
        <SectionLabel>Smart Automations</SectionLabel>
        <button
          onClick={() => setShowNew((v) => !v)}
          style={{
            height: 30,
            padding: "0 12px",
            borderRadius: 7,
            border: `1px solid ${C.greenBorder}`,
            background: C.greenBg,
            color: C.greenMid,
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            cursor: "pointer",
            fontWeight: 600,
            marginBottom: 14,
          }}>
          + Create New
        </button>
      </div>

      {/* New automation form */}
      {showNew && (
        <Card
          style={{
            border: `1px solid ${C.greenBorder}`,
            background: C.greenBg,
          }}>
          <SectionLabel>New automation</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                flexWrap: "wrap",
              }}>
              <span
                style={{
                  fontSize: 11,
                  color: C.textFaint,
                  fontFamily: "'DM Mono', monospace",
                }}>
                If
              </span>
              <SelectInput
                value={newIf}
                onChange={setNewIf}
                options={[
                  { value: "Motion Sensor", label: "Motion Sensor" },
                  { value: "Front Door", label: "Front Door" },
                  { value: "RFID Tag", label: "RFID Tag" },
                  { value: "Vibration", label: "Vibration" },
                ]}
              />
              <span
                style={{
                  fontSize: 11,
                  color: C.textFaint,
                  fontFamily: "'DM Mono', monospace",
                }}>
                triggers
              </span>
              <SelectInput
                value={newCond}
                onChange={setNewCond}
                options={[
                  { value: "At Night", label: "At Night" },
                  { value: "Unlocked", label: "Unlocked" },
                  { value: "Detected", label: "Detected" },
                  { value: "Any time", label: "Any time" },
                ]}
              />
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span
                style={{
                  fontSize: 11,
                  color: C.textFaint,
                  fontFamily: "'DM Mono', monospace",
                }}>
                then
              </span>
              <input
                value={newThen}
                onChange={(e) => setNewThen(e.target.value)}
                placeholder="Describe the action…"
                style={{
                  flex: 1,
                  background: C.white,
                  border: `1px solid ${C.borderLight}`,
                  borderRadius: 7,
                  padding: "6px 10px",
                  fontSize: 11,
                  color: C.textPrimary,
                  fontFamily: "'DM Mono', monospace",
                  outline: "none",
                }}
              />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={addAutomation}
                style={{
                  flex: 1,
                  height: 32,
                  borderRadius: 7,
                  border: `1px solid ${C.greenBorder}`,
                  background: C.greenMid,
                  color: "#fff",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 10,
                  cursor: "pointer",
                  fontWeight: 600,
                }}>
                Add automation
              </button>
              <button
                onClick={() => setShowNew(false)}
                style={{
                  height: 32,
                  padding: "0 12px",
                  borderRadius: 7,
                  border: `1px solid ${C.borderLight}`,
                  background: C.cream,
                  color: C.textMuted,
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 10,
                  cursor: "pointer",
                }}>
                Cancel
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Existing automations */}
      {automations.map((a) => (
        <div key={a.id} style={{ position: "relative" }}>
          <AutomationCard
            ifLabel={a.ifLabel}
            ifCondition={a.ifCondition}
            thenLabel={a.thenLabel}
          />
          <button
            onClick={() => removeAutomation(a.id)}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              width: 22,
              height: 22,
              borderRadius: "50%",
              border: `1px solid ${C.borderLight}`,
              background: C.cream,
              color: C.textFaint,
              cursor: "pointer",
              fontSize: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'DM Mono', monospace",
            }}>
            ×
          </button>
        </div>
      ))}

      {automations.length === 0 && (
        <div
          style={{
            padding: "24px",
            textAlign: "center",
            color: C.borderMid,
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            border: `1px dashed ${C.borderLight}`,
            borderRadius: 10,
          }}>
          No automations yet. Create one above.
        </div>
      )}

      <div
        style={{
          padding: "12px 14px",
          background: C.brownBg,
          border: `1px solid ${C.brownBorder}`,
          borderRadius: 10,
          fontSize: 10,
          color: C.brownMid,
          fontFamily: "'DM Mono', monospace",
        }}>
        Automations run locally on the Arduino. Ensure your hardware supports
        the selected action before enabling.
      </div>
    </div>
  );
}

// ── Main Settings ─────────────────────────────────────────────────────────────
const TABS = [
  { id: "general", label: "General" },
  { id: "notifications", label: "Notifications" },
  { id: "hardware", label: "Hardware" },
  { id: "automations", label: "Automations" },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.borderMid}; border-radius: 4px; }
        select { appearance: none; -webkit-appearance: none; }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: C.pageBg,
          fontFamily: "'Syne', sans-serif",
        }}>
        {/* ── Page header ── */}
        <div
          style={{
            borderBottom: `1px solid ${C.borderLight}`,
            background: C.white,
            padding: "18px 28px",
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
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
                ⚙️
              </div>
              <div>
                <h1
                  style={{
                    margin: 0,
                    fontSize: 18,
                    fontWeight: 800,
                    color: C.textPrimary,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}>
                  System Settings
                </h1>
                <p
                  style={{
                    margin: "2px 0 0",
                    fontSize: 10,
                    color: C.textFaint,
                    fontFamily: "'DM Mono', monospace",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}>
                  Configure the behavior, alerts, and underlying hardware of
                  your secure environment.
                </p>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: C.textPrimary,
                borderRadius: 8,
                padding: "8px 14px",
              }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: C.greenLight,
                  boxShadow: `0 0 5px ${C.greenLight}`,
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  color: C.greenLight,
                  fontFamily: "'DM Mono', monospace",
                  fontWeight: 500,
                }}>
                ARMED · All sensors online · Battery 98%
              </span>
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div style={{ display: "flex", minHeight: "calc(100vh - 88px)" }}>
          {/* Sidebar */}
          <aside
            style={{
              width: 190,
              flexShrink: 0,
              borderRight: `1px solid ${C.borderLight}`,
              background: C.white,
              padding: "20px 0",
              display: "flex",
              flexDirection: "column",
            }}>
            <div style={{ flex: 1 }}>
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: "11px 20px",
                      background: active ? C.cream : "transparent",
                      border: "none",
                      borderLeft: `3px solid ${active ? C.greenBright : "transparent"}`,
                      color: active ? C.textPrimary : C.textFaint,
                      fontFamily: "'Syne', sans-serif",
                      fontSize: 13,
                      fontWeight: active ? 700 : 500,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}>
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Sidebar health widget */}
            <div
              style={{
                margin: "0 14px 16px",
                padding: "12px 14px",
                background: C.cream,
                border: `1px solid ${C.borderLight}`,
                borderRadius: 10,
              }}>
              <p
                style={{
                  margin: "0 0 4px",
                  fontSize: 9,
                  color: C.textFaint,
                  fontFamily: "'DM Mono', monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}>
                System health
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: C.greenBright,
                    fontFamily: "'Syne', sans-serif",
                  }}>
                  99.2
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: C.textFaint,
                    fontFamily: "'DM Mono', monospace",
                  }}>
                  %
                </span>
              </div>
              <div
                style={{
                  height: 3,
                  borderRadius: 3,
                  background: C.borderLight,
                  marginTop: 6,
                  marginBottom: 8,
                }}>
                <div
                  style={{
                    height: "100%",
                    borderRadius: 3,
                    width: "99.2%",
                    background: C.greenBright,
                  }}
                />
              </div>
              <a
                href="#"
                style={{
                  fontSize: 10,
                  color: C.greenMid,
                  fontFamily: "'DM Mono', monospace",
                  textDecoration: "none",
                }}>
                Support →
              </a>
            </div>
          </aside>

          {/* Main content */}
          <main
            style={{
              flex: 1,
              padding: "28px",
              overflowY: "auto",
              maxWidth: 700,
            }}>
            {activeTab === "general" && <GeneralPanel />}
            {activeTab === "notifications" && <NotificationsPanel />}
            {activeTab === "hardware" && <HardwarePanel />}
            {activeTab === "automations" && <AutomationsPanel />}
          </main>
        </div>
      </div>
    </>
  );
};

export default Settings;
