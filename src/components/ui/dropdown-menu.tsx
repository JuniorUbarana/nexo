'use client'

import { useState, useEffect, useRef, ReactNode } from 'react'

interface DropdownMenuProps {
  trigger: ReactNode
  children: ReactNode
}

// CORREÇÃO: Usamos 'export function' para garantir que seja uma exportação nomeada.
export function DropdownMenu({ trigger, children }: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [dropdownRef])

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>

      {isOpen && (
        <div 
          className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-xl bg-background border border-border focus:outline-none"
          role="menu" 
          aria-orientation="vertical"
        >
          <div className="py-1" role="none">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

// CORREÇÃO: Usamos 'export function' aqui também.
export function DropdownMenuItem({ children }: { children: ReactNode }) {
  return (
    <div className="block px-4 py-2 text-sm text-foreground hover:bg-foreground/10" role="menuitem">
      {children}
    </div>
  )
}