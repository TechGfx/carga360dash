"use client";

import { Building, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TenantList } from "./TenantList";
import { UserList } from "./UserList";

export function AdminTabs() {
  return (
    <Tabs defaultValue="empresas" className="mt-8">
      <TabsList className="grid w-full max-w-md grid-cols-2">
        <TabsTrigger value="empresas" className="flex items-center gap-2">
          <Building className="h-4 w-4" />
          Empresas
        </TabsTrigger>
        <TabsTrigger value="usuarios" className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          Usuarios
        </TabsTrigger>
      </TabsList>

      <TabsContent value="empresas">
        <TenantList />
      </TabsContent>

      <TabsContent value="usuarios">
        <UserList />
      </TabsContent>
    </Tabs>
  );
}
