"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera } from "lucide-react"
import type { Screen } from "@/app/page"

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
          <h2 className="font-serif text-4xl font-bold text-[#FDF6E3] mb-3">Bem-vindo</h2>
          <p className="text-[#C4B5A0]">Como deseja ser chamado nesta jornada?</p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#333333] rounded-lg p-6 space-y-6">
          {/* Avatar upload */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-[#252525] border-2 border-[#FFA500] flex items-center justify-center overflow-hidden">
                {avatarPreview ? (
                  <img src={avatarPreview || "/placeholder.svg"} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-8 h-8 text-[#666666]" />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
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
              className="bg-transparent border-[#333333] text-[#FFA500] hover:bg-[#252525]"
            >
              Escolher Foto de Perfil
            </Button>
          </div>

          {/* Username input */}
          <div className="space-y-2">
            <Label htmlFor="username" className="text-[#C4B5A0]">
              Nome do Jogador
            </Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite seu nome..."
              className="bg-[#252525] border-[#333333] text-[#FDF6E3] placeholder:text-[#666666]"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!username.trim()}
            className="w-full bg-gradient-to-r from-[#FFA500] to-[#E69500] hover:from-[#E69500] hover:to-[#CC8400] text-black font-semibold"
          >
            Jogar
          </Button>
        </div>
      </div>
    </div>
  )
}
