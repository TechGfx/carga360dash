import React from "react";
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Image,
  DocumentProps,
} from "@react-pdf/renderer";

// Define a type for the data prop, based on Orden de Carga schema + joined data
// In a real app, this would be imported from a types file.
type OrdenCargaData = {
    id: string;
    numero_orden: string;
    created_at?: string;
    estado: string;
    origen?: { ciudad: string; direccion: string };
    destino?: { ciudad: string; direccion: string };
    remitente?: { nombre: string };
    destinatario?: { nombre: string };
    conductor?: { nombre: string, cedula: string };
    vehiculo?: { placa: string, marca: string, modelo: string, tipo: string };
    tipo_operacion: string;
    descripcion_detallada: string;
    peso_kg?: number;
    unidades?: number;
    valor_flete: number;
    valor_anticipo?: number;
    observaciones_comerciales?: string;
};

interface Props {
  data: OrdenCargaData;
}

const styles = StyleSheet.create({
  page: { fontSize: 9.5, paddingTop: 24, paddingBottom: 18, paddingHorizontal: 20, backgroundColor: "#FFFFFF" },
  frame: { borderWidth: 1.2, borderColor: "#000", flexGrow: 1 },
  header: { flexDirection: "row", borderBottomWidth: 1.5, borderColor: "#000", minHeight: 90 },
  logoBox: { width: "22%", borderRightWidth: 1, borderColor: "#000", justifyContent: "center", alignItems: "center" },
  logo: { width: 115, height: 35 },
  headerCenter: { width: "56%", borderRightWidth: 1, borderColor: "#000", padding: 6, justifyContent: "center", alignItems: "center", textAlign: "center" },
  headerTitle: { fontSize: 14, fontWeight: "bold", textTransform: "uppercase" },
  headerSub: { fontSize: 9, marginTop: 4 },
  headerCompany: { fontSize: 9.5, fontWeight: "bold", marginTop: 4 },
  headerRight: { width: "22%", padding: 6, justifyContent: "space-between" },
  headerRow: { flexDirection: "row", justifyContent: "space-between" },
  label: { fontSize: 8, color: "#444", textTransform: "uppercase" },
  valueBold: { fontWeight: "bold" },
  sectionTitle: { backgroundColor: "#EDEDED", borderBottomWidth: 1, borderColor: "#000", paddingVertical: 4, textAlign: "center", fontWeight: "bold", textTransform: "uppercase", letterSpacing: 0.6, fontSize: 9, },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#000" },
  cell: { flex: 1, padding: 5, borderRightWidth: 1, borderColor: "#000" },
  cellLast: { flex: 1, padding: 5, },
  cargoWrapper: { padding: 6, borderBottomWidth: 1, borderColor: "#000" },
  cargoBox: { borderWidth: 1, borderColor: "#999", padding: 6, minHeight: 60 },
  italic: { fontStyle: "italic", fontSize: 8, color: "#555", marginTop: 4, textAlign: 'center' },
  moneyRow: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#000" },
  moneyCell: { flex: 1, padding: 6, borderRightWidth: 1, borderColor: "#000", backgroundColor: "#F7F7F7" },
  moneyLast: { flex: 1, padding: 6, backgroundColor: "#EAEAEA" },
  moneyValue: { fontSize: 12, fontWeight: "bold", textAlign: "right", marginTop: 4 },
  signatures: { flexDirection: "row", height: 85 },
  signBox: { flex: 1, borderRightWidth: 1, borderColor: "#000", justifyContent: "flex-end", padding: 6 },
  signLine: { width: "100%", borderTopWidth: 1, borderColor: "#000", marginTop: 40 },
  footer: { position: 'absolute', bottom: 8, left: 20, right: 20, textAlign: 'center', color: 'grey', fontSize: 7 }
});

const formatDate = (dateString?: string) => dateString ? new Date(dateString).toLocaleDateString('es-CO') : 'N/A';

