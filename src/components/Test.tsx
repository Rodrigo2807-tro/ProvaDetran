import React, { useState, useEffect } from 'react';
import { Question } from '../data/questions';
import { Clock, ChevronRight, ChevronLeft, CheckCircle, AlertTriangle } from 'lucide-react';

interface TestProps {
  questions: Question[];
  durationMinutes: number;
  onFinish: (answers: Record<number, string>) => void;
}

export default function Test({ questions, durationMinutes, onFinish }: TestProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      onFinish(answers);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onFinish, answers]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questions[currentQuestionIndex].id]: optionId,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4 shadow-md flex justify-between items-center">
        <div className="font-bold text-xl">Simulado Detran SP</div>
        <div className="flex items-center space-x-2 bg-blue-800 px-4 py-2 rounded-lg">
          <Clock className="w-5 h-5" />
          <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
        </div>
      </header>

      <div className="flex-1 max-w-6xl w-full mx-auto p-4 flex flex-col md:flex-row gap-6 mt-6">
        {/* Main Content */}
        <main className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Questão {currentQuestionIndex + 1} de {questions.length}
            </h2>
            <p className="text-xl text-gray-800 font-medium leading-relaxed">
              {currentQuestion.text}
            </p>
          </div>

          <div className="space-y-3 flex-1">
            {currentQuestion.options.map((opt) => {
              const isSelected = answers[currentQuestion.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all flex items-center ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div
                    className={`w-8 h-8 flex-shrink-0 rounded-full border-2 flex items-center justify-center mr-4 font-semibold ${
                      isSelected ? 'border-blue-500 bg-blue-500 text-white' : 'border-gray-300 text-gray-500'
                    }`}
                  >
                    {opt.id}
                  </div>
                  <span className={`text-lg ${isSelected ? 'text-blue-900 font-medium' : 'text-gray-700'}`}>
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-100">
            <button
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className="px-6 py-3 rounded-lg font-medium flex items-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Anterior
            </button>

            {isLastQuestion ? (
              <button
                onClick={() => setShowConfirmModal(true)}
                className="px-8 py-3 rounded-lg font-bold flex items-center bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Finalizar Prova
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-lg font-medium flex items-center bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                Próxima
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>
        </main>

        {/* Sidebar / Grid */}
        <aside className="w-full md:w-80 bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-fit">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Progresso</h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isAnswered = !!answers[q.id];
              const isCurrent = idx === currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-10 h-10 rounded-md text-sm font-medium flex items-center justify-center transition-colors ${
                    isCurrent
                      ? 'ring-2 ring-blue-500 ring-offset-2 bg-blue-100 text-blue-800'
                      : isAnswered
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <button
              onClick={() => setShowConfirmModal(true)}
              className="w-full py-3 px-4 border-2 border-red-500 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-colors"
            >
              Entregar Prova
            </button>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4 mx-auto">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
              Finalizar Prova?
            </h3>
            <p className="text-center text-gray-600 mb-6">
              Você tem certeza que deseja entregar a prova agora? Você não poderá alterar suas respostas depois.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => onFinish(answers)}
                className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
              >
                Sim, Finalizar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
