import React from 'react';
import { Question } from '../data/questions';
import { CheckCircle, XCircle, AlertCircle, RefreshCw, Info, AlertTriangle } from 'lucide-react';
import explanationsData from '../data/explanations.json';

type Explanation = { correct: string; distractor: string };
const explanations: Record<string, Explanation> = explanationsData;

interface ResultProps {
  questions: Question[];
  answers: Record<number, string>;
  passingScore: number;
  onRestart: () => void;
}

export default function Result({ questions, answers, passingScore, onRestart }: ResultProps) {
  const correctCount = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctAnswerId ? 1 : 0);
  }, 0);

  const passed = correctCount >= passingScore;
  const percentage = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className={`p-8 text-center text-white ${passed ? 'bg-emerald-600' : 'bg-red-600'}`}>
          <div className="flex justify-center mb-4">
            {passed ? (
              <CheckCircle className="w-20 h-20" />
            ) : (
              <XCircle className="w-20 h-20" />
            )}
          </div>
          <h1 className="text-4xl font-bold mb-2">
            {passed ? 'Aprovado!' : 'Reprovado'}
          </h1>
          <p className="text-xl opacity-90">
            Você acertou {correctCount} de {questions.length} questões ({percentage}%).
          </p>
          <p className="text-sm mt-2 opacity-80">
            Mínimo para aprovação: {passingScore} acertos.
          </p>
        </div>

        {/* Actions */}
        <div className="p-6 bg-gray-50 border-b border-gray-200 flex justify-center">
          <button
            onClick={onRestart}
            className="flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Fazer Novo Simulado
          </button>
        </div>

        {/* Review List */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <AlertCircle className="w-6 h-6 mr-2 text-blue-500" />
            Gabarito Detalhado
          </h2>
          
          <div className="space-y-8">
            {questions.map((q, idx) => {
              const userAnswer = answers[q.id];
              const isCorrect = userAnswer === q.correctAnswerId;
              const isUnanswered = !userAnswer;
              const correctOption = q.options.find(o => o.id === q.correctAnswerId);
              const explanation = explanations[q.id.toString()] || { 
                correct: "Explicação não disponível para esta questão.", 
                distractor: "" 
              };

              return (
                <div 
                  key={q.id} 
                  className={`p-6 rounded-xl border-l-4 shadow-sm ${
                    isUnanswered ? 'border-yellow-400 bg-yellow-50' :
                    isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-red-500 bg-red-50'
                  }`}
                >
                  <div className="flex items-start mb-4">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white mr-4 ${
                      isUnanswered ? 'bg-yellow-400' :
                      isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                    }`}>
                      {idx + 1}
                    </span>
                    <p className="text-lg font-medium text-gray-800 pt-1 leading-relaxed">
                      {q.text}
                    </p>
                  </div>

                  <div className="pl-12 space-y-3">
                    {q.options.map((opt) => {
                      const isSelected = userAnswer === opt.id;
                      const isActualCorrect = q.correctAnswerId === opt.id;
                      
                      let optionClass = 'border-gray-200 bg-white text-gray-600';
                      let icon = null;

                      if (isActualCorrect) {
                        optionClass = 'border-emerald-500 bg-emerald-100 text-emerald-900 font-medium';
                        icon = <CheckCircle className="w-5 h-5 text-emerald-600 ml-auto" />;
                      } else if (isSelected && !isActualCorrect) {
                        optionClass = 'border-red-500 bg-red-100 text-red-900 font-medium';
                        icon = <XCircle className="w-5 h-5 text-red-600 ml-auto" />;
                      }

                      return (
                        <div 
                          key={opt.id} 
                          className={`p-4 rounded-lg border-2 flex items-center ${optionClass}`}
                        >
                          <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-semibold mr-4 flex-shrink-0">
                            {opt.id}
                          </span>
                          <span className="text-base">{opt.text}</span>
                          {icon}
                        </div>
                      );
                    })}
                  </div>

                  {isUnanswered && (
                    <p className="mt-4 pl-12 text-sm font-semibold text-yellow-700 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      Você não respondeu esta questão.
                    </p>
                  )}

                  {/* Explanation Section */}
                  <div className="mt-6 pl-12 space-y-4">
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-5 flex items-start">
                      <Info className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-base font-bold text-blue-900 mb-2">
                          Por que a alternativa {q.correctAnswerId} ("{correctOption?.text}") é a correta?
                        </h4>
                        <p className="text-sm text-blue-800 leading-relaxed">
                          {explanation.correct}
                        </p>
                      </div>
                    </div>

                    {explanation.distractor && (
                      <div className="bg-orange-50 border border-orange-100 rounded-lg p-5 flex items-start">
                        <AlertTriangle className="w-6 h-6 text-orange-500 mr-3 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-base font-bold text-orange-900 mb-2">
                            Cuidado com a pegadinha!
                          </h4>
                          <p className="text-sm text-orange-800 leading-relaxed">
                            {explanation.distractor}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
