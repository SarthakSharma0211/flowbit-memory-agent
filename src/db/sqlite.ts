import sqlite3 from "sqlite3";
import path from "path";

const dbPath = path.join(__dirname, "../../memory.db");

export const db = new sqlite3.Database(dbPath);

export function initDB() {
  db.serialize(() => {
    // Vendor Memory
    db.run(`
      CREATE TABLE IF NOT EXISTS vendor_memory (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        vendor TEXT,
        key TEXT,
        value TEXT,
        confidence REAL,
        usage_count INTEGER,
        last_used TEXT
      )
    `);

    // Correction Memory
    db.run(`
      CREATE TABLE IF NOT EXISTS correction_memory (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pattern TEXT,
        action TEXT,
        confidence REAL,
        times_confirmed INTEGER,
        times_rejected INTEGER
      )
    `);

    // Resolution Memory
    db.run(`
      CREATE TABLE IF NOT EXISTS resolution_memory (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pattern TEXT,
        approved_count INTEGER,
        rejected_count INTEGER,
        confidence REAL
      )
    `);
  });
}
