"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Camera } from "lucide-react"

interface BasicInfoFormProps {
    name: string
    age: string
    description: string
    imageUrl?: string
    onChange: (field: 'name' | 'age' | 'description', value: string) => void
    onImageUpload?: () => void
    onContinue: () => void
}

/**
 * Step 2: Formulário de informações básicas do personagem
 */
export function BasicInfoForm({
    name,
    age,
    description,
    imageUrl,
    onChange,
    onImageUpload,
    onContinue,
}: BasicInfoFormProps) {
    return (
        <div>
            <div className="text-center mb-6 sm:mb-8">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-arcana-text-primary mb-3">
                    Informações Básicas
                </h2>
            </div>

            <Card className="bg-arcana-bg-secondary border-arcana-border p-4 sm:p-6 space-y-5 sm:space-y-6">
                {/* Avatar */}
                <div className="flex flex-col items-center gap-3 sm:gap-4">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-arcana-bg-tertiary border-2 border-arcana-accent flex items-center justify-center overflow-hidden">
                        {imageUrl ? (
                            <img src={imageUrl} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            <Camera className="w-7 h-7 sm:w-8 sm:h-8 text-arcana-text-muted" />
                        )}
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={onImageUpload}
                        className="bg-transparent border-arcana-border text-arcana-accent h-10"
                    >
                        Adicionar Foto
                    </Button>
                </div>

                {/* Nome */}
                <div className="space-y-2">
                    <Label className="text-arcana-text-secondary text-sm sm:text-base">
                        Nome do Personagem
                    </Label>
                    <Input
                        value={name}
                        onChange={(e) => onChange('name', e.target.value)}
                        className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12 text-base"
                    />
                </div>

                {/* Idade */}
                <div className="space-y-2">
                    <Label className="text-arcana-text-secondary text-sm sm:text-base">Idade</Label>
                    <Input
                        type="number"
                        value={age}
                        onChange={(e) => onChange('age', e.target.value)}
                        className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary h-12 text-base"
                    />
                </div>

                {/* Descrição Física */}
                <div className="space-y-2">
                    <Label className="text-arcana-text-secondary text-sm sm:text-base">
                        Descrição Física
                    </Label>
                    <Textarea
                        value={description}
                        onChange={(e) => onChange('description', e.target.value)}
                        className="bg-arcana-bg-tertiary border-arcana-border text-arcana-text-primary min-h-[100px] text-base"
                    />
                </div>

                <Button
                    onClick={onContinue}
                    className="w-full bg-gradient-arcana text-black font-semibold h-12 text-base"
                >
                    Continuar
                </Button>
            </Card>
        </div>
    )
}
