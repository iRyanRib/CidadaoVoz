import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: reclamacoes, error } = await supabase
      .from("review")
      .select(`
        id,
        created_at,
        nome,
        "reclamação",
        categoria,
        resumo,
        upvotes
      `)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Erro ao buscar reclamações:", error)
      return NextResponse.json({ error: "Erro ao buscar reclamações" }, { status: 500 })
    }

    // Mapear os dados para o formato esperado pela aplicação
    const reclamacoesMapeadas = reclamacoes?.map(item => ({
      id: item.id.toString(),
      nome_usuario: item.nome,
      reclamacao: item["reclamação"],
      categoria: item.categoria,
      resumo: item.resumo,
      upvotes: parseInt(item.upvotes) || 0,
      created_at: item.created_at,
      file_url: null,
      user_id: null
    })) || []

    return NextResponse.json(reclamacoesMapeadas)
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    const { data, error } = await supabase
      .from("review")
      .insert([
        {
          nome: body.nome_usuario || null,
          "reclamação": body.reclamacao,
          categoria: body.categoria,
          resumo: body.resumo,
          upvotes: "0",
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      console.error("Erro ao criar reclamação:", error)
      return NextResponse.json({ error: "Erro ao criar reclamação" }, { status: 500 })
    }

    // Mapear o resultado para o formato esperado
    const reclamacaoMapeada = {
      id: data[0].id.toString(),
      nome_usuario: data[0].nome,
      reclamacao: data[0]["reclamação"],
      categoria: data[0].categoria,
      resumo: data[0].resumo,
      upvotes: parseInt(data[0].upvotes) || 0,
      created_at: data[0].created_at,
      file_url: null,
      user_id: null
    }

    return NextResponse.json(reclamacaoMapeada)
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
