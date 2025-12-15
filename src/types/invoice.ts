
export type InvoiceStatus = 'borrador' | 'firmada' | 'enviada_dian' | 'validada' | 'rechazada' | 'notificada_cliente';
export type PaymentMethod = '1' | '2'; // 1=Contado, 2=Crédito

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  manifest_ref?: string; // Reference to a manifest ID
}

export interface Invoice {
  id: string;
  consecutive: string; // SETT-1001
  prefix: string; // SETT
  number: number; // 1001
  
  // Emitter (Us)
  company_name: string;
  company_nit: string;
  
  // Receiver (Client)
  client_id: string;
  client_name: string;
  client_nit: string;
  client_email: string;
  client_address: string;
  
  // Financials
  subtotal: number;
  tax_iva: number; // Usually 0 for transport, but system should support it
  retention: number; // ReteFuente
  total: number;
  
  // Technical DIAN Data
  cufe: string; // Unique Invoice Code (SHA-384)
  qr_data: string;
  xml_url?: string;
  pdf_url?: string;
  dian_response_code?: string;
  dian_response_msg?: string;
  
  // Control
  status: InvoiceStatus;
  payment_method: PaymentMethod;
  payment_due_date: string;
  created_at: string;
  
  items: InvoiceItem[];
}

export type InvoiceFormData = Omit<Invoice, 'id' | 'created_at' | 'cufe' | 'qr_data' | 'xml_url' | 'dian_response_code' | 'dian_response_msg'>;
