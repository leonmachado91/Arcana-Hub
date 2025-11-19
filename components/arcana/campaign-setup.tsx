"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import type { Screen } from "@/app/page"

interface CampaignSetupProps {
  onNavigate: (screen: Screen, data?: any) => void
}

export function CampaignSetup({ onNavigate }: CampaignSetupProps) {
  const [campaignName, setCampaignName] = useState("")

  const handleCreate = () => {
    if (campaignName.trim()) {
      const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase()
      onNavigate("waiting-room", {
        campaign: { name: campaignName, inviteCode, isHost: true },
      })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => onNavigate("main-menu")}
          className="mb-6 text-[#C4B5A0] hover:text-[#FDF6E3]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <div className="text-center mb-8">
          <h2 className="font-serif text-4xl font-bold text-[#FDF6E3] mb-3">Nova Campanha</h2>
          <p className="text-[#C4B5A0]">Dê um nome à sua jornada épica</p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#333333] rounded-lg p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="campaign-name" className="text-[#C4B5A0]">
              Nome da Campanha
            </Label>
            <Input
              id="campaign-name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="Ex: A Sombra de Crimson Peak..."
              className="bg-[#252525] border-[#333333] text-[#FDF6E3] placeholder:text-[#666666]"
            />
          </div>

          <Button
            onClick={handleCreate}
            disabled={!campaignName.trim()}
            className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold"
          >
            Criar Campanha
          </Button>
        </div>
      </div>
    </div>
  )
}
