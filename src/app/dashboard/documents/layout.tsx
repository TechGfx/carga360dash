// src/app/dashboard/documents/layout.tsx
import React from 'react';
import { FileText } from 'lucide-react';

export default function DocumentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            Registro Documental Global
          </h2>
          <p className="text-muted-foreground mt-1">
            Repositorio central de todos los documentos del sistema.
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
