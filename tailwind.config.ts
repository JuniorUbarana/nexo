import type { Config } from "tailwindcss";

const config: Config = {
  // Habilita o modo escuro baseado em uma classe no elemento HTML
  darkMode: "class",
  
  // Define os caminhos onde o Tailwind CSS deve procurar por classes
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  
  // Seção para estender ou customizar o tema padrão do Tailwind
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  
  // Seção para adicionar plugins do Tailwind, se necessário
  plugins: [],
};

export default config;