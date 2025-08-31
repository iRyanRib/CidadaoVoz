"use client"

import { useState, useEffect } from "react"
import { ArrowUp, MessageCircle, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ComentariosSection } from "@/components/comentarios-section"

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

interface ReclamacaoCardProps {
  reclamacao: Reclamacao
}

export function ReclamacaoCard({ reclamacao }: ReclamacaoCardProps) {
  const [upvoted, setUpvoted] = useState(false)
  const [upvoteCount, setUpvoteCount] = useState(reclamacao.upvotes)
  const [isLoading, setIsLoading] = useState(false)
  const [showComentarios, setShowComentarios] = useState(false)

  useEffect(() => {
    const userUpvotes = JSON.parse(localStorage.getItem("userUpvotes") || "[]")
    setUpvoted(userUpvotes.includes(reclamacao.id))
  }, [reclamacao.id])

  const handleUpvote = async () => {
    if (isLoading) return
    setIsLoading(true)

    try {
      const userUpvotes = JSON.parse(localStorage.getItem("userUpvotes") || "[]")
      const method = upvoted ? "DELETE" : "POST"
      
      const response = await fetch(`/api/reclamacoes/${reclamacao.id}/upvote`, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Erro ao processar upvote")
      }

      const updatedReclamacao = await response.json()

      if (!upvoted) {
        setUpvoted(true)
        setUpvoteCount(updatedReclamacao.upvotes)
        localStorage.setItem("userUpvotes", JSON.stringify([...userUpvotes, reclamacao.id]))
      } else {
        setUpvoted(false)
        setUpvoteCount(updatedReclamacao.upvotes)
        const newUpvotes = userUpvotes.filter((id: string) => id !== reclamacao.id)
        localStorage.setItem("userUpvotes", JSON.stringify(newUpvotes))
      }
    } catch (error) {
      console.error("Erro ao processar upvote:", error)
      // Reverter mudanças em caso de erro
      if (upvoted) {
        setUpvoted(true)
        setUpvoteCount((prev) => prev + 1)
      } else {
        setUpvoted(false)
        setUpvoteCount((prev) => Math.max(0, prev - 1))
      }
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Há poucos minutos"
    if (diffInHours < 24) return `Há ${diffInHours} hora${diffInHours > 1 ? "s" : ""}`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 30) return `Há ${diffInDays} dia${diffInDays > 1 ? "s" : ""}`

    return date.toLocaleDateString("pt-BR")
  }

  const getCategoriaColor = (categoria: string) => {
    const colors: { [key: string]: string } = {
      "Infraestrutura Viária": "bg-red-100 text-red-800",
      "Saúde Pública": "bg-blue-100 text-blue-800",
      "Iluminação Pública": "bg-yellow-100 text-yellow-800",
      "Áreas de Lazer": "bg-green-100 text-green-800",
      "Limpeza Urbana": "bg-purple-100 text-purple-800",
    }
    return colors[categoria] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 mb-4">
      <div className="p-6">
        <div className="flex gap-4">
          <div className="flex flex-col items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleUpvote}
              disabled={isLoading}
              className={`p-3 rounded-full border-2 transition-all ${
                upvoted 
                  ? "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100" 
                  : "border-gray-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
            <span className={`text-sm font-bold ${upvoted ? "text-orange-600" : "text-gray-600"}`}>
              {upvoteCount}
            </span>
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-xl font-bold text-gray-800 hover:text-blue-600 cursor-pointer line-clamp-2 leading-tight">
                {reclamacao.resumo}
              </h3>
              <Badge className={`${getCategoriaColor(reclamacao.categoria)} font-medium px-3 py-1`}>
                {reclamacao.categoria}
              </Badge>
            </div>

            <p className="text-gray-700 mb-4 line-clamp-3 leading-relaxed">
              {reclamacao.reclamacao}
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-3">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  <span className="font-medium">Por:</span> {reclamacao.nome_usuario || "Anônimo"}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formatDate(reclamacao.created_at)}
                </span>
              </div>

              <Button 
                variant="ghost" 
                size="sm" 
                className={`text-gray-500 hover:text-blue-600 font-medium ${
                  showComentarios ? "text-blue-600 bg-blue-50" : ""
                }`}
                onClick={() => setShowComentarios(!showComentarios)}
              >
                <MessageCircle className="h-4 w-4 mr-1" />
                {showComentarios ? "Ocultar comentários" : "Ver comentários"}
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {showComentarios && (
        <div className="border-t bg-gray-50">
          <ComentariosSection 
            reclamacaoId={reclamacao.id}
            isOpen={showComentarios}
            onClose={() => setShowComentarios(false)}
          />
        </div>
      )}
    </div>
  )
}
