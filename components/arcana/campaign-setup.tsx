"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import type { Screen } from "@/lib/types"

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
          className="mb-6 text-arcana-text-secondary hover:text-arcana-text-primary"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <div className="text-center mb-8">
          <h2 className="font-serif text-4xl font-bold text-arcana-text-primary mb-3">Nova Campanha</h2>
          <p className="text-arcana-text-secondary">Dê um nome à sua jornada épica</p>
        </div>

        <div className="bg-arcana-bg-secondary border border-arcana-border rounded-lg p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="campaign-name" className="text-arcana-text-secondary">
              Nome da Campanha
            </Label>
            <Input
              id="campaign-name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="Ex: A Sombra de Crimson Peak..."
              className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary placeholder:text-arcana-text-muted"
            />
          </div>

          <Button
            onClick={handleCreate}
            disabled={!campaignName.trim()}
            className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
          >
            Criar Campanha
          </Button>
        </div>
      </div>
    </div>
  )
}
