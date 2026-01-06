"use client";

import { useEffect, useState } from "react";
import { PDFViewer } from "@react-pdf/renderer";
import ManifestPDF from "@/components/pdf/ManifestPDF";

export default function PDFViewerPage({ params }: { params: { id: string } }) {
  const [manifest, setManifest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchManifest = async () => {
      const res = await fetch(`/api/manifests/${params.id}`);
      const data = await res.json();
      setManifest(data);
      setLoading(false);
    };

    fetchManifest();
  }, [params.id]);

  if (loading) {
    return <div style={{ padding: 40, color: "#fff" }}>Cargando PDF…</div>;
  }

  return (
    <PDFViewer width="100%" height="100%">
      <ManifestPDF data={manifest} />
    </PDFViewer>
  );
}
