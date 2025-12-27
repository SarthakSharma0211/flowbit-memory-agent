export interface AuditStep {
  step: "recall" | "apply";
  timestamp: string;
  details: string;
}

export function audit(step: AuditStep["step"], details: string): AuditStep {
  return {
    step,
    timestamp: new Date().toISOString(),
    details
  };
}
