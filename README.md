# Memory-Driven Invoice Processing Agent

## Overview

This project implements a **memory-driven AI agent** for invoice processing.  
The system improves over time by **remembering past human corrections, vendor-specific patterns, and resolution outcomes**, instead of treating every invoice as a new case.

> ⚠️ Note: This project focuses on **learned memory and decision logic**, not OCR or extraction accuracy.

---

## Problem Statement

Companies process hundreds of invoices daily.  
Many corrections repeat (vendor labels, VAT handling, quantity mismatches), but traditional systems fail to learn from them.

**Goal:**  
Build a persistent, explainable memory layer that:

- Stores reusable insights
- Applies them to future invoices
- Improves automation confidence
- Maintains full auditability

---

## System Architecture

Invoice Input
↓
Memory Recall Layer
↓
Memory Apply Layer
↓
Decision Engine
↓
Final Output + Audit Trail
↓
Learning & Memory Update

---

## Memory Types Implemented

### 1. Vendor Memory

Stores vendor-specific patterns:

- Label mappings (e.g., `"Leistungsdatum" → serviceDate`)
- VAT behavior
- Currency inference

**Persistence:** SQLite  
**Fields:** vendor, key, value, confidence, usage_count, last_used

---

### 2. Correction Memory

Learns from repeated human corrections:

- Pattern → action mapping
- Confidence evolves via confirmations/rejections

Example:
qty_mismatch → use_delivery_note_qty

---

### 3. Resolution Memory

Tracks whether suggested resolutions were:

- Approved
- Rejected

This prevents incorrect learnings from dominating future decisions.

---

## Decision Logic

The agent uses **confidence-based heuristics**:

| Confidence Score | Action                 |
| ---------------- | ---------------------- |
| ≥ 0.8            | Auto-apply             |
| 0.5 – 0.8        | Suggest + Human Review |
| < 0.5            | Escalate               |

No ML training is used — decisions are explainable and auditable.

---

## Learning Strategy

- Approved corrections **reinforce confidence**
- Rejected corrections **reduce confidence**
- Confidence evolves gradually
- Memory persists across runs

This ensures safe, incremental learning.

---

## Output Contract

For each invoice, the system outputs:

```json
{
  "normalizedInvoice": {},
  "proposedCorrections": [],
  "requiresHumanReview": true,
  "reasoning": "",
  "confidenceScore": 0.0,
  "memoryUpdates": [],
  "auditTrail": []
}


Demo Flow (Learning Over Time)

1. Invoice #1

    System flags issues
    Requires human review
    Learns from correction

Invoice #2 (Same Vendor)

    Vendor memory recalled
    Fewer flags
    Smarter suggestions
    Higher confidence

This demonstrates continuous improvement.

Tech Stack :
    Language: TypeScript (strict mode)
    Runtime: Node.js
    Database: SQLite (persistent memory)
    Design: Modular agent architecture

How to Run :
    npm install
    npx ts-node src/index.ts

Key Highlights :
    Persistent learned memory
    Confidence-based decisions
    Human-in-the-loop safety
    Full audit trail
    No black-box ML

Future Enhancements :
    Confidence decay over time
    Duplicate invoice detection
    Memory visualization UI
    Vendor similarity clustering

Author :
Sarthak Sharma
AI Agent Development Assignment – Flowbit
```
