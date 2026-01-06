import React, { useState, useEffect } from "react";
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Image,
  DocumentProps,
} from "@react-pdf/renderer";
import { Manifest } from "@/types/manifest";
import QRCode from "qrcode";

/********** */

interface CustomProps {
  data: Manifest;
}

type Props = CustomProps & DocumentProps;

/* =========================
   ESTILOS PREMIUM
========================= */
const styles = StyleSheet.create({
  page: {
    fontSize: 9.5,
    paddingTop: 24,
    paddingBottom: 18,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },

  frame: {
    borderWidth: 1.2,
    borderColor: "#000",
    flexGrow: 1,
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    borderBottomWidth: 1.5,
    borderColor: "#000",
    minHeight: 90,
  },
  logoBox: {
    width: "22%",
    borderRightWidth: 1,
    borderColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 115,
    height: 35,
  },
  headerCenter: {
    width: "56%",
    borderRightWidth: 1,
    borderColor: "#000",
    padding: 6,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  headerSub: {
    fontSize: 9,
    marginTop: 2,
  },
  headerCompany: {
    fontSize: 9.5,
    fontWeight: "bold",
    marginTop: 4,
  },
  headerRight: {
    width: "22%",
    padding: 6,
    justifyContent: "space-between",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 8,
    color: "#444",
    textTransform: "uppercase",
  },
  valueBold: {
    fontWeight: "bold",
  },

  /* SECTION TITLES */
  sectionTitle: {
    backgroundColor: "#EDEDED",
    borderBottomWidth: 1,
    borderColor: "#000",
    paddingVertical: 4,
    textAlign: "center",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    fontSize: 9,
  },

  /* GRID */
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#000",
  },
  cell: {
    flex: 1,
    padding: 5,
    borderRightWidth: 1,
    borderColor: "#000",
  },
  cellLast: {
    flex: 1,
    padding: 5,
  },

  /* CARGO BOX */
  cargoWrapper: {
    padding: 6,
    borderBottomWidth: 1,
    borderColor: "#000",
    flexDirection: "row",
    alignItems: "center",
  },
  cargoBox: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 6,
    minHeight: 70,
  },
  italic: {
    fontStyle: "italic",
    fontSize: 8,
    color: "#555",
    marginTop: 4,
  },
  qrCodeContainer: {
    flex: 1,
    paddingLeft: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  qrCode: {
    width: 70,
    height: 70,
  },
  cargoDescriptionContainer: {
    flex: 3,
  },

  /* FINANCIALS */
  moneyRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#000",
  },
  moneyCell: {
    flex: 1,
    padding: 6,
    borderRightWidth: 1,
    borderColor: "#000",
    backgroundColor: "#F7F7F7",
  },
  moneyLast: {
    flex: 1,
    padding: 6,
    backgroundColor: "#EAEAEA",
  },
  moneyValue: {
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 4,
  },

  /* SIGNATURES */
  signatures: {
    flexDirection: "row",
    height: 85,
  },
  signBox: {
    flex: 1,
    borderRightWidth: 1,
    borderColor: "#000",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 6,
  },
  signLine: {
    width: "75%",
    borderTopWidth: 1,
    borderColor: "#000",
    marginBottom: 4,
  },
  qrBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  /* FOOTER */
  footer: {
    backgroundColor: "#000",
    color: "#FFF",
    fontSize: 8,
    textAlign: "center",
    paddingVertical: 4,
  },
});

