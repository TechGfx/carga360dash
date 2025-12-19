
export type PaymentMethod = 'transferencia' | 'cheque' | 'efectivo' | 'consignacion';

export interface ClientBalance {
  client_id: string;
  client_name: string;
  client_nit: string;
  total_debt: number;
  overdue_debt: number; // Vencido
  invoices_count: number;
  last_payment_date?: string;
  risk_level: 'low' | 'medium' | 'high';
}

export interface PendingInvoice {
  id: string;
  invoice_number: string;
  client_id: string;
  client_name: string;
  issue_date: string;
  due_date: string;
  amount: number;
  balance: number; // Saldo pendiente
  days_overdue: number;
  status: 'corriente' | 'vencido_1_30' | 'vencido_31_60' | 'vencido_60_plus';
}

export interface PaymentRecord {
  id: string;
  invoice_id: string;
  client_name: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  reference: string;
}
