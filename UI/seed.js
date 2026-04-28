// seed.js
// Run this script with: node seed.js
// Make sure to update <db_password> in mongodb.config.js before running.

import { connectDB, client } from "./mongodb.config.js";

try {
  const db = await connectDB();

  // Event log entries
  const eventLogs = [
    {
      time: "11:57:31",
      message: "RFID tag in range — keys present",
      color: "green",
    },
    {
      time: "11:56:12",
      message: "PIR: User left detection zone",
      color: "red",
    },
    {
      time: "00:00:00",
      message: "Door closed — reed switch nominal",
      color: "green",
    },
    {
      time: "BOOT",
      message: "System started. All sensors online.",
      color: "blue",
    },
  ];

  // Sensor status (latest snapshot)
  const sensorStatus = {
    doorOpen: false,
    keysPresent: true,
    vibration: false,
    userPresent: true,
    updatedAt: new Date(),
  };

  await db.collection("eventLogs").deleteMany({});
  await db.collection("sensorStatus").deleteMany({});

  await db.collection("eventLogs").insertMany(eventLogs);
  await db.collection("sensorStatus").insertOne(sensorStatus);

  console.log("Sample data seeded successfully!");
} catch (err) {
  console.error(err);
} finally {
  await client.close();
}
