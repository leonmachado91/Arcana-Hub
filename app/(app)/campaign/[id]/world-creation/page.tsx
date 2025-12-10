"use client"

import { WorldCreation } from "@/components/arcana/world-creation"
import { useRouter, useParams } from "next/navigation"

/**
 * Página de criação colaborativa do mundo
 * Fluxo guiado de definição dos parâmetros do mundo
 */
export default function WorldCreationPage() {
    const router = useRouter()
    const params = useParams()
    const campaignId = params.id as string

    // Adapter para o componente WorldCreation existente
    const handleNavigate = (screen: string) => {
        switch (screen) {
            case "character-creation":
                router.push(`/campaign/${campaignId}/character-creation`)
                break
            case "waiting-room":
                router.push(`/campaign/${campaignId}/waiting-room`)
                break
            case "main-menu":
                router.push("/menu")
                break
            default:
                console.warn(`Navegação não mapeada: ${screen}`)
        }
    }

    return <WorldCreation onNavigate={handleNavigate} />
}
