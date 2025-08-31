import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { ReclamacoesContainer } from "@/components/reclamacoes-container"

// Tipo para as reclamações
export interface Reclamacao {
  id: string
  nome_usuario: string | null
  reclamacao: string
  categoria: string
  resumo: string
  upvotes: number
  created_at: string
  file_url: string | null
  user_id: string | null
}

async function getReclamacoes(): Promise<Reclamacao[]> {
  try {
    // Importar diretamente no servidor para evitar problemas de fetch
    const { createClient } = await import('@/lib/supabase/server')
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
      return []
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

    return reclamacoesMapeadas
  } catch (error) {
    console.error('Erro ao buscar reclamações:', error)
    // Retorna array vazio em caso de erro
    return []
  }
}

export default async function HomePage() {
  const reclamacoesData = await getReclamacoes()
  const categorias = [...new Set(reclamacoesData.map((r) => r.categoria))]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">
              Plataforma de Feedback Cidadão
            </h1>
            <p className="text-blue-100 text-lg">
              Sua voz é importante! Relate problemas da cidade e ajude a melhorar nossa infraestrutura.
            </p>
            <div className="mt-6 flex justify-center gap-4 text-sm">
              <div className="bg-blue-700 px-4 py-2 rounded-lg">
                <span className="font-semibold">{reclamacoesData.length}</span> reclamações ativas
              </div>
              <div className="bg-blue-700 px-4 py-2 rounded-lg">
                <span className="font-semibold">{categorias.length}</span> categorias
              </div>
              <div className="bg-blue-700 px-4 py-2 rounded-lg">
                <span className="font-semibold">
                  {reclamacoesData.reduce((acc, r) => acc + r.upvotes, 0)}
                </span> votos de apoio
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar esquerda com estatísticas */}
          <div className="lg:col-span-1">
            <Sidebar reclamacoes={reclamacoesData} />
          </div>

          {/* Container principal com filtros funcionais */}
          <div className="lg:col-span-3">
            <ReclamacoesContainer 
              reclamacoes={reclamacoesData} 
              categorias={categorias} 
            />
          </div>
        </div>
      </div>
    </div>
  )
}
