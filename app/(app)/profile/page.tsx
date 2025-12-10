"use client"

import { ProfileSetup } from "@/components/arcana/profile-setup"
import { useRouter } from "next/navigation"

/**
 * Página de edição de perfil
 * Permite ao usuário atualizar seu nome e avatar
 */
export default function ProfilePage() {
    const router = useRouter()

    // Adapter para o componente ProfileSetup existente
    const handleNavigate = (screen: string) => {
        if (screen === "main-menu") {
            router.push("/menu")
        }
    }

    return (
        <div>
            <ProfileSetup onNavigate={handleNavigate} />
        </div>
    )
}
