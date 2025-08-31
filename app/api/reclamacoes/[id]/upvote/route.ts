import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Primeiro, buscar o valor atual de upvotes
    const { data: current, error: fetchError } = await supabase
      .from("review")
      .select("upvotes")
      .eq("id", id)
      .single()

    if (fetchError) {
      console.error("Erro ao buscar upvotes atual:", fetchError)
      return NextResponse.json({ error: "Erro ao buscar upvotes atual" }, { status: 500 })
    }

    const currentUpvotes = parseInt(current.upvotes) || 0
    const newUpvotes = currentUpvotes + 1

    // Incrementar o upvote
    const { data, error } = await supabase
      .from("review")
      .update({ 
        upvotes: newUpvotes.toString()
      })
      .eq("id", id)
      .select()
      .single()

    if (error) {
      console.error("Erro ao dar upvote:", error)
      return NextResponse.json({ error: "Erro ao dar upvote" }, { status: 500 })
    }

    // Mapear o resultado para o formato esperado
    const reclamacaoMapeada = {
      id: data.id.toString(),
      nome_usuario: data.nome,
      reclamacao: data["reclamação"],
      categoria: data.categoria,
      resumo: data.resumo,
      upvotes: parseInt(data.upvotes) || 0,
      created_at: data.created_at,
      file_url: null,
      user_id: null
    }

    return NextResponse.json(reclamacaoMapeada)
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Primeiro, buscar o valor atual de upvotes
    const { data: current, error: fetchError } = await supabase
      .from("review")
      .select("upvotes")
      .eq("id", id)
      .single()

    if (fetchError) {
      console.error("Erro ao buscar upvotes atual:", fetchError)
      return NextResponse.json({ error: "Erro ao buscar upvotes atual" }, { status: 500 })
    }

    const currentUpvotes = parseInt(current.upvotes) || 0
    const newUpvotes = Math.max(0, currentUpvotes - 1) // Não permitir valores negativos

    // Decrementar o upvote
    const { data, error } = await supabase
      .from("review")
      .update({ 
        upvotes: newUpvotes.toString()
      })
      .eq("id", id)
      .select()
      .single()

    if (error) {
      console.error("Erro ao remover upvote:", error)
      return NextResponse.json({ error: "Erro ao remover upvote" }, { status: 500 })
    }

    // Mapear o resultado para o formato esperado
    const reclamacaoMapeada = {
      id: data.id.toString(),
      nome_usuario: data.nome,
      reclamacao: data["reclamação"],
      categoria: data.categoria,
      resumo: data.resumo,
      upvotes: parseInt(data.upvotes) || 0,
      created_at: data.created_at,
      file_url: null,
      user_id: null
    }

    return NextResponse.json(reclamacaoMapeada)
  } catch (error) {
    console.error("Erro interno:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
