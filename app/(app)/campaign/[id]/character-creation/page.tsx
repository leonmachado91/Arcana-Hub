"use client"

import { CharacterCreation } from "@/components/arcana/character-creation"
import { useRouter, useParams } from "next/navigation"

/**
 * Página de criação de personagem
 * Fluxo multi-step de criação da ficha do personagem
 */
export default function CharacterCreationPage() {
    const router = useRouter()
    const params = useParams()
    const campaignId = params.id as string

    // Adapter para o componente CharacterCreation existente
    const handleNavigate = (screen: string) => {
        switch (screen) {
            case "game-room":
                router.push(`/campaign/${campaignId}/play`)
                break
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

    return <CharacterCreation onNavigate={handleNavigate} />
}
