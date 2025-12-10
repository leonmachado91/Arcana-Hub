"use client"

import { LandingPage } from "@/components/arcana/landing-page"
import { ProfileSetup } from "@/components/arcana/profile-setup"
import { useState } from "react"
import { useRouter } from "next/navigation"

/**
 * Página de Login/Onboarding
 * Combina LandingPage e ProfileSetup em um fluxo único
 * Após o login/cadastro, redireciona para /menu
 */
export default function LoginPage() {
    const [step, setStep] = useState<"landing" | "profile">("landing")
    const router = useRouter()

    const handleLandingComplete = () => {
        setStep("profile")
    }

    const handleProfileComplete = () => {
        // Após configurar perfil, ir para o menu principal
        router.push("/menu")
    }

    // Adapter para o componente LandingPage existente
    const handleLandingNavigate = (screen: string) => {
        if (screen === "profile-setup") {
            handleLandingComplete()
        }
    }

    // Adapter para o componente ProfileSetup existente
    const handleProfileNavigate = (screen: string) => {
        if (screen === "main-menu") {
            handleProfileComplete()
        }
    }

    return (
        <>
            {step === "landing" && (
                <LandingPage onNavigate={handleLandingNavigate} />
            )}
            {step === "profile" && (
                <ProfileSetup onNavigate={handleProfileNavigate} />
            )}
        </>
    )
}
