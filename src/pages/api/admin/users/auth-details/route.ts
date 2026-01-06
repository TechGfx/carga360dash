import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
  try {
    const { userIds } = await request.json();

    if (!userIds || userIds.length === 0) {
      return NextResponse.json({ authUsers: [] });
    }

    const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!;

    if (!supabaseServiceKey) {
      return NextResponse.json(
        { error: "Service key no configurado" },
        { status: 500 },
      );
    }

    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      supabaseServiceKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      },
    );

    // Obtener los usuarios de Auth en batch
    const authUsersPromises = userIds.map((id: string) =>
      supabaseAdmin.auth.admin.getUserById(id),
    );

    const results = await Promise.all(authUsersPromises);

    const authUsers = results
      .filter((result) => !result.error && result.data.user)
      .map((result) => result.data.user);

    return NextResponse.json({ authUsers });
  } catch (error: any) {
    console.error("Error fetching auth details:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
