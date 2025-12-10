"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera } from "lucide-react"
import type { Screen } from "@/lib/types"

interface ProfileSetupProps {
  onNavigate: (screen: Screen, data?: any) => void
}

export function ProfileSetup({ onNavigate }: ProfileSetupProps) {
  const [username, setUsername] = useState("")
  const [avatarPreview, setAvatarPreview] = useState<string>()

  const handleSubmit = () => {
    if (username.trim()) {
      onNavigate("main-menu", { user: { username, avatar: avatarPreview } })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="font-serif text-4xl font-bold text-arcana-text-primary mb-3">Bem-vindo</h2>
          <p className="text-arcana-text-secondary">Como deseja ser chamado nesta jornada?</p>
        </div>

        <div className="bg-arcana-bg-secondary border border-arcana-border rounded-lg p-6 space-y-6">
          {/* Avatar upload */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-arcana-bg-tertiary border-2 border-arcana-accent flex items-center justify-center overflow-hidden">
                {avatarPreview ? (
                  <img src={avatarPreview || "/placeholder.svg"} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-8 h-8 text-arcana-text-muted" />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                aria-label="Upload de avatar"
                id="avatar-upload"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    const reader = new FileReader()
                    reader.onloadend = () => setAvatarPreview(reader.result as string)
                    reader.readAsDataURL(file)
                  }
                }}
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById("avatar-upload")?.click()}
              className="bg-transparent border-arcana-border text-arcana-accent hover:bg-arcana-bg-tertiary"
            >
              Escolher Foto de Perfil
            </Button>
          </div>

          {/* Username input */}
          <div className="space-y-2">
            <Label htmlFor="username" className="text-arcana-text-secondary">
              Nome do Jogador
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite seu nome..."
              className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary placeholder:text-arcana-text-muted"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!username.trim()}
            className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold"
          >
            Jogar
          </Button>
        </div>
      </div>
    </div>
  )
}
