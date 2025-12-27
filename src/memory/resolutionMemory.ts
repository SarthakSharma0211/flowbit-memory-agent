import { db } from "../db/sqlite";

export function storeResolution(
  pattern: string,
  approved: boolean
) {
  const approve = approved ? 1 : 0;
  const reject = approved ? 0 : 1;

  db.run(
    `
    INSERT INTO resolution_memory (pattern, approved_count, rejected_count, confidence)
    VALUES (?, ?, ?, 0.5)
    `,
    [pattern, approve, reject]
  );
}

export function getResolutionMemory(): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM resolution_memory`, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}
