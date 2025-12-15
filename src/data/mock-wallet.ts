
import { PendingInvoice, PaymentRecord } from "../types/wallet";

export const mockPendingInvoices: PendingInvoice[] = [
  {
    id: "INV-001",
    invoice_number: "SETT-1020",
    client_id: "101",
    client_name: "Almacenes Éxito S.A.",
    issue_date: "2024-02-15",
    due_date: "2024-03-15",
    amount: 1500000,
    balance: 1500000,
    days_overdue: 5, // Vencida hace 5 días
    status: "vencido_1_30"
  },
  {
    id: "INV-002",
    invoice_number: "SETT-1021",
    client_id: "102",
    client_name: "Cencosud Colombia",
    issue_date: "2024-01-10",
    due_date: "2024-02-10",
    amount: 3200000,
    balance: 1000000, // Pago parcial
    days_overdue: 40,
    status: "vencido_31_60"
  },
  {
    id: "INV-003",
    invoice_number: "SETT-1025",
    client_id: "101",
    client_name: "Almacenes Éxito S.A.",
    issue_date: "2024-03-10",
    due_date: "2024-04-10",
    amount: 850000,
    balance: 850000,
    days_overdue: 0,
    status: "corriente"
  },
  {
    id: "INV-004",
    invoice_number: "SETT-1015",
    client_id: "103",
    client_name: "Industrias Haceb",
    issue_date: "2023-12-01",
    due_date: "2023-12-31",
    amount: 5000000,
    balance: 5000000,
    days_overdue: 80,
    status: "vencido_60_plus"
  }
];

export const mockPayments: PaymentRecord[] = [
  {
    id: "PAY-01",
    invoice_id: "INV-002",
    client_name: "Cencosud Colombia",
    amount: 2200000,
    date: "2024-03-18",
    method: "transferencia",
    reference: "TR-998877"
  }
];
