"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Zap } from "lucide-react"

interface TarotDrawModalProps {
  open: boolean
  onClose: () => void
  onCardsDrawn: (cards: { verb: string; theme: string; adjective: string; emotion: string }) => void
}

const TAROT_DECKS = {
  verb: ["Descobrir", "Destruir", "Proteger", "Enganar", "Revelar", "Conquistar", "Fugir", "Transformar"],
  theme: ["Traição", "Redenção", "Amor", "Vingança", "Mistério", "Sacrifício", "Ambição", "Lealdade"],
  adjective: ["Sombrio", "Luminoso", "Decadente", "Sublime", "Caótico", "Sereno", "Proibido", "Sagrado"],
  emotion: ["Medo", "Esperança", "Desespero", "Paixão", "Melancolia", "Fúria", "Serenidade", "Dúvida"],
}

export function TarotDrawModal({ open, onClose, onCardsDrawn }: TarotDrawModalProps) {
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawnCards, setDrawnCards] = useState<{
    verb: string
    theme: string
    adjective: string
    emotion: string
  } | null>(null)
  const [currentDeck, setCurrentDeck] = useState<"verb" | "theme" | "adjective" | "emotion" | null>(null)

  const handleDraw = () => {
    setIsDrawing(true)
    setCurrentDeck("verb")

    const delays = [0, 800, 1600, 2400]
    const decks: Array<"verb" | "theme" | "adjective" | "emotion"> = ["verb", "theme", "adjective", "emotion"]

    const selectedCards = {
      verb: TAROT_DECKS.verb[Math.floor(Math.random() * TAROT_DECKS.verb.length)],
      theme: TAROT_DECKS.theme[Math.floor(Math.random() * TAROT_DECKS.theme.length)],
      adjective: TAROT_DECKS.adjective[Math.floor(Math.random() * TAROT_DECKS.adjective.length)],
      emotion: TAROT_DECKS.emotion[Math.floor(Math.random() * TAROT_DECKS.emotion.length)],
    }

    decks.forEach((deck, index) => {
      setTimeout(() => {
        setCurrentDeck(deck)
      }, delays[index])
    })

    setTimeout(() => {
      setDrawnCards(selectedCards)
      setIsDrawing(false)
      setCurrentDeck(null)
    }, 3200)
  }

  const handleConfirm = () => {
    if (drawnCards) {
      onCardsDrawn(drawnCards)
      onClose()
      setDrawnCards(null)
    }
  }

  const handleCancel = () => {
    onClose()
    setDrawnCards(null)
    setIsDrawing(false)
    setCurrentDeck(null)
  }

  return (
    <Dialog open={open} onOpenChange={handleCancel}>
      <DialogContent className="bg-[#0A0A0A] border-[#FFA500] max-w-2xl">
        <div className="p-6">
          <div className="text-center mb-8">
            <Sparkles className="h-12 w-12 text-[#FFA500] mx-auto mb-4" />
            <h2 className="font-serif text-3xl font-bold text-[#FDF6E3] mb-2">Tirar as Cartas do Tarô</h2>
            <p className="text-[#C4B5A0]">As cartas definirão a direção narrativa desta cena</p>
          </div>

          {!isDrawing && !drawnCards && (
            <div className="text-center">
              <Card className="bg-[#1A1A1A] border-[#333333] p-8 mb-6">
                <Zap className="h-16 w-16 text-[#666666] mx-auto mb-4" />
                <p className="text-[#C4B5A0]">Quatro cartas serão sorteadas de baralhos diferentes</p>
              </Card>

              <Button
                onClick={handleDraw}
                className="bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold px-12 py-6 text-lg"
              >
                <Sparkles className="h-5 w-5 mr-2" />
                Sortear Cartas
              </Button>
            </div>
          )}

          {isDrawing && (
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] border-[#FFA500] p-8 text-center">
                <div className="relative mb-4">
                  <Zap className="h-16 w-16 text-[#FFA500] mx-auto animate-bounce" />
                  <div className="absolute inset-0 blur-xl bg-[#FFA500]/30 rounded-full" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#FDF6E3] mb-2">Sorteando...</h3>
                <p className="text-[#C4B5A0] capitalize">{currentDeck ? `Baralho: ${currentDeck}` : "Preparando..."}</p>
              </Card>

              <div className="grid grid-cols-4 gap-3">
                {(["verb", "theme", "adjective", "emotion"] as const).map((deck, index) => (
                  <Card
                    key={deck}
                    className={`p-4 text-center transition-all duration-500 ${
                      currentDeck === deck
                        ? "bg-[#FFA500]/20 border-[#FFA500] ring-2 ring-[#FFA500]/50 animate-pulse scale-110"
                        : "bg-[#1A1A1A] border-[#333333] opacity-50"
                    }`}
                  >
                    <p className="text-[#C4B5A0] text-xs uppercase mb-1">{deck}</p>
                    <div className="h-6 flex items-center justify-center">
                      <div className="w-8 h-8 rounded bg-[#252525] animate-pulse" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {drawnCards && !isDrawing && (
            <div className="space-y-6 animate-in fade-in zoom-in duration-700">
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(drawnCards).map(([type, word], index) => (
                  <Card
                    key={type}
                    className="bg-gradient-to-br from-[#FFA500]/20 to-transparent border-[#FFA500] p-6 text-center animate-in slide-in-from-bottom duration-500"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <p className="text-[#FFA500] text-xs font-semibold uppercase tracking-wider mb-2">{type}</p>
                    <p className="text-[#FDF6E3] font-serif font-bold text-2xl">{word}</p>
                  </Card>
                ))}
              </div>

              <Card className="bg-[#252525] border-[#FFA500]/30 p-4">
                <p className="text-[#FDF6E3] text-center text-lg italic">
                  "<span className="text-[#FFA500] font-semibold">{drawnCards.verb}</span> o{" "}
                  <span className="text-[#FFA500] font-semibold">{drawnCards.theme}</span> de forma{" "}
                  <span className="text-[#FFA500] font-semibold">{drawnCards.adjective}</span>, com{" "}
                  <span className="text-[#FFA500] font-semibold">{drawnCards.emotion}</span>"
                </p>
              </Card>

              <div className="flex gap-3">
                <Button
                  onClick={handleDraw}
                  variant="outline"
                  className="flex-1 bg-transparent border-[#333333] text-[#C4B5A0] hover:border-[#FFA500]"
                >
                  Sortear Novamente
                </Button>
                <Button
                  onClick={handleConfirm}
                  className="flex-1 bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold"
                >
                  Confirmar Cartas
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
