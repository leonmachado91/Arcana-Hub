"use client"

import { CampaignSetup } from "@/components/arcana/campaign-setup"
import { useRouter } from "next/navigation"

/**
 * Página de criação de nova campanha
 */
export default function NewCampaignPage() {
    const router = useRouter()

    // Adapter para o componente CampaignSetup existente
    const handleNavigate = (screen: string, data?: any) => {
        switch (screen) {
            case "waiting-room":
                // TODO: Usar ID real da campanha criada
                router.push("/campaign/1/waiting-room")
                break
            case "main-menu":
                router.push("/menu")
                break
            default:
                console.warn(`Navegação não mapeada: ${screen}`)
        }
    }

    return <CampaignSetup onNavigate={handleNavigate} />
}
