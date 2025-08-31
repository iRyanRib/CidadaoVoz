import { TrendingUp, Clock, CheckCircle, AlertTriangle } from "lucide-react"

interface Reclamacao {
  id: string
  nome_usuario: string | null
  reclamacao: string
  categoria: string
  resumo: string
  upvotes: number
  created_at: string
  file_url: string | null
  upvotes_count: { count: number }[]
}

interface SidebarProps {
  reclamacoes: Reclamacao[]
}

export function Sidebar({ reclamacoes }: SidebarProps) {
  const totalReclamacoes = reclamacoes.length
  const totalUpvotes = reclamacoes.reduce((acc, r) => acc + (r.upvotes_count?.[0]?.count || r.upvotes), 0)

  // Calcular estatísticas
  const reclamacoesRecentes = reclamacoes.filter((r) => {
    const date = new Date(r.created_at)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
    return diffInDays <= 30
  }).length

  const mediaUpvotes = totalReclamacoes > 0 ? Math.round(totalUpvotes / totalReclamacoes) : 0

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Estatísticas da Plataforma</h3>

      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
          <div className="bg-blue-600 p-2 rounded-full">
            <AlertTriangle className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total de reclamações</p>
            <p className="text-xl font-bold text-blue-600">{totalReclamacoes}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
          <div className="bg-green-600 p-2 rounded-full">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total de apoios</p>
            <p className="text-xl font-bold text-green-600">{totalUpvotes}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
          <div className="bg-orange-600 p-2 rounded-full">
            <Clock className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Reclamações recentes</p>
            <p className="text-xl font-bold text-orange-600">{reclamacoesRecentes}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
          <div className="bg-purple-600 p-2 rounded-full">
            <CheckCircle className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Média de apoios</p>
            <p className="text-xl font-bold text-purple-600">{mediaUpvotes}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="font-medium text-gray-900 mb-3">Como funciona?</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <p>• Cidadãos reportam problemas da cidade</p>
          <p>• Comunidade vota nos problemas mais urgentes</p>
          <p>• Órgãos públicos recebem feedback direto</p>
          <p>• Transparência e participação cidadã</p>
        </div>
      </div>
    </div>
  )
}
