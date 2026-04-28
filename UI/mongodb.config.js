// mongodb.config.js
// MongoDB configuration and connection helper

import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

export async function connectDB() {
  if (!client.topology?.isConnected?.()) {
    await client.connect();
  }
  return client.db("smartdoor76"); // Change DB name if needed
}

export { client };
