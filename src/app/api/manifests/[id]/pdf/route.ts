import { NextResponse } from "next/server";
import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import ManifestPDF from "@/components/pdf/ManifestPDF";
import { getManifestById } from "@/lib/services/manifests";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const manifest = await getManifestById(params.id);

  if (!manifest) {
    return new NextResponse("Not found", { status: 404 });
  }

  console.log("📄 Generando PDF...");

  const doc = React.createElement(ManifestPDF, {
    data: manifest,
    title: `Manifiesto ${manifest.numero_manifiesto}`,
    author: "Carga360",
  });

  const buffer = await renderToBuffer(doc);

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="manifest.pdf"',
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}
