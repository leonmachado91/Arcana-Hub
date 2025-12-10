/**
 * Tipos relacionados à interface do usuário
 * @module ui.types
 */

/**
 * Telas da aplicação (para navegação)
 * @deprecated Usar App Router em vez de navegação manual
 */
export type Screen =
    | 'landing'
    | 'profile-setup'
    | 'main-menu'
    | 'campaign-setup'
    | 'waiting-room'
    | 'world-creation'
    | 'character-creation'
    | 'game-room'

/**
 * Estado de um modal
 */
export interface ModalState {
    isOpen: boolean
    data?: unknown
}

/**
 * Estados de múltiplos modais
 */
export interface ModalsState {
    test: ModalState
    combat: ModalState
    characterSheet: ModalState
    progress: ModalState
    states: ModalState
    npc: ModalState
    tarotDraw: ModalState
    confirmLeave: ModalState
    confirmEndScene: ModalState
}

/**
 * Tipo de notificação
 */
export type NotificationType =
    | 'info'
    | 'success'
    | 'warning'
    | 'error'
    | 'scene'
    | 'turn'
    | 'test'
    | 'combat'

/**
 * Notificação do sistema
 */
export interface Notification {
    id: string
    type: NotificationType
    title: string
    message: string
    urgent: boolean
    read: boolean
    timestamp: Date
}

/**
 * Estado de loading
 */
export interface LoadingState {
    isLoading: boolean
    message?: string
}

/**
 * Estado da UI global
 */
export interface UIState {
    // Loading states
    isLoading: boolean
    loadingMessage: string | null

    // Modais
    modals: ModalsState

    // Notificações
    notifications: Notification[]

    // Sidebar/Menu
    isSidebarOpen: boolean
    isMenuOpen: boolean

    // Tema (futuro)
    theme: 'dark' | 'light'
}

/**
 * Toast notification
 */
export interface Toast {
    id: string
    title?: string
    description: string
    variant?: 'default' | 'destructive'
    duration?: number
}

/**
 * Opções de confirmação para dialogs
 */
export interface ConfirmDialogOptions {
    title: string
    description: string
    confirmText?: string
    cancelText?: string
    destructive?: boolean
    onConfirm: () => void
    onCancel?: () => void
}
