
import { Vehicle } from "../../types/vehicle";
import { Remesa } from "../../types/remesa";
import { Manifest } from "../../types/manifest";

// Helper para limpiar strings para XML
const clean = (str: string | undefined | number | null) => str ? String(str).trim() : '';

// Helper para fecha formato RNDC (DD/MM/YYYY)
const formatDateRNDC = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

// --- PROCESO 12: VEHICULO ---
export const generateVehicleXML = (vehicle: Vehicle, userConfig: any) => {
  const COD_CONFIG = "55"; 
  const COD_MARCA = "1"; 
  const COD_LINEA = "373"; 
  const COD_COMBUSTIBLE = vehicle.combustible === 'gas' ? '2' : vehicle.combustible === 'diesel' ? '1' : '0';
  const COD_CARROCERIA = "0"; 
  
  return `<?xml version='1.0' encoding='ISO-8859-1' ?>
<root>
  <acceso>
    <username>${userConfig.user}</username>
    <password>${userConfig.password}</password>
  </acceso>
  <solicitud>
    <tipo>1</tipo>
    <procesoid>12</procesoid>
  </solicitud>
  <variables>
    <NUMNITEMPRESATRANSPORTE>${userConfig.nit}</NUMNITEMPRESATRANSPORTE>
    <NUMPLACA>${clean(vehicle.placa)}</NUMPLACA>
    <CODCONFIGURACIONUNIDADCARGA>${COD_CONFIG}</CODCONFIGURACIONUNIDADCARGA>
    <CODMARCAVEHICULOCARGA>${COD_MARCA}</CODMARCAVEHICULOCARGA>
    <CODLINEAVEHICULOCARGA>${COD_LINEA}</CODLINEAVEHICULOCARGA>
    <ANOFABRICACIONVEHICULOCARGA>${clean(vehicle.modelo)}</ANOFABRICACIONVEHICULOCARGA>
    <CODTIPOCOMBUSTIBLE>${COD_COMBUSTIBLE}</CODTIPOCOMBUSTIBLE>
    <PESOVEHICULOVACIO>${clean(vehicle.capacidad_kg)}</PESOVEHICULOVACIO>
    <CODTIPOCARROCERIA>${COD_CARROCERIA}</CODTIPOCARROCERIA>
    <CODTIPOIDPROPIETARIO>N</CODTIPOIDPROPIETARIO>
    <NUMIDPROPIETARIO>900123456</NUMIDPROPIETARIO>
    <CODTIPOIDTENEDOR>N</CODTIPOIDTENEDOR>
    <NUMIDTENEDOR>900123456</NUMIDTENEDOR>
    <NUMSEGUROSOAT>SOAT-${Math.floor(Math.random() * 100000)}</NUMSEGUROSOAT>
    <FECHAVENCIMIENTOSOAT>${formatDateRNDC(vehicle.vencimiento_soat)}</FECHAVENCIMIENTOSOAT>
    <NUMNITASEGURADORASOAT>860002503</NUMNITASEGURADORASOAT>
  </variables>
</root>`;
};

// --- PROCESO 3: REMESA TERRESTRE DE CARGA ---
// ACTUALIZADO CON CAMPOS ESTRICTOS RNDC
export const generateRemesaXML = (remesa: Remesa, userConfig: any) => {
    
    return `<?xml version='1.0' encoding='ISO-8859-1' ?>
<root>
<acceso>
 <username>${userConfig.user}</username>
 <password>${userConfig.password}</password>
</acceso>
<solicitud>
 <tipo>1</tipo>
 <procesoid>3</procesoid>
</solicitud>
<variables>
 <NUMNITEMPRESATRANSPORTE>${userConfig.nit}</NUMNITEMPRESATRANSPORTE>
 <CONSECUTIVOREMESA>${clean(remesa.consecutivo)}</CONSECUTIVOREMESA>
 <CODOPERACIONTRANSPORTE>1</CODOPERACIONTRANSPORTE>
 <CODNATURALEZACARGA>${clean(remesa.naturaleza_carga)}</CODNATURALEZACARGA>
 <CANTIDADCARGADA>${clean(remesa.cantidad)}</CANTIDADCARGADA>
 <UNIDADMEDIDACAPACIDAD>${clean(remesa.unidad_medida)}</UNIDADMEDIDACAPACIDAD>
 <CODTIPOEMPAQUE>${clean(remesa.tipo_empaque)}</CODTIPOEMPAQUE>
 <PESOCONTENEDORVACIO>0</PESOCONTENEDORVACIO>
 <MERCANCIAREMESA>${clean(remesa.codigo_producto)}</MERCANCIAREMESA>
 <DESCRIPCIONCORTAPRODUCTO>${clean(remesa.descripcion_producto)}</DESCRIPCIONCORTAPRODUCTO>
 <CODTIPOIDREMITENTE>${clean(remesa.remitente_tipo_id)}</CODTIPOIDREMITENTE>
 <NUMIDREMITENTE>${clean(remesa.remitente_id)}</NUMIDREMITENTE>
 <CODSEDEREMITENTE>${clean(remesa.remitente_sede)}</CODSEDEREMITENTE>
 <CODTIPOIDDESTINATARIO>${clean(remesa.destinatario_tipo_id)}</CODTIPOIDDESTINATARIO>
 <NUMIDDESTINATARIO>${clean(remesa.destinatario_id)}</NUMIDDESTINATARIO>
 <CODSEDEDESTINATARIO>${clean(remesa.destinatario_sede)}</CODSEDEDESTINATARIO>
 <DUENOPOLIZA>${clean(remesa.dueno_poliza)}</DUENOPOLIZA>
 <NUMPOLIZATRANSPORTE>${clean(remesa.num_poliza)}</NUMPOLIZATRANSPORTE>
 <FECHAVENCIMIENTOPOLIZACARGA>${formatDateRNDC(remesa.vencimiento_poliza)}</FECHAVENCIMIENTOPOLIZACARGA>
 <COMPANIASEGURO>${clean(remesa.compania_seguro)}</COMPANIASEGURO>
 <HORASPACTOCARGA>${clean(remesa.horas_pacto_carga)}</HORASPACTOCARGA>
 <MINUTOSPACTOCARGA>${clean(remesa.minutos_pacto_carga)}</MINUTOSPACTOCARGA>
 <HORASPACTODESCARGUE>${clean(remesa.horas_pacto_descargue)}</HORASPACTODESCARGUE>
 <MINUTOSPACTODESCARGUE>${clean(remesa.minutos_pacto_descargue)}</MINUTOSPACTODESCARGUE>
</variables>
</root>`;
};

