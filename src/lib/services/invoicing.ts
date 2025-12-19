
import { Invoice, InvoiceFormData } from '../../types/invoice';
import { generateUBL21, calculateCUFE } from '../dian/ubl-generator';

const MOCK_INVOICES: Invoice[] = [
    {
        id: '1',
        consecutive: 'SETT-1020',
        prefix: 'SETT',
        number: 1020,
        company_name: 'TRANSPORTES CARGA360 S.A.S.',
        company_nit: '900.123.456-7',
        client_id: '101',
        client_name: 'Almacenes Éxito S.A.',
        client_nit: '890.900.608-9',
        client_email: 'recepcion.facturas@grupo-exito.com',
        client_address: 'Cra 48 # 32B Sur - 139',
        subtotal: 1500000,
        tax_iva: 0,
        retention: 15000, // 1%
        total: 1485000,
        cufe: '09af87...1234567890abcdef',
        qr_data: 'https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=09af...',
        status: 'validada',
        payment_method: '2', // Crédito
        payment_due_date: '2024-04-20',
        created_at: '2024-03-20T14:30:00',
        items: [
            { id: 'i1', description: 'Servicio de transporte Ruta MED-BOG', quantity: 1, unit_price: 1500000, total_price: 1500000, manifest_ref: 'MAN-2024-001' }
        ]
    }
];

export const getInvoices = async () => {
    // Simulate API Fetch
    await new Promise(r => setTimeout(r, 500));
    return MOCK_INVOICES;
};

export const createInvoice = async (data: InvoiceFormData): Promise<Invoice> => {
    // Simulate DB Creation
    await new Promise(r => setTimeout(r, 800));
    
    const newInvoice: Invoice = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        created_at: new Date().toISOString(),
        cufe: '', // Initially empty
        qr_data: '',
        status: 'borrador' // Starts as draft
    };
    
    // In a real app, we would save to Supabase here
    return newInvoice;
};

export const emitInvoiceToDian = async (invoice: Invoice): Promise<Invoice> => {
    // 1. GENERATE XML (UBL 2.1)
    const xmlContent = generateUBL21(invoice);
    console.log(">> GENERATING UBL 2.1 XML...");
    // console.log(xmlContent); // Debug

    // 2. SIGN XML (Simulated)
    await new Promise(r => setTimeout(r, 1000)); // Signing latency
    
    // 3. CALCULATE CUFE
    const cufe = calculateCUFE(invoice.consecutive, invoice.total, invoice.company_nit);
    
    // 4. TRANSMIT TO DIAN SOAP SERVICE (Simulated)
    await new Promise(r => setTimeout(r, 1500)); // Network latency
    
    // 5. PROCESS RESPONSE
    // We simulate a successful "AttachedDocument" response
    const updatedInvoice: Invoice = {
        ...invoice,
        cufe: cufe,
        qr_data: `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${cufe}`,
        xml_url: `https://api.carga360.com/invoices/${invoice.consecutive}.xml`,
        status: 'validada',
        dian_response_code: '0',
        dian_response_msg: 'PROCESADO CORRECTAMENTE'
    };
    
    return updatedInvoice;
};

export const sendInvoiceEmail = async (invoice: Invoice) => {
    await new Promise(r => setTimeout(r, 1000));
    return true;
};
