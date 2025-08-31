import { Search, Plus, TrendingUp, MessageSquare } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-xl">
              CidadãoVoz
            </div>
            <span className="text-sm text-gray-500 hidden md:block">
              Sua voz importa para a cidade
            </span>
          </Link>

          {/* Barra de busca */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Buscar reclamações, categorias ou problemas..."
                className="pl-10 pr-4 py-3 w-full border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          {/* Botão Nova Reclamação */}
          <Button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6">
            <Plus className="h-4 w-4 mr-2" />
            Fazer Reclamação
          </Button>
        </div>

        {/* Navegação */}
        <nav className="mt-4 flex items-center gap-8 text-sm border-t pt-3">
          <Link href="/" className="text-blue-600 font-medium flex items-center gap-1">
            <MessageSquare className="h-4 w-4" />
            Reclamações
          </Link>
          <Link href="/principais-problemas" className="text-gray-600 hover:text-blue-600 flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            Principais Problemas
          </Link>
          <Link href="/categorias" className="text-gray-600 hover:text-blue-600">
            Categorias
          </Link>
          <Link href="/ranking" className="text-gray-600 hover:text-blue-600">
            Ranking
          </Link>
          <Link href="/sobre" className="text-gray-600 hover:text-blue-600">
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  )
}
