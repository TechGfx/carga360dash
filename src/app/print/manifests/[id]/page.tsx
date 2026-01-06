"use client";

export default function PrintManifestPage({
  params,
}: {
  params: { id: string };
}) {
  const pdfUrl = `/print/manifests/${params.id}/pdf`; // Ahora apunta a /print

  return (
    <iframe
      src={pdfUrl}
      className="w-screen h-screen"
      style={{ border: "none" }}
    />
  );
}