export default function OrdenCargaPDF({ data, ...rest }: DocumentProps & Props) {
  const valorNeto = (data.valor_flete || 0) - (data.valor_anticipo || 0);

  return (
    <Document {...rest} title={`Orden de Carga ${data.numero_orden}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.frame}>
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.logoBox}><Image src="/360blanco1.png" style={styles.logo} /></View>
            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>Orden de Carga</Text>
              <Text style={styles.headerSub}>Acuerdo Comercial de Transporte</Text>
              <Text style={styles.headerCompany}>CARGA360 S.A.S. — NIT 900.123.456-7</Text>
            </View>
            <View style={styles.headerRight}>
              <View style={styles.headerRow}><Text style={styles.label}>Nº ORDEN</Text><Text style={styles.valueBold}>{data.numero_orden}</Text></View>
              <View style={styles.headerRow}><Text style={styles.label}>ESTADO</Text><Text style={styles.valueBold}>{data.estado}</Text></View>
              <View style={styles.headerRow}><Text style={styles.label}>FECHA</Text><Text>{formatDate(data.created_at)}</Text></View>
            </View>
          </View>

          {/* ACTORES */}
          <Text style={styles.sectionTitle}>Partes Involucradas</Text>
          <View style={styles.row}>
            <View style={styles.cell}><Text style={styles.label}>Remitente</Text><Text>{data.remitente?.nombre || 'N/A'}</Text></View>
            <View style={styles.cellLast}><Text style={styles.label}>Destinatario</Text><Text>{data.destinatario?.nombre || 'N/A'}</Text></View>
          </View>

          {/* RUTA */}
          <Text style={styles.sectionTitle}>Información Operativa</Text>
          <View style={styles.row}>
            <View style={styles.cell}><Text style={styles.label}>Origen</Text><Text>{data.origen?.ciudad}</Text><Text style={{fontSize: 8}}>{data.origen?.direccion}</Text></View>
            <View style={styles.cellLast}><Text style={styles.label}>Destino</Text><Text>{data.destino?.ciudad}</Text><Text style={{fontSize: 8}}>{data.destino?.direccion}</Text></View>
          </View>
          <View style={styles.row}>
            <View style={styles.cell}><Text style={styles.label}>Tipo de Operación</Text><Text>{data.tipo_operacion}</Text></View>
            <View style={styles.cellLast}><Text style={styles.label}>Tiempos Pactados</Text><Text style={{fontSize: 8}}>Cargue: {formatDate(data.ventana_cargue_inicio)} | Entrega: {formatDate(data.ventana_entrega_inicio)}</Text></View>
          </View>

          {/* VEHÍCULO y CONDUCTOR (SI ASIGNADO) */}
          { (data.conductor || data.vehiculo) &&
            <>
              <Text style={styles.sectionTitle}>Asignación Preliminar</Text>
              <View style={styles.row}>
                <View style={styles.cell}><Text style={styles.label}>Conductor Asignado</Text><Text>{data.conductor?.nombre || 'Pendiente'}</Text><Text style={{fontSize: 8}}>{data.conductor?.cedula}</Text></View>
                <View style={styles.cellLast}><Text style={styles.label}>Vehículo Asignado</Text><Text>{data.vehiculo?.placa || 'Pendiente'}</Text><Text style={{fontSize: 8}}>{data.vehiculo?.marca} {data.vehiculo?.modelo}</Text></View>
              </View>
            </>
          }

          {/* CARGA */}
          <Text style={styles.sectionTitle}>Detalles de la Carga</Text>
          <View style={styles.cargoWrapper}>
            <View style={styles.cargoBox}>
              <Text>{data.descripcion_detallada}</Text>
            </View>
            <View style={[styles.row, { borderTopWidth: 1, borderBottomWidth: 0, marginTop: 6 }]}>
                <View style={styles.cell}><Text style={styles.label}>Peso (kg)</Text><Text>{data.peso_kg || 'N/A'}</Text></View>
                <View style={styles.cellLast}><Text style={styles.label}>Unidades</Text><Text>{data.unidades || 'N/A'}</Text></View>
            </View>
          </View>

          {/* VALORES */}
          <Text style={styles.sectionTitle}>Condiciones Comerciales</Text>
          <View style={styles.moneyRow}>
            <View style={styles.moneyCell}><Text style={styles.label}>Valor Flete</Text><Text style={styles.moneyValue}>${data.valor_flete.toLocaleString("es-CO")}</Text></View>
            <View style={styles.moneyCell}><Text style={styles.label}>Anticipo</Text><Text style={styles.moneyValue}>${(data.valor_anticipo || 0).toLocaleString("es-CO")}</Text></View>
            <View style={styles.moneyLast}><Text style={styles.label}>Saldo a Pagar</Text><Text style={styles.moneyValue}>${valorNeto.toLocaleString("es-CO")}</Text></View>
          </View>

          {data.observaciones_comerciales &&
            <View style={{padding: 8, borderBottomWidth: 1, borderColor: '#000'}}>
              <Text style={styles.label}>Observaciones Comerciales</Text>
              <Text style={{fontSize: 8.5}}>{data.observaciones_comerciales}</Text>
            </View>
          }

          {/* APROBACIONES */}
          <View style={styles.signatures}>
            <View style={styles.signBox}><View style={styles.signLine} /><Text style={{fontSize: 8, textAlign: 'center'}}>Aprobado por: EMPRESA CLIENTE</Text></View>
            <View style={styles.signBox}><View style={styles.signLine} /><Text style={{fontSize: 8, textAlign: 'center'}}>Aprobado por: CARGA360 S.A.S</Text></View>
          </View>
        </View>
        <Text style={styles.footer} fixed>Esta Orden de Carga no reemplaza el Manifiesto de Carga. Es un acuerdo comercial que define las condiciones del servicio.</Text>
      </Page>
    </Document>
  );
}
