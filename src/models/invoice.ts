export interface Invoice {
  invoiceId: string;
  vendor: string;
  invoiceNumber: string;
  invoiceDate?: string;
  serviceDate?: string;
  currency?: string;
  rawText: string;
  items: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    taxIncluded?: boolean;
  }>;
}
