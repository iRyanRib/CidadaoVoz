"use client"

import { useState } from "react"
import { ReclamacaoCard } from "./reclamacao-card"
import { Button } from "@/components/ui/button"

interface Reclamacao {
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

interface ReclamacoesListProps {
  reclamacoes: Reclamacao[]
}

export function ReclamacoesList({ reclamacoes }: ReclamacoesListProps) {
  const [filtroAtivo, setFiltroAtivo] = useState<"todas" | "recentes" | "populares">("todas")

  const reclamacoesFiltradas = reclamacoes
    .filter(() => {
      switch (filtroAtivo) {
        case "recentes":
          return true // Já ordenado por created_at no servidor
        case "populares":
          return true // Pode implementar ordenação por upvotes
        default:
          return true
      }
    })
    .sort((a, b) => {
      if (filtroAtivo === "populares") {
        return b.upvotes - a.upvotes
      }
      return 0 // Manter ordem original para "todas" e "recentes"
    })

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Reclamações</h2>

        {/* Filtros */}
        <div className="flex gap-2">
          <Button
            variant={filtroAtivo === "todas" ? "default" : "outline"}
            size="sm"
            onClick={() => setFiltroAtivo("todas")}
            className={filtroAtivo === "todas" ? "bg-blue-600 hover:bg-blue-700" : ""}
          >
            Todas
          </Button>
          <Button
            variant={filtroAtivo === "recentes" ? "default" : "outline"}
            size="sm"
            onClick={() => setFiltroAtivo("recentes")}
            className={filtroAtivo === "recentes" ? "bg-blue-600 hover:bg-blue-700" : ""}
          >
            Mais Recentes
          </Button>
          <Button
            variant={filtroAtivo === "populares" ? "default" : "outline"}
            size="sm"
            onClick={() => setFiltroAtivo("populares")}
            className={filtroAtivo === "populares" ? "bg-blue-600 hover:bg-blue-700" : ""}
          >
            Mais Populares
          </Button>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {reclamacoesFiltradas.length > 0 ? (
          reclamacoesFiltradas.map((reclamacao) => <ReclamacaoCard key={reclamacao.id} reclamacao={reclamacao} />)
        ) : (
          <div className="p-8 text-center text-gray-500">
            <p>Nenhuma reclamação encontrada.</p>
            <p className="text-sm mt-2">Seja o primeiro a reportar um problema!</p>
          </div>
        )}
      </div>
    </div>
  )
}
