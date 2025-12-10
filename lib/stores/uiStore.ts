/**
 * Store de UI - gerencia estado global de interface
 * @module uiStore
 */
import { create } from 'zustand'
import type {
    Notification,
    NotificationType,
    ModalsState,
    Toast,
} from '@/lib/types'

interface UIStore {
    // Loading state
    isLoading: boolean
    loadingMessage: string | null

    // Modals
    modals: ModalsState

    // Notifications
    notifications: Notification[]

    // Toasts
    toasts: Toast[]

    // Sidebar/Menu
    isSidebarOpen: boolean
    isMenuOpen: boolean

    // Actions - Loading
    setLoading: (isLoading: boolean, message?: string) => void

    // Actions - Modals
    openModal: (modalName: keyof ModalsState, data?: unknown) => void
    closeModal: (modalName: keyof ModalsState) => void
    closeAllModals: () => void

    // Actions - Notifications
    addNotification: (notification: Omit<Notification, 'id' | 'read' | 'timestamp'>) => void
    dismissNotification: (id: string) => void
    markNotificationAsRead: (id: string) => void
    clearNotifications: () => void

    // Actions - Toasts
    addToast: (toast: Omit<Toast, 'id'>) => void
    dismissToast: (id: string) => void

    // Actions - Sidebar/Menu
    toggleSidebar: () => void
    setSidebarOpen: (isOpen: boolean) => void
    toggleMenu: () => void
    setMenuOpen: (isOpen: boolean) => void
}

const initialModals: ModalsState = {
    test: { isOpen: false },
    combat: { isOpen: false },
    characterSheet: { isOpen: false },
    progress: { isOpen: false },
    states: { isOpen: false },
    npc: { isOpen: false },
    tarotDraw: { isOpen: false },
    confirmLeave: { isOpen: false },
    confirmEndScene: { isOpen: false },
}

/**
 * Store global para gerenciamento de estado da UI
 */
export const useUIStore = create<UIStore>()((set, get) => ({
    // Initial state
    isLoading: false,
    loadingMessage: null,
    modals: initialModals,
    notifications: [],
    toasts: [],
    isSidebarOpen: false,
    isMenuOpen: false,

    // Loading actions
    setLoading: (isLoading, message) => set({
        isLoading,
        loadingMessage: message ?? null
    }),

    // Modal actions
    openModal: (modalName, data) => set((state) => ({
        modals: {
            ...state.modals,
            [modalName]: { isOpen: true, data },
        },
    })),

    closeModal: (modalName) => set((state) => ({
        modals: {
            ...state.modals,
            [modalName]: { isOpen: false, data: undefined },
        },
    })),

    closeAllModals: () => set({ modals: initialModals }),

    // Notification actions
    addNotification: (notification) => {
        const id = `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        const newNotification: Notification = {
            ...notification,
            id,
            read: false,
            timestamp: new Date(),
        }
        set((state) => ({
            notifications: [newNotification, ...state.notifications],
        }))
    },

    dismissNotification: (id) => set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
    })),

    markNotificationAsRead: (id) => set((state) => ({
        notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
        ),
    })),

    clearNotifications: () => set({ notifications: [] }),

    // Toast actions
    addToast: (toast) => {
        const id = `toast-${Date.now()}`
        const newToast: Toast = { ...toast, id }
        set((state) => ({
            toasts: [...state.toasts, newToast],
        }))
        // Auto-dismiss after duration
        const duration = toast.duration ?? 5000
        setTimeout(() => {
            get().dismissToast(id)
        }, duration)
    },

    dismissToast: (id) => set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
    })),

    // Sidebar/Menu actions
    toggleSidebar: () => set((state) => ({
        isSidebarOpen: !state.isSidebarOpen
    })),

    setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),

    toggleMenu: () => set((state) => ({
        isMenuOpen: !state.isMenuOpen
    })),

    setMenuOpen: (isOpen) => set({ isMenuOpen: isOpen }),
}))
