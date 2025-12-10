/**
 * Layout para rotas de autenticação (públicas)
 * Este layout é usado para páginas de login/signup onde o usuário não está autenticado
 */
export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-arcana-bg-primary">
            {children}
        </div>
    )
}
