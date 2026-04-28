// seed_sensors.js
// Usage: node seed_sensors.js
// Seeds all four CSV sensor datasets into MongoDB collections

import fs from "fs";
import path from "path";
import csv from "csv-parser";
import { connectDB, client } from "./mongodb.config.js";

const datasets = [
  {
    file: "rfid_rc522_dataset_302400_rows.csv",
    collection: "rfid_logs",
  },
  {
    file: "pir_sensor_dataset_302400_rows.csv",
    collection: "pir_logs",
  },
  {
    file: "micro_limit_switch_dataset_302400_rows.csv",
    collection: "limit_switch_logs",
  },
  {
    file: "sw420_vibration_dataset_302400_rows.csv",
    collection: "vibration_logs",
  },
];

async function seedCSVtoMongo(csvPath, collectionName) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", async () => {
        try {
          const db = await connectDB();
          await db.collection(collectionName).deleteMany({});
          await db.collection(collectionName).insertMany(results);
          console.log(`Seeded ${results.length} records to ${collectionName}`);
          resolve();
        } catch (err) {
          reject(err);
        }
      })
      .on("error", reject);
  });
}

(async () => {
  try {
    for (const { file, collection } of datasets) {
      const csvPath = path.resolve("./", file);
      await seedCSVtoMongo(csvPath, collection);
    }
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
})();
