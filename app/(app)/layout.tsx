"use client"

import { useRouter } from "next/navigation"

/**
 * Layout para rotas protegidas da aplicação
 * Este layout requer autenticação e fornece a estrutura comum (navbar, etc)
 * 
 * TODO: Adicionar verificação de autenticação real com Supabase
 * TODO: Adicionar navbar/sidebar quando necessário
 */
export default function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // TODO: Implementar verificação de sessão real
    // const { user, isLoading } = useAuth()
    // const router = useRouter()
    // 
    // useEffect(() => {
    //   if (!isLoading && !user) {
    //     router.push('/login')
    //   }
    // }, [user, isLoading, router])

    return (
        <div className="min-h-screen bg-arcana-bg-primary">
            {children}
        </div>
    )
}