/* =========================
   COMPONente
========================= */
export default function ManifestPDF({ data, ...rest }: Props) {
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  // SOAT status logic
  const soatDate = data.vehiculo?.vencimiento_soat
    ? new Date(data.vehiculo.vencimiento_soat + "T00:00:00")
    : null;
  const now = new Date();
  const isSoatVigente = soatDate ? soatDate >= now : false;
  const soatStatus = isSoatVigente ? "Vigente" : "No Vigente";

  useEffect(() => {
    const generateQr = async () => {
      try {
        const url = `${window.location.origin}/print/manifests/${data.id}`;
        const dataUrl = await QRCode.toDataURL(url, { margin: 1 });
        setQrCodeUrl(dataUrl);
      } catch (err) {
        console.error("Error generating QR code", err);
      }
    };
    if (data.id) {
      generateQr();
    }
  }, [data.id]);

  return (
    <Document {...rest}>
      <Page size="A4" style={styles.page}>
        <View style={styles.frame}>
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.logoBox}>
              <Image src="/360blanco1.png" style={styles.logo} />
            </View>

            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>
                Manifiesto Electrónico de Carga
              </Text>
              <Text style={styles.headerSub}>
                Resolución 000123 del Ministerio de Transporte
              </Text>
              <Text style={styles.headerCompany}>
                CARGA360 S.A.S. — NIT 900.123.456-7
              </Text>
            </View>

            <View style={styles.headerRight}>
              <View style={styles.headerRow}>
                <Text style={styles.label}>###</Text>
                <Text style={styles.valueBold}>{data.numero_manifiesto}</Text>
              </View>
              <View style={styles.headerRow}>
                <Text style={styles.label}>RNDC</Text>
                <Text style={styles.valueBold}>
                  {data.rndc_numero_autorizacion || "PENDIENTE"}
                </Text>
              </View>
              <View style={styles.headerRow}>
                <Text style={styles.label}>Fecha</Text>
                <Text>{data.fecha_emision}</Text>
              </View>
            </View>
          </View>

          {/* RUTA */}
          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.label}>Origen</Text>
              <Text>{data.ruta?.origen.split("-")[0] || "Urbano"}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.label}>Destino</Text>
              <Text>{data.ruta?.destino.split("-")[0] || "Local"}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.label}>Naturaleza</Text>
              <Text>{data.naturaleza_carga}</Text>
            </View>
            <View style={styles.cellLast}>
              <Text style={styles.label}>Operación</Text>
              <Text>{data.tipo_operacion}</Text>
            </View>
          </View>

          {/* ACTORES */}
          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.label}>Remitente</Text>
              <Text>{data.remitente}</Text>
            </View>
            <View style={styles.cellLast}>
              <Text style={styles.label}>Destinatario</Text>
              <Text>{data.destinatario}</Text>
            </View>
          </View>

          {/* VEHÍCULO */}
          <Text style={styles.sectionTitle}>
            Información del Vehículo y Conductor
          </Text>

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.label}>Conductor</Text>
              <Text style={styles.valueBold}>{data.conductor?.nombre}</Text>
              <Text>CC {data.conductor?.cedula}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.label}>Vehículo</Text>
              <Text style={styles.valueBold}>{data.vehiculo?.placa}</Text>
              <Text style={styles.valueBold}>
                {data.vehiculo?.marca}, {data.vehiculo?.modelo}
              </Text>
              {data.vehiculo_remolque && (
                <Text>Remolque: {data.vehiculo_remolque}</Text>
              )}
            </View>
            <View style={styles.cellLast}>
              <Text style={styles.label}>Configuración</Text>
              <Text>
                {data.vehiculo?.tipo?.toLocaleUpperCase()} — SOAT {soatStatus}
              </Text>
            </View>
          </View>

          {/* CARGA */}
          <View style={styles.cargoWrapper}>
            <View style={styles.cargoDescriptionContainer}>
              <Text style={styles.label}>Descripción de la mercancía</Text>
              <View style={styles.cargoBox}>
                <Text>{data.descripcion_carga}</Text>
                <Text style={styles.italic}>
                  Transporte bajo responsabilidad del propietario según
                  normativa RNDC vigente.
                </Text>
              </View>
            </View>
            <View style={styles.qrCodeContainer}>
              {qrCodeUrl ? (
                <Image src={qrCodeUrl} style={styles.qrCode} />
              ) : null}
              <Text style={{ fontSize: 7, marginTop: 4, textAlign: "center" }}>
                Verificar Manifiesto
              </Text>
            </View>
          </View>

          {/* VALORES */}
          <View style={styles.moneyRow}>
            <View style={styles.moneyCell}>
              <Text style={styles.label}>Valor Flete</Text>
              <Text style={styles.moneyValue}>
                ${data.valor_flete.toLocaleString("es-CO")}
              </Text>
            </View>
            <View style={styles.moneyCell}>
              <Text style={styles.label}>Anticipo</Text>
              <Text style={styles.moneyValue}>
                ${data.valor_anticipo.toLocaleString("es-CO")}
              </Text>
            </View>
            <View style={styles.moneyLast}>
              <Text style={styles.label}>Saldo a pagar</Text>
              <Text style={styles.moneyValue}>
                ${data.valor_neto_pagar.toLocaleString("es-CO")}
              </Text>
            </View>
          </View>

          <View style={styles.signatures}>
            {/* Empresa */}
            <View style={styles.signBox}>
              <View style={styles.signLine} />
              <Text style={{ fontSize: 8, textTransform: "uppercase" }}>
                Empresa Transportadora Habilitada
              </Text>
              <Text style={{ fontSize: 7 }}>Firma y sello</Text>
            </View>

            {/* Conductor */}
            <View style={styles.signBox}>
              <View style={styles.signLine} />
              <Text style={{ fontSize: 8, textTransform: "uppercase" }}>
                Conductor / Propietario
              </Text>
              <Text style={{ fontSize: 7 }}>Firma y huella dactilar</Text>
            </View>

            {/* Huella */}
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 50,
                  borderWidth: 1,
                  borderColor: "#000",
                }}
              />
              <Text style={{ fontSize: 7, marginTop: 4 }}>Huella</Text>
            </View>
          </View>

          {/* FOOTER */}
          <Text style={styles.footer}>
            Documento válido para tránsito nacional — Decreto MinTransporte
            123/2023 — Generado por Carga360
          </Text>
        </View>
      </Page>
    </Document>
  );
}
