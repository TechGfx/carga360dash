import QRCode from "qrcode";

export async function generateQR(url: string) {
  return QRCode.toDataURL(url, { margin: 1, width: 100 });
}