// --- PROCESO 4: EXPEDICION DE MANIFIESTO (COMPLETO) ---
export const generateManifestXML = (manifest: Manifest, vehicle: Vehicle, driver: any, remesas: Remesa[], userConfig: any) => {
    
    // Mapeo DIVIPOLA simulado
    const getDivipola = (city: string) => {
        if(city?.includes("Medellín")) return "05001000";
        if(city?.includes("Bogotá")) return "11001000";
        if(city?.includes("Cali")) return "76001000";
        return "05001000"; // Default fallback
    };

    // Bloque de Remesas iterativo
    const remesasXML = remesas.map(r => `
    <REMESA>
        <CONSECUTIVOREMESA>${clean(r.consecutivo)}</CONSECUTIVOREMESA>
    </REMESA>`).join('');

    const opTransporteCode = manifest.tipo_operacion === 'general' ? 'G' : 'I';

    return `<?xml version='1.0' encoding='ISO-8859-1' ?>
<root>
    <acceso>
        <username>${userConfig.user}</username>
        <password>${userConfig.password}</password>
    </acceso>
    <solicitud>
        <tipo>1</tipo>
        <procesoid>4</procesoid>
    </solicitud>
    <variables>
        <NUMNITEMPRESATRANSPORTE>${userConfig.nit}</NUMNITEMPRESATRANSPORTE>
        <NUMMANIFIESTOCARGA>${clean(manifest.numero_manifiesto)}</NUMMANIFIESTOCARGA>
        <CODOPERACIONTRANSPORTE>${opTransporteCode}</CODOPERACIONTRANSPORTE>
        <FECHAEXPEDICIONMANIFIESTO>${formatDateRNDC(manifest.fecha_emision)}</FECHAEXPEDICIONMANIFIESTO>
        <CODMUNICIPIOORIGENMANIFIESTO>${getDivipola(manifest.ruta_nombre?.split('-')[0] || '')}</CODMUNICIPIOORIGENMANIFIESTO>
        <CODMUNICIPIODESTINOMANIFIESTO>${getDivipola(manifest.ruta_nombre?.split('-')[1] || '')}</CODMUNICIPIODESTINOMANIFIESTO>
        <CODIDTITULARMANIFIESTO>C</CODIDTITULARMANIFIESTO>
        <NUMIDTITULARMANIFIESTO>${clean(manifest.titular_cedula)}</NUMIDTITULARMANIFIESTO>
        <NUMPLACA>${clean(vehicle.placa)}</NUMPLACA>
        <NUMPLACAREMOLQUE>${clean(vehicle.placa_remolque)}</NUMPLACAREMOLQUE>
        <CODIDCONDUCTOR>C</CODIDCONDUCTOR>
        <NUMIDCONDUCTOR>${clean(driver.cedula)}</NUMIDCONDUCTOR>
        ${manifest.conductor_dos_id ? `
        <CODIDCONDUCTOR2>C</CODIDCONDUCTOR2>
        <NUMIDCONDUCTOR2>${manifest.conductor_dos_id}</NUMIDCONDUCTOR2>
        ` : ''}
        <VALORFLETEPACTADOVIAJE>${clean(manifest.valor_flete)}</VALORFLETEPACTADOVIAJE>
        <RETENCIONICAMANIFIESTOCARGA>${clean(manifest.retencion_ica)}</RETENCIONICAMANIFIESTOCARGA>
        <VALORANTICIPOMANIFIESTO>${clean(manifest.valor_anticipo)}</VALORANTICIPOMANIFIESTO>
        <CODMUNICIPIOPAGOSALDO>${getDivipola(manifest.lugar_pago_saldo)}</CODMUNICIPIOPAGOSALDO>
        <FECHAPAGOSALDOMANIFIESTO>${formatDateRNDC(manifest.fecha_pago_saldo)}</FECHAPAGOSALDOMANIFIESTO>
        <CODRESPONSABLEPAGOCARGUE>${clean(manifest.responsable_cargue)}</CODRESPONSABLEPAGOCARGUE>
        <CODRESPONSABLEPAGODESCARGUE>${clean(manifest.responsable_descargue)}</CODRESPONSABLEPAGODESCARGUE>
        <ACEPTACIONELECTRONICA>SI</ACEPTACIONELECTRONICA>
        <OBSERVACIONES>${clean(manifest.observaciones)}</OBSERVACIONES>
        <REMESASMAN procesoid="43">
            ${remesasXML}
        </REMESASMAN>
    </variables>
</root>`;
};
