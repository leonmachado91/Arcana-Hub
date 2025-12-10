"use client"

import { useEffect, useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Wifi, WifiOff, Clock } from "lucide-react"

interface Player {
  id: string
  name: string
  character: string
  isOnline: boolean
  lastSeen?: Date
}

interface PresenceIndicatorProps {
  players: Player[]
}

export function PresenceIndicator({ players }: PresenceIndicatorProps) {
  const [now, setNow] = useState(() => Date.now())
  const onlinePlayers = players.filter((p) => p.isOnline)
  const offlinePlayers = players.filter((p) => !p.isOnline)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000)
    return () => clearInterval(timer)
  }, [])


  return (
    <Card className="bg-[#1A1A1A] border-[#333333] p-4">
      <div className="flex items-center gap-2 mb-3">
        <Wifi className="h-4 w-4 text-[#FFA500]" />
        <h3 className="font-semibold text-[#FDF6E3] text-sm">Jogadores</h3>
        <Badge className="bg-green-500/20 text-green-500 text-xs">{onlinePlayers.length} online</Badge>
      </div>

      <div className="space-y-2">
        {onlinePlayers.map((player) => (
          <div key={player.id} className="flex items-center gap-2">
            <div className="relative">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`/.jpg?height=32&width=32&query=${player.name}`} />
                <AvatarFallback className="text-xs">{player.name[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 rounded-full border-2 border-[#1A1A1A] animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#FDF6E3] truncate">{player.character}</p>
              <p className="text-xs text-[#C4B5A0]">{player.name}</p>
            </div>
            <Wifi className="h-3 w-3 text-green-500" />
          </div>
        ))}

        {offlinePlayers.length > 0 && (
          <div className="pt-2 mt-2 border-t border-[#333333]">
            {offlinePlayers.map((player) => (
              <div key={player.id} className="flex items-center gap-2 opacity-50">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`/.jpg?height=32&width=32&query=${player.name}`} />
                    <AvatarFallback className="text-xs">{player.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-gray-500 rounded-full border-2 border-[#1A1A1A]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#C4B5A0] truncate">{player.character}</p>
                  {player.lastSeen && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#666666]" />
                      <p className="text-xs text-[#666666]">
                        {Math.floor((now - player.lastSeen.getTime()) / 60000)}m atras
                      </p>
                    </div>
                  )}
                </div>
                <WifiOff className="h-3 w-3 text-gray-500" />
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
