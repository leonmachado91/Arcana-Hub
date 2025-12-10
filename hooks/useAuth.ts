/**
 * Hook de autenticação - gerencia estado de auth e sessão
 * @module useAuth
 */
"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUserStore } from '@/lib/stores'
import * as authService from '@/lib/services/authService'
import type { ProfileFormData } from '@/lib/types'

/**
 * Hook para gerenciamento de autenticação
 * 
 * @example
 * const { user, isAuthenticated, isLoading, login, logout } = useAuth()
 */
export function useAuth() {
    const router = useRouter()
    const {
        user,
        isAuthenticated,
        isLoading,
        error,
        setUser,
        setLoading,
        setError,
        setProfile,
        logout: clearUser,
    } = useUserStore()

    // Inicializar sessão ao montar
    useEffect(() => {
        const initAuth = async () => {
            try {
                setLoading(true)
                const currentUser = await authService.getCurrentUser()
                setUser(currentUser)
            } catch (err) {
                console.error('Erro ao verificar sessão:', err)
                setUser(null)
            }
        }

        initAuth()

        // Listener para mudanças de auth
        const { data: { subscription } } = authService.onAuthStateChange((user) => {
            setUser(user)
        })

        return () => {
            subscription.unsubscribe()
        }
    }, [setUser, setLoading])

    /**
     * Login com email e senha
     */
    const login = async (email: string, password: string) => {
        try {
            setLoading(true)
            setError(null)
            await authService.signIn(email, password)
            const user = await authService.getCurrentUser()
            setUser(user)
            router.push('/menu')
        } catch (err: any) {
            setError(err.message || 'Erro ao fazer login')
            throw err
        }
    }

    /**
     * Cadastro com email e senha
     */
    const signUp = async (email: string, password: string) => {
        try {
            setLoading(true)
            setError(null)
            await authService.signUp(email, password)
            // Após cadastro, fazer login automático
            await login(email, password)
        } catch (err: any) {
            setError(err.message || 'Erro ao criar conta')
            throw err
        }
    }

    /**
     * Logout
     */
    const logout = async () => {
        try {
            setLoading(true)
            await authService.signOut()
            clearUser()
            router.push('/login')
        } catch (err: any) {
            setError(err.message || 'Erro ao fazer logout')
            throw err
        }
    }

    /**
     * Atualizar perfil do usuário
     */
    const updateProfile = async (data: ProfileFormData) => {
        if (!user) throw new Error('Usuário não autenticado')

        try {
            setLoading(true)
            const updatedProfile = await authService.updateProfile(user.id, data)
            setProfile(updatedProfile)
        } catch (err: any) {
            setError(err.message || 'Erro ao atualizar perfil')
            throw err
        } finally {
            setLoading(false)
        }
    }

    return {
        user,
        isAuthenticated,
        isLoading,
        error,
        login,
        signUp,
        logout,
        updateProfile,
    }
}
