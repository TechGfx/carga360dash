import { CreateUserForm } from "@/components/admin/CreateUserForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NuevoUsuarioPage() {
  return (
    <div className="container max-w-3xl py-8">
      <div className="mb-6">
        <Link href="/admin">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al Dashboard
          </Button>
        </Link>
      </div>

      <CreateUserForm />
    </div>
  );
}
