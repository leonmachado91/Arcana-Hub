import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Flame, Droplet, Wind, Mountain, Lock, Target, Heart, TrendingUp, User } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface CharacterSheetProps {
  open: boolean
  onClose: () => void
}

export function CharacterSheet({ open, onClose }: CharacterSheetProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-arcana-bg-secondary border-arcana-accent text-arcana-text-primary max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20 border-2 border-arcana-accent">
              <AvatarImage src="/.jpg?height=80&width=80&query=Lord Blackwood" />
              <AvatarFallback className="bg-arcana-bg-tertiary text-arcana-accent text-2xl font-serif">LB</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <DialogTitle className="font-serif text-3xl text-arcana-text-primary mb-1">Lord Blackwood</DialogTitle>
              <p className="text-arcana-text-secondary mb-2">28 anos</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-500 text-white">Nível 2</Badge>
                <Badge variant="outline" className="border-arcana-accent text-arcana-accent">
                  Progresso: 6/40
                </Badge>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Info */}
          <div>
            <h3 className="font-serif text-xl text-arcana-accent mb-3 flex items-center gap-2">
              <User className="h-5 w-5" />
              Informações Básicas
            </h3>

            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <div className="space-y-3">
                <div>
                  <p className="text-arcana-text-secondary text-xs uppercase tracking-wider mb-1">Descrição Física</p>
                  <p className="text-arcana-text-primary text-sm leading-relaxed">
                    Alto e magro, com cabelos negros e olhos penetrantes. Veste-se com elegância vitoriana impecável,
                    sempre usando um relógio de bolso dourado que pertenceu ao seu avô.
                  </p>
                </div>

                <Separator className="bg-arcana-border" />

                <div>
                  <p className="text-arcana-text-secondary text-xs uppercase tracking-wider mb-1">Traços de Personalidade</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline" className="border-arcana-accent text-arcana-accent">
                      Determinado
                    </Badge>
                    <Badge variant="outline" className="border-arcana-accent text-arcana-accent">
                      Reservado
                    </Badge>
                    <Badge variant="outline" className="border-arcana-accent text-arcana-accent">
                      Culto
                    </Badge>
                    <Badge variant="outline" className="border-arcana-accent text-arcana-accent">
                      Atormentado
                    </Badge>
                  </div>
                </div>

                <Separator className="bg-arcana-border" />

                <div>
                  <p className="text-arcana-text-secondary text-xs uppercase tracking-wider mb-1">História</p>
                  <p className="text-arcana-text-primary text-sm leading-relaxed">
                    Criado longe da mansão da família, Lord Blackwood descobriu sua herança apenas após a morte de seu
                    pai. Desde então, tem sido assombrado por visões e pesadelos sobre o local. Estudioso de ocultismo,
                    ele busca entender e quebrar a maldição que persegue sua linhagem há séculos.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Secret & Objective */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="bg-linear-to-br from-arcana-accent/10 to-transparent border-arcana-accent p-4">
              <div className="flex items-center gap-2 mb-3">
                <Lock className="h-5 w-5 text-arcana-accent" />
                <h3 className="font-serif text-lg text-arcana-text-primary">Segredo</h3>
              </div>
              <p className="text-arcana-text-primary text-sm leading-relaxed">
                Você é o último descendente da família que construiu a mansão. Um antigo pacto demoníaco ainda vincula
                seu sangue ao local, e você pode sentir a presença das entidades esperando por você.
              </p>
            </Card>

            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <Target className="h-5 w-5 text-arcana-accent" />
                <h3 className="font-serif text-lg text-arcana-text-primary">Objetivo Principal</h3>
              </div>
              <p className="text-arcana-text-secondary text-sm leading-relaxed">
                Quebrar o pacto ancestral e libertar sua família da maldição que assombra a mansão há gerações, mesmo
                que isso signifique sacrificar tudo.
              </p>
            </Card>
          </div>

          {/* Elements */}
          <div>
            <h3 className="font-serif text-xl text-arcana-accent mb-3 flex items-center gap-2">
              <Flame className="h-5 w-5" />
              Pontos de Elementos
            </h3>
            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-4 bg-arcana-bg-secondary rounded-lg border border-orange-500/20">
                  <Flame className="h-8 w-8 text-orange-500" />
                  <div>
                    <p className="text-arcana-text-secondary text-xs uppercase tracking-wider">Fogo</p>
                    <p className="text-arcana-text-primary font-bold text-3xl">3</p>
                    <p className="text-arcana-text-secondary text-xs">Ataque / Iniciativa</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-arcana-bg-secondary rounded-lg border border-blue-500/20">
                  <Droplet className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="text-arcana-text-secondary text-xs uppercase tracking-wider">Água</p>
                    <p className="text-arcana-text-primary font-bold text-3xl">1</p>
                    <p className="text-arcana-text-secondary text-xs">Percepção / Intuição</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-arcana-bg-secondary rounded-lg border border-gray-400/20">
                  <Wind className="h-8 w-8 text-gray-400" />
                  <div>
                    <p className="text-arcana-text-secondary text-xs uppercase tracking-wider">Ar</p>
                    <p className="text-arcana-text-primary font-bold text-3xl">2</p>
                    <p className="text-arcana-text-secondary text-xs">Agilidade / Furtividade</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-arcana-bg-secondary rounded-lg border border-green-600/20">
                  <Mountain className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-arcana-text-secondary text-xs uppercase tracking-wider">Terra</p>
                    <p className="text-arcana-text-primary font-bold text-3xl">1</p>
                    <p className="text-arcana-text-secondary text-xs">Resistência / Defesa</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Advantages & Disadvantages */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <h3 className="font-serif text-lg text-arcana-text-primary mb-3">Vantagens</h3>
              <div className="space-y-2">
                <div className="p-2 bg-arcana-bg-secondary rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <p className="text-arcana-accent font-semibold text-sm">Força Bruta</p>
                  </div>
                  <p className="text-arcana-text-secondary text-xs">+1 Fogo. Vantagem em testes de força física.</p>
                </div>
                <div className="p-2 bg-arcana-bg-secondary rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <p className="text-arcana-accent font-semibold text-sm">Carisma</p>
                  </div>
                  <p className="text-arcana-text-secondary text-xs">+1 Fogo. Persuasão e influência social aumentadas.</p>
                </div>
                <div className="p-2 bg-arcana-bg-secondary rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <Wind className="h-4 w-4 text-gray-400" />
                    <p className="text-arcana-accent font-semibold text-sm">Velocidade</p>
                  </div>
                  <p className="text-arcana-text-secondary text-xs">+1 Ar. Movimentação rápida e reflexos apurados.</p>
                </div>
              </div>
            </Card>

            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <h3 className="font-serif text-lg text-arcana-text-primary mb-3">Desvantagens</h3>
              <div className="space-y-2">
                <div className="p-2 bg-arcana-bg-secondary rounded border-l-2 border-red-500">
                  <p className="text-red-400 font-semibold text-sm mb-1">Arrogante</p>
                  <p className="text-arcana-text-secondary text-xs">
                    Dificuldade em aceitar ajuda ou admitir erros. Pode subestimar oponentes.
                  </p>
                </div>
                <div className="p-2 bg-arcana-bg-secondary rounded border-l-2 border-red-500">
                  <p className="text-red-400 font-semibold text-sm mb-1">Impulsivo</p>
                  <p className="text-arcana-text-secondary text-xs">
                    Age sem pensar nas consequências em momentos de pressão emocional.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Progress & States */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-5 w-5 text-arcana-accent" />
                <h3 className="font-serif text-lg text-arcana-text-primary">Trilha de Progresso</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-arcana-text-secondary">6 / 40 traços</span>
                  <span className="text-arcana-accent">Nível 2</span>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-3 flex-1 rounded-full ${i < Math.floor(6 / 4) ? "bg-arcana-accent" : "bg-arcana-border"}`}
                    />
                  ))}
                </div>
                <p className="text-arcana-text-secondary text-xs">Próximo nível em 10 traços (4 traços restantes)</p>
              </div>
            </Card>

            <Card className="bg-arcana-bg-tertiary border-arcana-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <Heart className="h-5 w-5 text-arcana-accent" />
                <h3 className="font-serif text-lg text-arcana-text-primary">Estados Ativos</h3>
              </div>
              <div className="space-y-2">
                <div className="p-2 bg-arcana-bg-secondary rounded border-l-2 border-blue-500">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-blue-400 font-semibold text-sm">Intrigado</p>
                    <Badge variant="outline" className="border-blue-500 text-blue-500 text-xs">
                      Leve
                    </Badge>
                  </div>
                  <p className="text-arcana-text-secondary text-xs">-1 em testes de Ar (percepção)</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
