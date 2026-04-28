// server.js
import express from "express";
import cors from "cors";
import { connectDB, client } from "./mongodb.config.js";

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());

// FIXED: Proper date matching function with string comparison
function dateMatch(req) {
  const { start, end } = req.query;

  if (!start || !end) {
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);

    // Format: YYYY-MM-DD HH:MM:SS
    const startDate = weekAgo.toISOString().slice(0, 10) + " 00:00:00";
    const endDate = now.toISOString().slice(0, 10) + " 23:59:59";

    return { $gte: startDate, $lte: endDate };
  }

  return {
    $gte: `${start} 00:00:00`,
    $lte: `${end} 23:59:59`,
  };
}

// Helper function to apply date filter to any field name
function applyDateFilter(req, fieldName = "time") {
  const { start, end } = req.query;

  if (!start || !end) {
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const startDate = weekAgo.toISOString().slice(0, 10) + " 00:00:00";
    const endDate = now.toISOString().slice(0, 10) + " 23:59:59";
    return { [fieldName]: { $gte: startDate, $lte: endDate } };
  }

  return {
    [fieldName]: {
      $gte: `${start} 00:00:00`,
      $lte: `${end} 23:59:59`,
    },
  };
}

// ==================== UNIFIED SENSOR LOGS ENDPOINTS ====================

