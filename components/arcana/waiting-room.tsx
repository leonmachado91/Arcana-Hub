"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Copy, Users } from "lucide-react"
import type { Screen } from "@/lib/types"

interface WaitingRoomProps {
  onNavigate: (screen: Screen) => void
  campaignData?: any
}

export function WaitingRoom({ onNavigate, campaignData }: WaitingRoomProps) {
  const inviteCode = campaignData?.inviteCode || "ABC123"
  const isHost = campaignData?.isHost || false

  const mockPlayers = [
    { id: 1, name: "Helena", avatar: "/diverse-woman-portrait.png" },
    { id: 2, name: "Marcus", avatar: "/man.jpg" },
    { id: 3, name: "Luna", avatar: "/young-woman-smiling.png" },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h2 className="font-serif text-4xl font-bold text-arcana-text-primary mb-3">Sala de Espera</h2>
          <p className="text-arcana-text-secondary">{campaignData?.name || "Aguardando jogadores..."}</p>
        </div>

        {/* Invite code */}
        <Card className="bg-arcana-bg-secondary border-arcana-accent p-6 mb-6">
          <div className="text-center">
            <p className="text-arcana-text-secondary text-sm mb-2">Código da Sala</p>
            <div className="flex items-center justify-center gap-3">
              <span className="font-mono text-3xl font-bold text-arcana-accent tracking-widest">{inviteCode}</span>
              <Button
                size="sm"
                variant="outline"
                className="bg-transparent border-arcana-border text-arcana-accent hover:bg-arcana-bg-tertiary"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Players list */}
        <Card className="bg-arcana-bg-secondary border-arcana-border p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-arcana-accent" />
            <h3 className="font-serif text-xl text-arcana-text-primary">Jogadores ({mockPlayers.length}/6)</h3>
          </div>

          <div className="space-y-3">
            {mockPlayers.map((player) => (
              <div key={player.id} className="flex items-center gap-3 p-3 bg-arcana-bg-tertiary rounded-lg">
                <Avatar>
                  <AvatarImage src={player.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{player.name[0]}</AvatarFallback>
                </Avatar>
                <span className="text-arcana-text-primary font-medium">{player.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Action button */}
        {isHost ? (
          <Button
            onClick={() => onNavigate("world-creation")}
            className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold py-6 text-lg"
          >
            Iniciar Criação do Mundo
          </Button>
        ) : (
          <div className="text-center text-arcana-text-secondary">Aguardando o host iniciar...</div>
        )}
      </div>
    </div>
  )
}
