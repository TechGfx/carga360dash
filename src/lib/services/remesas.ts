
import { createClient } from '../supabase';
import { Remesa, RemesaFormData } from '../../types/remesa';
import { generateRemesaXML } from '../rndc/xml-templates';
import { mockRemesas } from '../../data/mock-remesas';

export const getRemesas = async () => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('remesas')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Remesa[];
  } catch (error) {
    console.warn("Backend offline (Remesas). Using Mocks.");
    return mockRemesas;
  }
};

export const createRemesa = async (remesa: RemesaFormData) => {
  const supabase = createClient();
  // Auto-generar consecutivo si no viene
  const consecutivo = remesa.consecutivo || Math.floor(1000 + Math.random() * 9000).toString();
  const newRemesa = { ...remesa, consecutivo };
  
  try {
    const { data, error } = await supabase
      .from('remesas')
      .insert([newRemesa])
      .select()
      .single();

    if (error) throw error;
    return data as Remesa;
  } catch (error: any) {
    console.error("Error saving remesa to DB:", error);
    throw error;
  }
};

export const updateRemesa = async (id: string, remesa: Partial<RemesaFormData>) => {
  const supabase = createClient();
  if (!id.includes('-') && id.length < 5) return { id, ...remesa } as Remesa;

  const { data, error } = await supabase
    .from('remesas')
    .update(remesa)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Remesa;
};

export const deleteRemesa = async (id: string) => {
  const supabase = createClient();
  if (!id.includes('-') && id.length < 5) return true;

  const { error } = await supabase.from('remesas').delete().eq('id', id);
  if (error) throw error;
  return true;
};

export const transmitRemesaToRNDC = async (remesa: Remesa) => {
    const supabase = createClient();
    
    // 1. XML Generation
    const xmlBody = generateRemesaXML(remesa, { user: "USER", password: "PW", nit: "900" });
    console.log("RNDC XML Generated:", xmlBody);
    
    // 2. Simulate Latency
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 3. Mock Response
    const fakeRadicado = Math.floor(Math.random() * 50000000).toString();
    const now = new Date().toISOString();
    
    const updatedFields = {
        rndc_estado: 'autorizado' as const,
        rndc_numero_radicado: fakeRadicado,
        rndc_fecha_autorizacion: now
    };

    if (!remesa.id.includes('-') && remesa.id.length < 5) {
        return { ...remesa, ...updatedFields } as Remesa;
    }

    try {
        const { data, error } = await supabase
            .from('remesas')
            .update(updatedFields)
            .eq('id', remesa.id)
            .select()
            .single();
            
        if(error) throw error;
        return data as Remesa;
    } catch (e) {
        throw e;
    }
};
