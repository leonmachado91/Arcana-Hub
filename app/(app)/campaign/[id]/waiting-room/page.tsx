"use client"

import { WaitingRoom } from "@/components/arcana/waiting-room"
import { useRouter, useParams } from "next/navigation"

/**
 * Página da sala de espera de uma campanha
 * Exibe jogadores conectados e permite iniciar a criação do mundo
 */
export default function WaitingRoomPage() {
    const router = useRouter()
    const params = useParams()
    const campaignId = params.id as string

    // Adapter para o componente WaitingRoom existente
    const handleNavigate = (screen: string) => {
        switch (screen) {
            case "world-creation":
                router.push(`/campaign/${campaignId}/world-creation`)
                break
            case "main-menu":
                router.push("/menu")
                break
            default:
                console.warn(`Navegação não mapeada: ${screen}`)
        }
    }

    // TODO: Buscar dados reais da campanha
    const mockCampaignData = {
        id: campaignId,
        name: "Campanha de Teste",
        inviteCode: "ABC123",
    }

    return (
        <WaitingRoom
            onNavigate={handleNavigate}
            campaignData={mockCampaignData}
        />
    )
}
