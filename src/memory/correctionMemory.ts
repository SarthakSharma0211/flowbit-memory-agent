import { db } from "../db/sqlite";

export function storeCorrectionMemory(
  pattern: string,
  action: string,
  confirmed: boolean
) {
  const deltaConfirm = confirmed ? 1 : 0;
  const deltaReject = confirmed ? 0 : 1;

  db.run(
    `
    INSERT INTO correction_memory (pattern, action, confidence, times_confirmed, times_rejected)
    VALUES (?, ?, 0.5, ?, ?)
    `,
    [pattern, action, deltaConfirm, deltaReject]
  );
}

export function getCorrectionMemory(): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM correction_memory`, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}
