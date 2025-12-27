import { initDB } from "./db/sqlite";
import { recallMemory } from "./engine/memoryRecall";
import { applyMemory } from "./engine/memoryApply";
import { decide } from "./engine/decisionEngine";
import { aggregateConfidence } from "./utils/confidence";
import { audit } from "./utils/audit";
import { learn } from "./engine/learner";

const invoice = {
  vendor: "Supplier GmbH",
  rawText: "Leistungsdatum: 12.05.2024",
  items: []
};

async function run() {
  initDB();

  const auditTrail: any[] = [];
  auditTrail.push(audit("recall", "Recalling memories for invoice"));

  const memories = await recallMemory(invoice);
  const proposedCorrections = applyMemory(invoice, memories, auditTrail);

  const confidenceScore = aggregateConfidence([
    ...memories.vendorMemories,
    ...memories.correctionMemories
  ]);

  const decision = decide(proposedCorrections, confidenceScore);

  // Simulated human approval
  learn("qty_mismatch", true);

  const output = {
    normalizedInvoice: invoice,
    proposedCorrections,
    requiresHumanReview: decision.requiresHumanReview,
    reasoning: `Decision based on confidence score ${confidenceScore}`,
    confidenceScore,
    memoryUpdates: ["qty_mismatch reinforced"],
    auditTrail
  };

  console.log(JSON.stringify(output, null, 2));
}

run();
