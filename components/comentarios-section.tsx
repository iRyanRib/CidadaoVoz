"use client"

import { useState, useEffect } from "react"
import { MessageCircle, Send, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

interface Comentario {
  id: string
  reclamacao_id: string
  user_id: string | null
  nome_usuario: string | null
  comentario: string
  created_at: string
}

interface ComentariosSectionProps {
  reclamacaoId: string
  isOpen: boolean
  onClose: () => void
}

export function ComentariosSection({ reclamacaoId, isOpen, onClose }: ComentariosSectionProps) {
  const [comentarios, setComentarios] = useState<Comentario[]>([])
  const [novoComentario, setNovoComentario] = useState("")
  const [nomeUsuario, setNomeUsuario] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      fetchComentarios()
    }
  }, [isOpen, reclamacaoId])

  const fetchComentarios = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/reclamacoes/${reclamacaoId}/comentarios`)
      if (response.ok) {
        const data = await response.json()
        setComentarios(data)
      }
    } catch (error) {
      console.error("Erro ao buscar comentários:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmitComentario = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!novoComentario.trim()) return

    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/reclamacoes/${reclamacaoId}/comentarios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          comentario: novoComentario.trim(),
          nome_usuario: nomeUsuario.trim() || null,
        }),
      })

      if (response.ok) {
        const novoComentarioData = await response.json()
        setComentarios([...comentarios, novoComentarioData])
        setNovoComentario("")
        // Manter o nome do usuário para próximos comentários
      }
    } catch (error) {
      console.error("Erro ao enviar comentário:", error)
    } finally {
      setIsSubmitting(false)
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

  if (!isOpen) return null

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 text-lg font-semibold text-gray-800 mb-4">
        <MessageCircle className="h-5 w-5 text-blue-600" />
        Comentários ({comentarios.length})
      </div>
      <div className="space-y-4">
        {/* Lista de comentários */}
        {isLoading ? (
          <div className="text-center py-4 text-gray-500">Carregando comentários...</div>
        ) : comentarios.length === 0 ? (
          <div className="text-center py-4 text-gray-500">
            Seja o primeiro a comentar nesta reclamação!
          </div>
        ) : (
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {comentarios.map((comentario) => (
              <div key={comentario.id} className="border-l-2 border-gray-200 pl-4 py-2">
                <div className="flex items-center gap-2 mb-1">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="font-medium text-sm text-gray-700">
                    {comentario.nome_usuario || "Anônimo"}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(comentario.created_at)}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">{comentario.comentario}</p>
              </div>
            ))}
          </div>
        )}

        {/* Formulário para novo comentário */}
        <form onSubmit={handleSubmitComentario} className="space-y-3 border-t pt-4 mt-4">
          <Input
            placeholder="Seu nome (opcional)"
            value={nomeUsuario}
            onChange={(e) => setNomeUsuario(e.target.value)}
            className="text-sm"
          />
          <div className="flex gap-2">
            <Textarea
              placeholder="Escreva seu comentário..."
              value={novoComentario}
              onChange={(e) => setNovoComentario(e.target.value)}
              className="flex-1 min-h-[80px] text-sm"
              disabled={isSubmitting}
            />
            <Button 
              type="submit" 
              disabled={!novoComentario.trim() || isSubmitting}
              className="self-end bg-blue-600 hover:bg-blue-700"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
