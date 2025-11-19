"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Copy, Users } from "lucide-react"
import type { Screen } from "@/app/page"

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
          <h2 className="font-serif text-4xl font-bold text-[#FDF6E3] mb-3">Sala de Espera</h2>
          <p className="text-[#C4B5A0]">{campaignData?.name || "Aguardando jogadores..."}</p>
        </div>

        {/* Invite code */}
        <Card className="bg-[#1A1A1A] border-[#FFA500] p-6 mb-6">
          <div className="text-center">
            <p className="text-[#C4B5A0] text-sm mb-2">Código da Sala</p>
            <div className="flex items-center justify-center gap-3">
              <span className="font-mono text-3xl font-bold text-[#FFA500] tracking-widest">{inviteCode}</span>
              <Button
                size="sm"
                variant="outline"
                className="bg-transparent border-[#333333] text-[#FFA500] hover:bg-[#252525]"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Players list */}
        <Card className="bg-[#1A1A1A] border-[#333333] p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-5 w-5 text-[#FFA500]" />
            <h3 className="font-serif text-xl text-[#FDF6E3]">Jogadores ({mockPlayers.length}/6)</h3>
          </div>

          <div className="space-y-3">
            {mockPlayers.map((player) => (
              <div key={player.id} className="flex items-center gap-3 p-3 bg-[#252525] rounded-lg">
                <Avatar>
                  <AvatarImage src={player.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{player.name[0]}</AvatarFallback>
                </Avatar>
                <span className="text-[#FDF6E3] font-medium">{player.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Action button */}
        {isHost ? (
          <Button
            onClick={() => onNavigate("world-creation")}
            className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold py-6 text-lg"
          >
            Iniciar Criação do Mundo
          </Button>
        ) : (
          <div className="text-center text-[#C4B5A0]">Aguardando o host iniciar...</div>
        )}
      </div>
    </div>
  )
}
