import { db } from "../db/sqlite";

export function storeVendorMemory(
  vendor: string,
  key: string,
  value: string,
  confidence: number
) {
  db.run(
    `
    INSERT INTO vendor_memory (vendor, key, value, confidence, usage_count, last_used)
    VALUES (?, ?, ?, ?, 1, datetime('now'))
    `,
    [vendor, key, value, confidence]
  );
}

export function getVendorMemory(vendor: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT * FROM vendor_memory WHERE vendor = ?`,
      [vendor],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}
