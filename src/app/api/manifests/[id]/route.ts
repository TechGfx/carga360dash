import { NextResponse } from "next/server";
import { getManifestById } from "@/lib/services/manifests";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const manifest = await getManifestById(params.id);

  if (!manifest) {
    return new NextResponse("Not found", { status: 404 });
  }

  return NextResponse.json(manifest);
}
