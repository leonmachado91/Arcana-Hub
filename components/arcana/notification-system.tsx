"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, X, TrendingUp, Swords, AlertCircle, User, Sparkles, Clock } from "lucide-react"

type NotificationType = "progress" | "combat" | "state" | "test" | "scene" | "system"

interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: Date
  read: boolean
  urgent?: boolean
}

interface NotificationSystemProps {
  notifications: Notification[]
  onDismiss: (id: string) => void
  onMarkRead: (id: string) => void
}

const iconMap = {
  progress: TrendingUp,
  combat: Swords,
  state: AlertCircle,
  test: User,
  scene: Sparkles,
  system: Bell,
}

const colorMap = {
  progress: "text-green-500 border-green-500/30 bg-green-500/10",
  combat: "text-red-500 border-red-500/30 bg-red-500/10",
  state: "text-yellow-500 border-yellow-500/30 bg-yellow-500/10",
  test: "text-blue-500 border-blue-500/30 bg-blue-500/10",
  scene: "text-[#FFA500] border-[#FFA500]/30 bg-[#FFA500]/10",
  system: "text-gray-400 border-gray-400/30 bg-gray-400/10",
}

const initialNotifications: Notification[] = (() => {
  const now = Date.now()

  return [
    {
      id: "1",
      type: "scene",
      title: "Nova Cena Iniciada",
      message: "Helena iniciou a Cena 2. Aguarde sua vez de narrar.",
      timestamp: new Date(now),
      read: false,
      urgent: true,
    },
    {
      id: "2",
      type: "progress",
      title: "Progresso Ganho",
      message: "Lord Blackwood ganhou +2 de progresso (Perigoso).",
      timestamp: new Date(now - 120000),
      read: false,
    },
    {
      id: "3",
      type: "state",
      title: "Teste de ProgressÃ‡Å“o",
      message: "Seu estado 'Ferida' requer um teste apÃ‡Ã¼s 3 turnos.",
      timestamp: new Date(now - 300000),
      read: true,
    },
  ]
})()

export function NotificationSystem({ notifications, onDismiss, onMarkRead }: NotificationSystemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <>
      {/* Notification Bell Button */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          size="icon"
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#1A1A1A] border-[#333333] text-[#FFA500] relative"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white h-5 w-5 flex items-center justify-center p-0 text-xs">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Notification Panel */}
      {isOpen && (
        <Card className="fixed top-16 right-4 z-50 bg-[#1A1A1A] border-[#333333] w-80 max-h-[500px] overflow-y-auto">
          <div className="sticky top-0 bg-[#1A1A1A] border-b border-[#333333] p-4 flex items-center justify-between">
            <h3 className="font-semibold text-[#FDF6E3]">NotificaÃ§Ãµes</h3>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="h-6 w-6 text-[#C4B5A0] hover:text-[#FDF6E3]"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-2 space-y-2">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-[#C4B5A0]">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Nenhuma notificaÃ§Ã£o</p>
              </div>
            ) : (
              notifications.map((notification) => {
                const Icon = iconMap[notification.type]
                const colorClass = colorMap[notification.type]

                return (
                  <Card
                    key={notification.id}
                    className={`p-3 border ${notification.read ? "bg-[#1A1A1A] border-[#333333]" : `${colorClass} border`} ${notification.urgent ? "animate-pulse" : ""}`}
                    onClick={() => !notification.read && onMarkRead(notification.id)}
                  >
                    <div className="flex items-start gap-2">
                      <Icon className={`h-4 w-4 mt-0.5 ${notification.read ? "text-[#666666]" : ""}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p
                            className={`text-sm font-semibold ${notification.read ? "text-[#C4B5A0]" : "text-[#FDF6E3]"}`}
                          >
                            {notification.title}
                          </p>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDismiss(notification.id)
                            }}
                            className="h-4 w-4 text-[#666666] hover:text-[#FDF6E3]"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className={`text-xs ${notification.read ? "text-[#666666]" : "text-[#C4B5A0]"}`}>
                          {notification.message}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3 text-[#666666]" />
                          <span className="text-xs text-[#666666]">
                            {new Date(notification.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              })
            )}
          </div>
        </Card>
      )}

      {/* Toast Notifications for Urgent Messages */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
        {notifications
          .filter((n) => n.urgent && !n.read)
          .slice(0, 3)
          .map((notification) => {
            const Icon = iconMap[notification.type]
            const colorClass = colorMap[notification.type]

            return (
              <Card
                key={notification.id}
                className={`p-4 border ${colorClass} border animate-in slide-in-from-right duration-300`}
              >
                <div className="flex items-start gap-3">
                  <Icon className="h-5 w-5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#FDF6E3] mb-1">{notification.title}</p>
                    <p className="text-xs text-[#C4B5A0]">{notification.message}</p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onMarkRead(notification.id)}
                    className="h-6 w-6 text-[#C4B5A0] hover:text-[#FDF6E3]"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            )
          })}
      </div>
    </>
  )
}

// Hook for managing notifications
export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    }
    setNotifications((prev) => [newNotification, ...prev])
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  return {
    notifications,
    addNotification,
    dismissNotification,
    markAsRead,
  }
}
