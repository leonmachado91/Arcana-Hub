"use client"

import { GameRoom } from "@/components/arcana/game-room"
import { useRouter, useParams } from "next/navigation"

/**
 * Página principal da sala de jogo
 * Dashboard central com informações da cena, jogadores e ações
 */
export default function PlayPage() {
    const router = useRouter()
    const params = useParams()
    const campaignId = params.id as string

    // Adapter para o componente GameRoom existente
    const handleNavigate = (screen: string) => {
        switch (screen) {
            case "main-menu":
                router.push("/menu")
                break
            case "character-creation":
                router.push(`/campaign/${campaignId}/character-creation`)
                break
            default:
                console.warn(`Navegação não mapeada: ${screen}`)
        }
    }

    // TODO: Passar dados reais do usuário
    const mockUserData = {
        id: "user-1",
        name: "Jogador",
    }

    return <GameRoom onNavigate={handleNavigate} userData={mockUserData} />
}
