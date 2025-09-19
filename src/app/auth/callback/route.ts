// src/app/api/register/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, full_name, department, whatsapp, avatar_url } = body;

    if (!email || !password || !full_name) {
      return NextResponse.json(
        { error: "Campos obrigatórios faltando." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Cria usuário no Supabase Auth
    const { data: userData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError || !userData.user) {
      return NextResponse.json(
        { error: authError?.message || "Erro ao criar usuário" },
        { status: 400 }
      );
    }

    const userId = userData.user.id;

    // Insere os dados na tabela profiles
    const { error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: userId, // mesmo ID do auth.users
        full_name,
        department,
        whatsapp,
        avatar_url,
        update_at: new Date().toISOString(),
      });

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message },
        { status: 400 }
      );
    }

    return NextResponse.json({ message: "Usuário registrado com sucesso!" });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Erro interno no servidor" },
      { status: 500 }
    );
  }
}
