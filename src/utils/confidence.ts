export function aggregateConfidence(memories: any[]): number {
  if (memories.length === 0) return 0;

  const total = memories.reduce(
    (sum, m) => sum + (m.confidence || 0),
    0
  );

  return Number((total / memories.length).toFixed(2));
}
