// src/components/auth/logout-button.tsx
import { logout } from '@/app/auth/actions'

export function LogoutButton() {
  return (
    <form action={logout}>
      <button 
        type="submit"
        className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
      >
        Sair
      </button>
    </form>
  )
}