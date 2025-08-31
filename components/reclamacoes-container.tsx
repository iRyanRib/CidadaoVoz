"use client"

import { useState } from "react"
import { ReclamacoesList } from "./reclamacoes-list"
import { FilterSidebar } from "./filter-sidebar"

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

interface ReclamacoesContainerProps {
  reclamacoes: Reclamacao[]
  categorias: string[]
}

export interface FiltrosAtivos {
  categorias: string[]
  periodo: string | null
  popularidade: string | null
}

export function ReclamacoesContainer({ reclamacoes, categorias }: ReclamacoesContainerProps) {
  const [filtros, setFiltros] = useState<FiltrosAtivos>({
    categorias: [],
    periodo: null,
    popularidade: null
  })

  // Filtrar reclamações baseado nos filtros ativos
  const reclamacoesFiltradas = reclamacoes.filter((reclamacao) => {
    // Filtro por categoria
    if (filtros.categorias.length > 0 && !filtros.categorias.includes(reclamacao.categoria)) {
      return false
    }

    // Filtro por período
    if (filtros.periodo) {
      const agora = new Date()
      const dataReclamacao = new Date(reclamacao.created_at)
      const diffDias = Math.floor((agora.getTime() - dataReclamacao.getTime()) / (1000 * 60 * 60 * 24))

      switch (filtros.periodo) {
        case "ultima-semana":
          if (diffDias > 7) return false
          break
        case "ultimo-mes":
          if (diffDias > 30) return false
          break
        case "ultimo-ano":
          if (diffDias > 365) return false
          break
      }
    }

    // Filtro por popularidade
    if (filtros.popularidade) {
      switch (filtros.popularidade) {
        case "mais-10-upvotes":
          if (reclamacao.upvotes <= 10) return false
          break
        case "mais-50-upvotes":
          if (reclamacao.upvotes <= 50) return false
          break
      }
    }

    return true
  })

  const handleFiltroChange = (novosFiltros: Partial<FiltrosAtivos>) => {
    setFiltros(prev => ({ ...prev, ...novosFiltros }))
  }

  const limparFiltros = () => {
    setFiltros({
      categorias: [],
      periodo: null,
      popularidade: null
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Conteúdo principal */}
      <div className="lg:col-span-3">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Reclamações da Comunidade
          </h2>
          <p className="text-gray-600">
            Veja as principais reclamações e problemas relatados pelos cidadãos. 
            Vote nas que você considera mais importantes!
          </p>
          {/* Mostrar filtros ativos */}
          {(filtros.categorias.length > 0 || filtros.periodo || filtros.popularidade) && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="text-sm text-gray-600">Filtros ativos:</span>
              {filtros.categorias.map(categoria => (
                <span key={categoria} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                  {categoria}
                  <button 
                    onClick={() => handleFiltroChange({ 
                      categorias: filtros.categorias.filter(c => c !== categoria) 
                    })}
                    className="ml-1 hover:text-blue-600"
                  >
                    ×
                  </button>
                </span>
              ))}
              {filtros.periodo && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                  {filtros.periodo === "ultima-semana" ? "Última semana" : 
                   filtros.periodo === "ultimo-mes" ? "Último mês" : "Último ano"}
                  <button 
                    onClick={() => handleFiltroChange({ periodo: null })}
                    className="ml-1 hover:text-green-600"
                  >
                    ×
                  </button>
                </span>
              )}
              {filtros.popularidade && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                  {filtros.popularidade === "mais-10-upvotes" ? "Mais de 10 apoios" : "Mais de 50 apoios"}
                  <button 
                    onClick={() => handleFiltroChange({ popularidade: null })}
                    className="ml-1 hover:text-purple-600"
                  >
                    ×
                  </button>
                </span>
              )}
              <button 
                onClick={limparFiltros}
                className="text-xs text-red-600 hover:text-red-800 underline"
              >
                Limpar todos
              </button>
            </div>
          )}
        </div>
        <ReclamacoesList reclamacoes={reclamacoesFiltradas} />
      </div>

      {/* Sidebar direita com filtros */}
      <div className="lg:col-span-1">
        <FilterSidebar 
          categorias={categorias} 
          filtros={filtros}
          onFiltroChange={handleFiltroChange}
          onLimparFiltros={limparFiltros}
        />
      </div>
    </div>
  )
}
