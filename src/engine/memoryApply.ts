import { audit } from "../utils/audit";

export function applyMemory(
  invoice: any,
  memories: any,
  auditTrail: any[]
) {
  const proposedCorrections: string[] = [];

  // Vendor memory example: service date label
  memories.vendorMemories.forEach((mem: any) => {
    if (
      mem.key === "serviceDateLabel" &&
      invoice.rawText.includes(mem.value)
    ) {
      proposedCorrections.push(
        `Detected service date using vendor label '${mem.value}'`
      );

      auditTrail.push(
        audit(
          "apply",
          `Applied vendor memory for service date using label '${mem.value}'`
        )
      );
    }
  });

  // Correction memory example: qty mismatch
  memories.correctionMemories.forEach((mem: any) => {
    if (mem.pattern === "qty_mismatch" && mem.confidence >= 0.5) {
      proposedCorrections.push(
        `Suggested correction: ${mem.action} (confidence ${mem.confidence})`
      );

      auditTrail.push(
        audit(
          "apply",
          `Applied correction memory '${mem.pattern}' with confidence ${mem.confidence}`
        )
      );
    }
  });

  return proposedCorrections;
}
