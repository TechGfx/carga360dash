
import { createClient } from '../supabase';
import { Shipment, ShipmentFormData } from '../../types/shipment';
import { generateRemesaXML } from '../rndc/xml-templates';
import { mockShipments } from '../../data/mock-shipments';
import { Remesa } from '../../types/remesa';

export const getShipments = async () => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('envios')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Shipment[];
  } catch (error) {
    console.warn("Backend offline (Shipments). Using Mocks.");
    return mockShipments;
  }
};

export const createShipment = async (shipment: ShipmentFormData) => {
  const supabase = createClient();
  const guia = `GUIA-${Math.floor(1000 + Math.random() * 9000)}`; 
  const consecutivo_remesa = Math.floor(Date.now() / 1000).toString();
  const newShipment = { ...shipment, guia, consecutivo_remesa };
  
  try {
    const { data, error } = await supabase
      .from('envios')
      .insert([newShipment])
      .select()
      .single();

    if (error) throw error;
    return data as Shipment;
  } catch (error: any) {
    console.error("Error saving shipment to DB:", error);
    throw error;
  }
};

export const updateShipment = async (id: string, shipment: Partial<ShipmentFormData>) => {
  const supabase = createClient();
  
  // Mock check
  if (!id.includes('-') && id.length < 5) return { id, ...shipment } as Shipment;

  const { data, error } = await supabase
    .from('envios')
    .update(shipment)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Shipment;
};

export const deleteShipment = async (id: string) => {
  const supabase = createClient();
  
  // Mock check
  if (!id.includes('-') && id.length < 5) return true;

  const { error } = await supabase
    .from('envios')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};

export const transmitRemesaToRNDC = async (shipment: Shipment) => {
    const supabase = createClient();
    
    // Convert Shipment to Remesa for XML generation (filling defaults for missing fields)
    const remesaPayload: Remesa = {
        id: shipment.id,
        consecutivo: shipment.consecutivo_remesa || shipment.guia,
        // Default actors
        remitente_tipo_id: 'N', 
        remitente_id: '000000000',
        remitente_nombre: shipment.cliente_remitente,
        remitente_sede: '1',
        destinatario_tipo_id: 'N',
        destinatario_id: '000000000',
        destinatario_nombre: shipment.cliente_destinatario,
        destinatario_sede: '1',
        // Location
        ciudad_origen: shipment.ciudad_origen,
        ciudad_destino: shipment.ciudad_destino,
        direccion_entrega: shipment.direccion_entrega,
        // Cargo
        naturaleza_carga: (shipment.naturaleza_carga as any) || 'G',
        descripcion_producto: shipment.descripcion,
        codigo_producto: '000000', // Mock STCC
        cantidad: shipment.peso_kg,
        unidad_medida: '1',
        tipo_empaque: '10',
        valor_declarado: shipment.valor_declarado,
        // Logistics
        horas_pacto_carga: 0,
        minutos_pacto_carga: 0,
        horas_pacto_descargue: 0,
        minutos_pacto_descargue: 0,
        dueno_poliza: 'E',
        num_poliza: '000000',
        compania_seguro: 'NA',
        vencimiento_poliza: new Date().toISOString(),
        // Control
        estado: shipment.estado as any,
        rndc_estado: shipment.rndc_estado,
        rndc_numero_radicado: shipment.rndc_numero_radicado,
        rndc_fecha_autorizacion: shipment.rndc_fecha_autorizacion,
        created_at: shipment.created_at
    };
    
    // 1. XML Generation
    const xmlBody = generateRemesaXML(remesaPayload, { user: "USER", password: "PW", nit: "900" });
    
    // 2. Espera
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 3. Respuesta simulada
    const fakeRadicado = Math.floor(Math.random() * 50000000).toString();
    const now = new Date().toISOString();
    
    const updatedFields = {
        rndc_estado: 'autorizado' as const, // Explicit type to match union
        rndc_numero_radicado: fakeRadicado,
        rndc_fecha_autorizacion: now
    };

    // Mock check
    if (!shipment.id.includes('-') && shipment.id.length < 5) {
        return { ...shipment, ...updatedFields } as Shipment;
    }

    try {
        const { data, error } = await supabase
            .from('envios')
            .update(updatedFields)
            .eq('id', shipment.id)
            .select()
            .single();
            
        if(error) throw error;
        return data as Shipment;
    } catch (e) {
        throw e;
    }
};
