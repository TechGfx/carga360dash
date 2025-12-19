
import { Invoice } from "../../types/invoice";

// Simulation of the UBL 2.1 XML structure required by DIAN
// This helps visualize what is actually being sent to the SOAP service.
export const generateUBL21 = (invoice: Invoice): string => {
  const date = invoice.created_at.split('T')[0];
  const time = invoice.created_at.split('T')[1]?.split('.')[0] || "12:00:00";

  return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
         xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
         xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2">
    <ext:UBLExtensions>
        <ext:UBLExtension>
            <ext:ExtensionContent>
                <!-- Espacio para la Firma Digital X.509 (Simulada) -->
                <ds:Signature>
                    <ds:SignedInfo>
                        <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
                        <ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/>
                        <ds:Reference URI="">
                            <ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/>
                            <ds:DigestValue>k3j4k3j4k3j4...</ds:DigestValue>
                        </ds:Reference>
                    </ds:SignedInfo>
                    <ds:SignatureValue>Base64SignatureBlob...</ds:SignatureValue>
                </ds:Signature>
            </ext:ExtensionContent>
        </ext:UBLExtension>
    </ext:UBLExtensions>
    
    <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
    <cbc:CustomizationID>10</cbc:CustomizationID>
    <cbc:ProfileID>DIAN 2.1: Factura Electrónica de Venta</cbc:ProfileID>
    <cbc:ID>${invoice.consecutive}</cbc:ID>
    <cbc:UUID schemeID="1" schemeName="CUFE-SHA384">${invoice.cufe}</cbc:UUID>
    <cbc:IssueDate>${date}</cbc:IssueDate>
    <cbc:IssueTime>${time}</cbc:IssueTime>
    <cbc:InvoiceTypeCode>01</cbc:InvoiceTypeCode>
    <cbc:Note>Servicio de Transporte de Carga</cbc:Note>
    <cbc:DocumentCurrencyCode>COP</cbc:DocumentCurrencyCode>
    
    <!-- Emisor (Nosotros) -->
    <cac:AccountingSupplierParty>
        <cbc:AdditionalAccountID>1</cbc:AdditionalAccountID>
        <cac:Party>
            <cac:PartyTaxScheme>
                <cbc:RegistrationName>${invoice.company_name}</cbc:RegistrationName>
                <cbc:CompanyID schemeID="6" schemeName="31">${invoice.company_nit}</cbc:CompanyID>
                <cac:TaxScheme>
                    <cbc:ID>01</cbc:ID>
                    <cbc:Name>IVA</cbc:Name>
                </cac:TaxScheme>
            </cac:PartyTaxScheme>
        </cac:Party>
    </cac:AccountingSupplierParty>
    
    <!-- Receptor (Cliente) -->
    <cac:AccountingCustomerParty>
        <cbc:AdditionalAccountID>1</cbc:AdditionalAccountID>
        <cac:Party>
            <cac:PartyTaxScheme>
                <cbc:RegistrationName>${invoice.client_name}</cbc:RegistrationName>
                <cbc:CompanyID schemeID="6" schemeName="31">${invoice.client_nit}</cbc:CompanyID>
                <cac:TaxScheme>
                    <cbc:ID>01</cbc:ID>
                    <cbc:Name>IVA</cbc:Name>
                </cac:TaxScheme>
            </cac:PartyTaxScheme>
        </cac:Party>
    </cac:AccountingCustomerParty>
    
    <!-- Totales -->
    <cac:LegalMonetaryTotal>
        <cbc:LineExtensionAmount currencyID="COP">${invoice.subtotal}</cbc:LineExtensionAmount>
        <cbc:TaxExclusiveAmount currencyID="COP">${invoice.tax_iva}</cbc:TaxExclusiveAmount>
        <cbc:TaxInclusiveAmount currencyID="COP">${invoice.total}</cbc:TaxInclusiveAmount>
        <cbc:PayableAmount currencyID="COP">${invoice.total}</cbc:PayableAmount>
    </cac:LegalMonetaryTotal>
    
    <!-- Lineas de Detalle -->
    ${invoice.items.map((item, idx) => `
    <cac:InvoiceLine>
        <cbc:ID>${idx + 1}</cbc:ID>
        <cbc:InvoicedQuantity unitCode="94">${item.quantity}</cbc:InvoicedQuantity>
        <cbc:LineExtensionAmount currencyID="COP">${item.total_price}</cbc:LineExtensionAmount>
        <cac:Item>
            <cbc:Description>${item.description}</cbc:Description>
            <cac:StandardItemIdentification>
                <cbc:ID schemeID="999">SE-001</cbc:ID>
            </cac:StandardItemIdentification>
        </cac:Item>
        <cac:Price>
            <cbc:PriceAmount currencyID="COP">${item.unit_price}</cbc:PriceAmount>
        </cac:Price>
    </cac:InvoiceLine>`).join('')}
</Invoice>`;
};

// Simulate CUFE Calculation (NumFactura + FecFactura + ValFac + CodImp1 + ValImp1 + ... + NIT + SHA384)
export const calculateCUFE = (invoiceNumber: string, total: number, nit: string): string => {
    // In a real app, this is a SHA-384 hash of specific fields concatenated.
    // We return a mock hash string.
    const mockHash = "09af87" + Math.random().toString(16).substr(2) + "b8c9d0" + Date.now().toString(16) + "f1a2b3" + invoiceNumber;
    return mockHash.padEnd(96, '0').substring(0, 96); // CUFE is usually long
};
