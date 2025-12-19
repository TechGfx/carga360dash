
import { createClient } from '../supabase';
import { ClientBalance, PendingInvoice, PaymentRecord } from '../../types/wallet';
import { mockPendingInvoices, mockPayments } from '../../data/mock-wallet';

export const getWalletOverview = async () => {
  // En un escenario real, esto hace un JOIN complejo entre facturas y pagos.
  // Aquí procesamos los mocks para generar el resumen por cliente.
  
  await new Promise(r => setTimeout(r, 600)); // Network delay

  const invoices = mockPendingInvoices;
  const clientMap = new Map<string, ClientBalance>();

  invoices.forEach(inv => {
    if (!clientMap.has(inv.client_id)) {
      clientMap.set(inv.client_id, {
        client_id: inv.client_id,
        client_name: inv.client_name,
        client_nit: "900.000.000", // Mock
        total_debt: 0,
        overdue_debt: 0,
        invoices_count: 0,
        risk_level: 'low'
      });
    }

    const client = clientMap.get(inv.client_id)!;
    client.total_debt += inv.balance;
    client.invoices_count += 1;
    
    if (inv.days_overdue > 0) {
        client.overdue_debt += inv.balance;
    }
    
    // Simple Risk Logic
    if (inv.days_overdue > 60) client.risk_level = 'high';
    else if (inv.days_overdue > 30 && client.risk_level !== 'high') client.risk_level = 'medium';
  });

  return {
      balances: Array.from(clientMap.values()),
      invoices: invoices,
      payments: mockPayments
  };
};

export const registerPayment = async (data: any) => {
    await new Promise(r => setTimeout(r, 1000));
    return true;
};
