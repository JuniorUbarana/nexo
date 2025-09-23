// src/components/auth/logout-button.tsx
import { logout } from '@/app/auth/actions'

export function LogoutButton() {
  return (
    <form action={logout} className="w-full">
      <button 
        type="submit"
        // Estilo simplificado para parecer um item de menu
        className="w-full text-left text-red-500 font-medium"
      >
        Sair
      </button>
    </form>
  )
}