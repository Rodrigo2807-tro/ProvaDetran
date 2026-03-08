import React, { useState } from 'react';
import Home from './components/Home';
import Test from './components/Test';
import Result from './components/Result';
import { questions as allQuestions, Question } from './data/questions';

type ViewState = 'home' | 'test' | 'result';
type TestMode = 'simulado' | 'completo';

function shuffle<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [mode, setMode] = useState<TestMode>('simulado');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleStartTest = (selectedMode: TestMode) => {
    setMode(selectedMode);
    if (selectedMode === 'simulado') {
      const shuffled = shuffle(allQuestions);
      setCurrentQuestions(shuffled.slice(0, 30));
    } else {
      setCurrentQuestions(allQuestions);
    }
    setView('test');
    setAnswers({});
  };

  const handleFinishTest = (finalAnswers: Record<number, string>) => {
    setAnswers(finalAnswers);
    setView('result');
  };

  const handleRestart = () => {
    setView('home');
    setCurrentQuestions([]);
    setAnswers({});
  };

  const durationMinutes = mode === 'simulado' ? 60 : Math.ceil((allQuestions.length / 30) * 60);
  const passingScore = mode === 'simulado' ? 20 : Math.ceil((allQuestions.length / 30) * 20);

  return (
    <>
      {view === 'home' && <Home onStartTest={handleStartTest} />}
      {view === 'test' && (
        <Test
          questions={currentQuestions}
          durationMinutes={durationMinutes}
          onFinish={handleFinishTest}
        />
      )}
      {view === 'result' && (
        <Result
          questions={currentQuestions}
          answers={answers}
          passingScore={passingScore}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}
