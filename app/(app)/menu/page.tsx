"use client"

import { MainMenu } from "@/components/arcana/main-menu"
import { useRouter } from "next/navigation"

/**
 * Página do Menu Principal
 * Lista campanhas do usuário e permite criar/entrar em campanhas
 */
export default function MenuPage() {
    const router = useRouter()

    // Adapter para o componente MainMenu existente
    const handleNavigate = (screen: string, data?: any) => {
        switch (screen) {
            case "campaign-setup":
                router.push("/campaign/new")
                break
            case "waiting-room":
                // TODO: Usar ID real da campanha
                router.push("/campaign/1/waiting-room")
                break
            case "game-room":
                // TODO: Usar ID real da campanha
                router.push("/campaign/1/play")
                break
            case "profile-setup":
                router.push("/profile")
                break
            default:
                console.warn(`Navegação não mapeada: ${screen}`)
        }
    }

    // TODO: Passar dados reais do usuário
    const mockUserData = {
        name: "Jogador",
        avatar: null,
    }

    return <MainMenu onNavigate={handleNavigate} userData={mockUserData} />
}
