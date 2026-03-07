// import { CircleIcon } from "@phosphor-icons/react/dist/ssr"

import Title from "@/component/Title";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1C181C]">
      {/* Card */}
      <main className="flex bg-[#1B1C22] border border-gray-700 rounded-2xl shadow-2xl shadow-[#FA8938]/9 overflow-hidden max-w-4xl w-full">
        {/* Esquerda */}
        <section className="flex flex-col items-center p-10 w-1/2">
          {/* Titulo */}
          <div className="text-center mb-8">
            
            <Title size="3xl" color="text-white flex gap-2"> 
              Calculadora <Title size="3xl" color="text-[#D4944C]">IMC</Title>
            </Title>

          
            <p className="text-sm text-gray-500 mt-1">Índice de Massa Corporal</p>
          </div>

          {/* Circulo IMC */}
          <div className="relative flex items-center justify-center mb-6">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle
                cx="90"
                cy="90"
                r="78"
                fill="none"
                stroke="#2A2A32"
                strokeWidth="8"
              />
              <circle
                cx="90"
                cy="90"
                r="78"
                fill="none"
                stroke="#4A4A52"
                strokeWidth="8"
                strokeDasharray="490"
                strokeDashoffset="245"
                strokeLinecap="round"
                transform="rotate(-90 90 90)"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-bold text-gray-400">—</span>
              <span className="text-sm text-gray-500 mt-1">IMC</span>
            </div>
          </div>

          {/* Status */}
          <p className="text-gray-500 mb-8">—</p>

          {/* Legenda */}
          <div className="w-full space-y-4 mt-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-sky-400"></span>
                <p className="text-sm">Abaixo do peso</p>
              </div>
              <p className="text-sm text-gray-400">{"<"} 18.5</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <p className="text-sm">Peso normal</p>
              </div>
              <p className="text-sm text-gray-400">18.5 — 24.9</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <p className="text-sm">Sobrepeso</p>
              </div>
              <p className="text-sm text-gray-400">25.0 — 29.9</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <p className="text-sm">Obesidade</p>
              </div>
              <p className="text-sm text-gray-400">≥ 30.0</p>
            </div>
          </div>
        </section>

        {/* Direita */}
        <section className="flex flex-col justify-center p-10 w-1/2">
          <h2 className="text-xl font-bold mb-1">Seus dados</h2>
          <p className="text-sm text-gray-500 mb-8">Informe peso e altura para calcular</p>

          {/* Peso */}
          <div className="mb-6">
            <label className="text-sm font-semibold mb-2 block">Peso (kg)</label>
            <input
              type="text"
              placeholder="Ex: 70"
              className="w-full bg-[#2A2A32] border border-gray-600 rounded-full px-5 py-3 text-sm text-gray-300 placeholder-gray-500 outline-none focus:border-[#D4944C] transition"
            />
          </div>

          {/* Altura */}
          <div className="mb-8">
            <label className="text-sm font-semibold mb-2 block">Altura (cm)</label>
            <input
              type="text"
              placeholder="Ex: 175"
              className="w-full bg-[#2A2A32] border border-gray-600 rounded-full px-5 py-3 text-sm text-gray-300 placeholder-gray-500 outline-none focus:border-[#D4944C] transition"
            />
          </div>

          {/* Botoes */}
          <div className="flex items-center gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#C4873D] hover:bg-[#D4944C] text-white font-semibold rounded-full py-3 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <line x1="8" y1="6" x2="16" y2="6" />
                <line x1="16" y1="14" x2="16" y2="14" />
                <line x1="16" y1="18" x2="16" y2="18" />
                <line x1="12" y1="14" x2="12" y2="14" />
                <line x1="12" y1="18" x2="12" y2="18" />
                <line x1="8" y1="14" x2="8" y2="14" />
                <line x1="8" y1="18" x2="8" y2="18" />
              </svg>
              Calcular
            </button>

            <button className="flex items-center justify-center w-12 h-12 bg-[#2A2A32] border border-gray-600 rounded-full hover:border-gray-400 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
	
