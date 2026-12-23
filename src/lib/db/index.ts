/**
 * JSON file-based database for development.
 * In production, swap this out for PostgreSQL / MongoDB / Supabase.
 * Data is stored at: data/db.json (gitignored)
 */
import fs from "fs";
import path from "path";
import type { DB } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function ensureDB(): DB {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const empty: DB = { purchases: [], kyc: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(empty, null, 2), "utf-8");
    return empty;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8")) as DB;
  } catch {
    const empty: DB = { purchases: [], kyc: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(empty, null, 2), "utf-8");
    return empty;
  }
}

function saveDB(db: DB): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

export function getDB(): DB {
  return ensureDB();
}

export function writeDB(updater: (db: DB) => DB): void {
  const db = ensureDB();
  const updated = updater(db);
  saveDB(updated);
}
