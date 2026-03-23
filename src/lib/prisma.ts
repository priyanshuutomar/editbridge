import { PrismaClient } from "@prisma/client";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;

console.log("---- RUNTIME ENV DB CHECK ----");
console.log("DATABASE_URL is:", connectionString ? "DEFINED" : "UNDEFINED");
if (connectionString) {
  console.log("Value starts with:", connectionString.substring(0, 15) + "...");
}

if (!connectionString) {
  throw new Error("DATABASE_URL is undefined at runtime! Next.js did not load .env properly.");
}

// Instantiate adapter with PoolConfig directly, as expected by this version of PrismaNeon
const adapter = new PrismaNeon({ connectionString });
export const prisma = new PrismaClient({ adapter });
