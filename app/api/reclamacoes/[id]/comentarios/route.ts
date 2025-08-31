import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

    const { data: comentarios, error } = await supabase
      .from("comentarios")
      .select("*")
      .eq("reclamacao_id", id)
      .order("created_at", { ascending: true })

    if (error) {
      console.error("Erro ao buscar comentários:", error)
      return NextResponse.json({ error: "Erro ao buscar comentários" }, { status: 500 })
    }

    return NextResponse.json(comentarios)
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params
    const body = await request.json()

    const { data, error } = await supabase
      .from("comentarios")
      .insert([
        {
          reclamacao_id: id,
          nome_usuario: body.nome_usuario || "Anônimo",
          comentario: body.comentario,
          user_id: null, // Público, sem autenticação por enquanto
        },
      ])
      .select()

    if (error) {
      console.error("Erro ao criar comentário:", error)
      return NextResponse.json({ error: "Erro ao criar comentário" }, { status: 500 })
    }

    return NextResponse.json(data[0])
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
