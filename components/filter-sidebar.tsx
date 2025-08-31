"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

interface FiltrosAtivos {
  categorias: string[]
  periodo: string | null
  popularidade: string | null
}

interface FilterSidebarProps {
  categorias: string[]
  filtros: FiltrosAtivos
  onFiltroChange: (filtros: Partial<FiltrosAtivos>) => void
  onLimparFiltros: () => void
}

export function FilterSidebar({ categorias, filtros, onFiltroChange, onLimparFiltros }: FilterSidebarProps) {
  const handleCategoriaChange = (categoria: string, checked: boolean) => {
    if (checked) {
      onFiltroChange({ categorias: [...filtros.categorias, categoria] })
    } else {
      onFiltroChange({ categorias: filtros.categorias.filter((c) => c !== categoria) })
    }
  }

  const handlePeriodoChange = (periodo: string, checked: boolean) => {
    onFiltroChange({ periodo: checked ? periodo : null })
  }

  const handlePopularidadeChange = (popularidade: string, checked: boolean) => {
    onFiltroChange({ popularidade: checked ? popularidade : null })
  }

  const temFiltrosAtivos = filtros.categorias.length > 0 || filtros.periodo || filtros.popularidade

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Filtros</h3>
        {temFiltrosAtivos && (
          <Button variant="ghost" size="sm" onClick={onLimparFiltros}>
            Limpar
          </Button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Categorias</h4>
          <div className="space-y-3">
            {categorias.map((categoria) => (
              <div key={categoria} className="flex items-center space-x-2">
                <Checkbox
                  id={categoria}
                  checked={filtros.categorias.includes(categoria)}
                  onCheckedChange={(checked) => handleCategoriaChange(categoria, checked as boolean)}
                />
                <label htmlFor={categoria} className="text-sm text-gray-700 cursor-pointer">
                  {categoria}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h4 className="font-medium text-gray-900 mb-3">Período</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="ultima-semana" 
                checked={filtros.periodo === "ultima-semana"}
                onCheckedChange={(checked) => handlePeriodoChange("ultima-semana", checked as boolean)}
              />
              <label htmlFor="ultima-semana" className="text-sm text-gray-700 cursor-pointer">
                Última semana
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="ultimo-mes" 
                checked={filtros.periodo === "ultimo-mes"}
                onCheckedChange={(checked) => handlePeriodoChange("ultimo-mes", checked as boolean)}
              />
              <label htmlFor="ultimo-mes" className="text-sm text-gray-700 cursor-pointer">
                Último mês
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="ultimo-ano" 
                checked={filtros.periodo === "ultimo-ano"}
                onCheckedChange={(checked) => handlePeriodoChange("ultimo-ano", checked as boolean)}
              />
              <label htmlFor="ultimo-ano" className="text-sm text-gray-700 cursor-pointer">
                Último ano
              </label>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h4 className="font-medium text-gray-900 mb-3">Popularidade</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="mais-10-upvotes" 
                checked={filtros.popularidade === "mais-10-upvotes"}
                onCheckedChange={(checked) => handlePopularidadeChange("mais-10-upvotes", checked as boolean)}
              />
              <label htmlFor="mais-10-upvotes" className="text-sm text-gray-700 cursor-pointer">
                Mais de 10 apoios
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="mais-50-upvotes" 
                checked={filtros.popularidade === "mais-50-upvotes"}
                onCheckedChange={(checked) => handlePopularidadeChange("mais-50-upvotes", checked as boolean)}
              />
              <label htmlFor="mais-50-upvotes" className="text-sm text-gray-700 cursor-pointer">
                Mais de 50 apoios
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

