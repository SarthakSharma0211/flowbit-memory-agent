import { storeCorrectionMemory } from "../memory/correctionMemory";
import { storeResolution } from "../memory/resolutionMemory";

export function learn(pattern: string, approved: boolean) {
  storeCorrectionMemory(
    pattern,
    "use_delivery_note_qty",
    approved
  );

  storeResolution(pattern, approved);
}
