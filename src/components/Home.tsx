import React from 'react';
import { FileText, BookOpen } from 'lucide-react';

interface HomeProps {
  onStartTest: (mode: 'simulado' | 'completo') => void;
}

export default function Home({ onStartTest }: HomeProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl w-full text-center">
        <img 
          src="https://picsum.photos/seed/detran/200/100" 
          alt="Logo Detran" 
          className="mx-auto mb-6 h-20 object-contain"
          referrerPolicy="no-referrer"
        />
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Simulado Prova Teórica - Detran SP</h1>
        <p className="text-gray-600 mb-8">
          Prepare-se para a prova teórica de habilitação. Escolha o modo de simulado abaixo.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => onStartTest('simulado')}
            className="flex flex-col items-center justify-center p-6 border-2 border-blue-500 rounded-xl hover:bg-blue-50 transition-colors group"
          >
            <div className="bg-blue-100 p-4 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Simulado Oficial</h2>
            <p className="text-sm text-gray-500">30 questões aleatórias</p>
            <p className="text-sm text-gray-500">60 minutos</p>
            <p className="text-sm text-gray-500 mt-2 font-medium">Acertos necessários: 20</p>
          </button>

          <button
            onClick={() => onStartTest('completo')}
            className="flex flex-col items-center justify-center p-6 border-2 border-emerald-500 rounded-xl hover:bg-emerald-50 transition-colors group"
          >
            <div className="bg-emerald-100 p-4 rounded-full mb-4 group-hover:bg-emerald-200 transition-colors">
              <BookOpen className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Treino Completo</h2>
            <p className="text-sm text-gray-500">Todas as 97 questões</p>
            <p className="text-sm text-gray-500">194 minutos</p>
            <p className="text-sm text-gray-500 mt-2 font-medium">Acertos necessários: 65</p>
          </button>
        </div>
      </div>
    </div>
  );
}
