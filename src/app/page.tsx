import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6 text-center">
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 tracking-tight">
          Bem-vindo ao <span className="text-blue-600">Nexo</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          A plataforma inteligente de caronas para servidores. Conecte-se com seus colegas, otimize suas rotas e transforme seu trajeto diário.
        </p>
      </div>
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <Link 
          href="/login" 
          className="px-8 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105"
        >
          Entrar ou Cadastrar
        </Link>
        <button 
          className="px-8 py-3 font-semibold text-blue-600 bg-transparent border-2 border-blue-600 rounded-lg hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
        >
          Saber Mais
        </button>
      </div>
    </main>
  );
}