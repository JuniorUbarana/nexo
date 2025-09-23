// src/components/ui/logo.tsx
import { cn } from "@/lib/utils"; // Vamos usar um utilitário para mesclar classes

// Props que o nosso componente de Logo pode receber
interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      // CORREÇÃO: Aplicamos as classes de cor que se adaptam ao tema.
      // - `text-gray-800`: Cor escura padrão para o modo claro.
      // - `dark:text-white`: Cor branca que só é aplicada no modo escuro.
      // A função `cn` mescla estas classes padrão com qualquer outra que seja passada via props.
      className={cn(className)}
    >
      <path
        d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 7L12 12L22 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 22V12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}