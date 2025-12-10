"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Plus, Users, Clock, Wifi, WifiOff } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Screen } from "@/lib/types"

interface MainMenuProps {
  onNavigate: (screen: Screen) => void
  userData?: any
}

export function MainMenu({ onNavigate, userData }: MainMenuProps) {
  const onlineCampaigns = [
    { id: 1, name: "A Sombra de Crimson Peak", players: 4, narrator: "Alice", code: "ABC123" },
    { id: 2, name: "Ecos do Abismo", players: 3, narrator: "Bruno", code: "XYZ789" },
  ]

  const offlineCampaigns = [
    { id: 3, name: "Mistérios do Velho Oeste", players: 3, lastPlayed: "1 semana atrás" },
    { id: 4, name: "Crônicas de Avalon", players: 5, lastPlayed: "3 dias atrás" },
  ]

  const myCampaigns = [
    { id: 5, name: "Reino das Sombras", players: 4, role: "Jogador", status: "online", code: "KLM456" },
    { id: 6, name: "Tempestade Arcana", players: 3, role: "Mestre", status: "offline", lastPlayed: "2 dias atrás" },
  ]

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="font-serif text-5xl font-bold text-arcana-text-primary mb-2">ARCANA</h1>
          <p className="text-arcana-text-secondary">Olá, {userData?.username || "Viajante"}</p>
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Button
            onClick={() => onNavigate("campaign-setup")}
            className="h-24 bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold text-lg"
          >
            <Plus className="mr-2 h-6 w-6" />
            Criar Nova Campanha
          </Button>

          <div className="bg-arcana-bg-secondary border border-arcana-border rounded-lg p-4">
            <Label htmlFor="invite-code" className="text-arcana-text-secondary text-sm mb-2 block">
              Entrar com Código
            </Label>
            <div className="flex gap-2">
              <Input
                id="invite-code"
                placeholder="ABC123"
                className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary placeholder:text-arcana-text-muted"
              />
              <Button
                onClick={() => onNavigate("waiting-room")}
                variant="outline"
                className="bg-arcana-bg-tertiary border-arcana-border text-arcana-accent hover:bg-arcana-border"
              >
                Entrar
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="minhas" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-arcana-bg-secondary border border-arcana-border">
            <TabsTrigger value="minhas" className="data-[state=active]:bg-arcana-accent data-[state=active]:text-black">
              Minhas Campanhas
            </TabsTrigger>
            <TabsTrigger value="online" className="data-[state=active]:bg-arcana-accent data-[state=active]:text-black">
              <Wifi className="h-4 w-4 mr-1" />
              Online
            </TabsTrigger>
            <TabsTrigger value="offline" className="data-[state=active]:bg-arcana-accent data-[state=active]:text-black">
              <WifiOff className="h-4 w-4 mr-1" />
              Offline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="minhas" className="mt-6">
            <div className="space-y-3">
              {myCampaigns.map((campaign) => (
                <Card
                  key={campaign.id}
                  className="bg-arcana-bg-secondary border-arcana-border p-4 hover:border-arcana-accent transition-colors cursor-pointer"
                  onClick={() => onNavigate(campaign.status === "online" ? "game-room" : "waiting-room")}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-serif text-xl text-arcana-text-primary">{campaign.name}</h3>
                        <span
                          className={`text-xs px-2 py-0.5 rounded ${campaign.role === "Mestre" ? "bg-arcana-accent text-black" : "bg-arcana-border text-arcana-text-secondary"
                            }`}
                        >
                          {campaign.role}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-arcana-text-secondary">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {campaign.players} jogadores
                        </span>
                        {campaign.status === "online" ? (
                          <span className="text-green-500 font-medium">• Online agora</span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Clock className="h.4 w-4" />
                            {campaign.lastPlayed}
                          </span>
                        )}
                        {campaign.code && <span className="text-arcana-accent font-mono">{campaign.code}</span>}
                      </div>
                    </div>
                    <div
                      className={`w-3 h-3 rounded-full ${campaign.status === "online" ? "bg-green-500 animate-pulse" : "bg-gray-500"
                        }`}
                    />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="online" className="mt-6">
            <div className="space-y-3">
              {onlineCampaigns.map((campaign) => (
                <Card
                  key={campaign.id}
                  className="bg-arcana-bg-secondary border-arcana-border p-4 hover:border-arcana-accent transition-colors cursor-pointer"
                  onClick={() => onNavigate("game-room")}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-serif text-xl text-arcana-text-primary mb-1">{campaign.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-arcana-text-secondary">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {campaign.players} jogadores
                        </span>
                        <span>Narrador: {campaign.narrator}</span>
                        <span className="text-arcana-accent font-mono">{campaign.code}</span>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="offline" className="mt-6">
            <div className="space-y-3">
              {offlineCampaigns.map((campaign) => (
                <Card
                  key={campaign.id}
                  className="bg-arcana-bg-secondary border-arcana-border p-4 hover:border-arcana-accent transition-colors cursor-pointer"
                  onClick={() => onNavigate("waiting-room")}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-serif text-xl text-arcana-text-primary mb-1">{campaign.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-arcana-text-secondary">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {campaign.players} jogadores
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {campaign.lastPlayed}
                        </span>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-gray-500" />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
