import { getVendorMemory } from "../memory/vendorMemory";
import { getCorrectionMemory } from "../memory/correctionMemory";

export async function recallMemory(invoice: any) {
  const vendorMemories = await getVendorMemory(invoice.vendor);
  const correctionMemories = await getCorrectionMemory();

  return {
    vendorMemories,
    correctionMemories
  };
}
