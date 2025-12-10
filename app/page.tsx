import { redirect } from "next/navigation"

/**
 * Página raiz - Redireciona para login ou menu dependendo do estado de autenticação
 * 
 * TODO: Implementar verificação real de sessão
 * Por enquanto, sempre redireciona para /login
 */
export default function Home() {
  // TODO: Verificar se usuário está autenticado
  // const session = await getServerSession()
  // if (session) {
  //   redirect('/menu')
  // }

  redirect('/login')
}
