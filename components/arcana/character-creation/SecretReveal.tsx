"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock } from "lucide-react"

interface SecretRevealProps {
    secret: string
    onContinue: () => void
}

/**
 * Step 1: Revelação do segredo atribuído ao personagem
 */
export function SecretReveal({ secret, onContinue }: SecretRevealProps) {
    return (
        <div>
            <div className="text-center mb-6 sm:mb-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">
                    Seu Segredo
                </h2>
            </div>

            <Card className="bg-linear-to-br from-arcana-accent/10 to-transparent border-arcana-accent p-6 sm:p-8 mb-6">
                <Lock className="h-8 w-8 sm:h-10 sm:w-10 text-arcana-accent mx-auto mb-4" />
                <p className="text-arcana-text-primary text-base sm:text-lg text-center leading-relaxed">
                    {secret}
                </p>
            </Card>

            <Button
                onClick={onContinue}
                className="w-full bg-gradient-arcana hover:bg-gradient-arcana-hover text-black font-semibold h-12 sm:h-auto text-base"
            >
                Criar Personagem
            </Button>
        </div>
    )
}