// RFID from unified sensor_logs collection
// RFID from unified sensor_logs collection
app.get("/api/analytics/rfid/unified", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "time");

    const docs = await db
      .collection("sensor_logs")
      .find({
        ...dateFilter,
        type: "RFID",
      })
      .sort({ time: 1 })
      .limit(500)
      .toArray();

    const labels = docs.map((d) => d.time);

    // FIXED: Comprehensive key detection
    const data = docs.map((d) => {
      const value = d.value;

      // Key detected if:
      // 1. Value is exactly "Detected"
      // 2. Value is a key ID (non-empty, not "NONE", not "null", and length > 4)
      if (value === "Detected") return 1;
      if (
        value &&
        value !== "NONE" &&
        value !== "" &&
        value !== "null" &&
        value.length >= 4
      ) {
        return 1; // Key ID detected
      }
      return 0; // No key detected
    });

    const statuses = docs.map((d) => {
      const value = d.value;
      if (value === "Detected") return "Detected";
      if (
        value &&
        value !== "NONE" &&
        value !== "" &&
        value !== "null" &&
        value.length >= 4
      ) {
        return `Key: ${value}`; // Show key ID in tooltip
      }
      return "Not Detected";
    });

    // Extract key IDs for reference
    const keyIds = docs.map((d) => {
      const value = d.value;
      if (
        value &&
        value !== "NONE" &&
        value !== "" &&
        value !== "null" &&
        value.length >= 4
      ) {
        return value;
      }
      return null;
    });

    console.log(
      `RFID Unified: Found ${docs.length} records from ${dateFilter.time.$gte} to ${dateFilter.time.$lte}`,
    );
    console.log(`RFID Detections: ${data.filter((v) => v === 1).length}`);

    res.json({
      labels,
      data,
      statuses,
      keyIds,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// PIR from unified sensor_logs collection
app.get("/api/analytics/pir/unified", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "time");

    const docs = await db
      .collection("pir_logs")
      .find({
        ...dateFilter,
        type: "PIR",
      })
      .sort({ time: 1 })
      .limit(500)
      .toArray();

    const labels = docs.map((d) => d.time);
    const data = docs.map((d) => (d.value === "MOTION" ? 1 : 0));
    const statuses = docs.map((d) => d.value);

    console.log(
      `PIR Unified: Found ${docs.length} records from ${dateFilter.time.$gte} to ${dateFilter.time.$lte}`,
    );
    res.json({ labels, data, statuses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Vibration from unified sensor_logs collection
app.get("/api/analytics/vibration/unified", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "time");

    const docs = await db
      .collection("sensor_logs")
      .find({
        ...dateFilter,
        type: "VIBRATION",
      })
      .sort({ time: 1 })
      .limit(500)
      .toArray();

    console.log(`Vibration Unified: Found ${docs.length} records`);
    res.json({
      labels: docs.map((d) => d.time),
      data: docs.map((d) => Number(d.frequency) || 0),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== SEPARATE COLLECTION ENDPOINTS ====================

// RFID — tag_status over time (from rfid_logs)
app.get("/api/analytics/rfid", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "timestamp");

    const docs = await db
      .collection("rfid_logs")
      .find(dateFilter, {
        projection: {
          _id: 0,
          timestamp: 1,
          tag_status: 1,
          authentication_status: 1,
        },
      })
      .sort({ timestamp: 1 })
      .limit(500)
      .toArray();

    const labels = docs.map((d) => d.timestamp);
    const data = docs.map((d) => (d.tag_status === "Detected" ? 1 : 0));
    const statuses = docs.map((d) => d.tag_status);

    console.log(`RFID: Found ${docs.length} records`);
    res.json({ labels, data, statuses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PIR — motion_status over time (from pir_logs)
// PIR — motion_status over time (from pir_logs) - UPDATED
app.get("/api/analytics/pir", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "time");

    const docs = await db
      .collection("pir_logs")
      .find(dateFilter, {
        projection: {
          _id: 0,
          time: 1,
          status: 1,
        },
      })
      .sort({ time: 1 })
      .limit(500)
      .toArray();

    const labels = docs.map((d) => d.time);

    // FIXED: Check for both "MOTION_DETECTED" and "MOTION"
    const data = docs.map((d) => {
      const status = d.status;
      if (status === "MOTION_DETECTED" || status === "MOTION") {
        return 1; // Motion detected
      }
      return 0; // No motion (NO_MOTION)
    });

    const statuses = docs.map((d) => d.status);

    console.log(`PIR: Found ${docs.length} records`);
    console.log(`Motion detected: ${data.filter((v) => v === 1).length}`);
    console.log(`No motion: ${data.filter((v) => v === 0).length}`);

    res.json({ labels, data, statuses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Limit Switch — door_state over time (from door_logs)
app.get("/api/analytics/limit", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "time");

    const docs = await db
      .collection("door_logs")
      .find(dateFilter, {
        projection: { _id: 0, time: 1, status: 1 },
      })
      .sort({ time: 1 })
      .limit(500)
      .toArray();

    const labels = docs.map((d) => {
      // Extract only time portion for cleaner display
      if (d.time && d.time.includes(" ")) {
        return d.time.split(" ")[1]; // Returns "HH:MM:SS"
      }
      return d.time;
    });

    const data = docs.map((d) => (d.status === "LOCKED" ? 1 : 0));
    const statuses = docs.map((d) => d.status);
    const fullTimestamps = docs.map((d) => d.time);

    console.log(
      `Door Logs: Found ${docs.length} records from ${dateFilter.time.$gte} to ${dateFilter.time.$lte}`,
    );
    res.json({
      labels, // Time only (HH:MM:SS)
      data,
      statuses,
      fullTimestamps, // Full timestamp for tooltips
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Vibration — from vibration_logs (separate collection)
app.get("/api/analytics/vibration", async (req, res) => {
  try {
    const db = await connectDB();
    const dateFilter = applyDateFilter(req, "timestamp");

    const docs = await db
      .collection("vibration_logs")
      .find(dateFilter, {
        projection: { _id: 0, timestamp: 1, vibration_intensity: 1 },
      })
      .sort({ timestamp: 1 })
      .limit(500)
      .toArray();

    const labels = docs.map((d) => {
      if (d.timestamp && d.timestamp.includes(" ")) {
        return d.timestamp.split(" ")[1];
      }
      return d.timestamp;
    });

    console.log(`Vibration: Found ${docs.length} records`);
    res.json({
      labels: labels,
      data: docs.map((d) => Number(d.vibration_intensity)),
      fullTimestamps: docs.map((d) => d.timestamp),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== REAL-TIME STATUS ENDPOINTS ====================

// Get latest status from all sensors
app.get("/api/analytics/latest", async (req, res) => {
  try {
    const db = await connectDB();

    // Get latest from unified sensor_logs
    const latestSensor = await db
      .collection("sensor_logs")
      .find()
      .sort({ time: -1 })
      .limit(3)
      .toArray();

    // Get latest door status
    const latestDoor = await db
      .collection("door_logs")
      .find()
      .sort({ time: -1 })
      .limit(1)
      .toArray();

    res.json({
      sensors: latestSensor,
      door: latestDoor[0] || null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== DAILY SUMMARY ENDPOINT ====================

// Get daily summary for a specific date (00:00 to 23:59)
app.get("/api/analytics/daily/:date", async (req, res) => {
  try {
    const { date } = req.params;
    const db = await connectDB();

    const startTime = `${date} 00:00:00`;
    const endTime = `${date} 23:59:59`;

    console.log(`Daily Summary: ${startTime} to ${endTime}`);

    // Get all sensor logs for the day
    const sensorLogs = await db
      .collection("sensor_logs")
      .find({
        time: { $gte: startTime, $lte: endTime },
      })
      .sort({ time: 1 })
      .toArray();

    // Get door logs for the day
    const doorLogs = await db
      .collection("door_logs")
      .find({
        time: { $gte: startTime, $lte: endTime },
      })
      .sort({ time: 1 })
      .toArray();

    // Calculate summary statistics
    const motionEvents = sensorLogs.filter(
      (l) => l.type === "PIR" && l.value === "MOTION",
    ).length;
    const vibrationEvents = sensorLogs.filter(
      (l) => l.type === "VIBRATION" && (l.frequency > 0 || l.value !== "IDLE"),
    ).length;
    const rfidEvents = sensorLogs.filter(
      (l) => l.type === "RFID" && l.value === "Detected",
    ).length;
    const unlockedEvents = doorLogs.filter(
      (l) => l.status === "NOT_LOCKED",
    ).length;

    res.json({
      date,
      summary: {
        totalSensorReadings: sensorLogs.length,
        motionDetections: motionEvents,
        vibrationEvents: vibrationEvents,
        rfidDetections: rfidEvents,
        unlockedDoorCount: unlockedEvents,
        doorStatusChanges: doorLogs.length,
      },
      rawData: {
        sensors: sensorLogs,
        door: doorLogs,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Analytics API running on port ${PORT}`));

process.on("SIGINT", async () => {
  await client.close();
  process.exit(0);
});
