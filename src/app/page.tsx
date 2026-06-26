'use client';

import { useState, useEffect } from 'react';
import { challenges, quotes } from '@/data/challenges';

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [currentQuote, setCurrentQuote] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load from localStorage on mount
    const storedStarted = localStorage.getItem('hasStarted');
    const storedDays = localStorage.getItem('completedDays');

    if (storedStarted === 'true') {
      setHasStarted(true);
    }

    if (storedDays) {
      const parsedDays = JSON.parse(storedDays);
      setCompletedDays(parsedDays);
      setStreak(parsedDays.length);
    }

    setIsLoaded(true);
  }, []);

  const startChallenge = () => {
    setHasStarted(true);
    localStorage.setItem('hasStarted', 'true');
  };

  const markDayComplete = (day: number) => {
    // Check if previous days are completed (optional, but good for discipline)
    if (day > 1 && !completedDays.includes(day - 1)) {
      alert('¡No te saltes los días! Completa el día anterior primero.');
      return;
    }

    if (!completedDays.includes(day)) {
      const newCompletedDays = [...completedDays, day].sort((a, b) => a - b);
      setCompletedDays(newCompletedDays);
      setStreak(newCompletedDays.length);
      localStorage.setItem('completedDays', JSON.stringify(newCompletedDays));

      // Select a random quote
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
    }
  };

  const resetChallenge = () => {
    if (confirm('¿Estás seguro de que quieres reiniciar tu progreso?')) {
      setHasStarted(false);
      setCompletedDays([]);
      setStreak(0);
      setCurrentQuote('');
      localStorage.removeItem('hasStarted');
      localStorage.removeItem('completedDays');
    }
  };

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">Cargando...</div>;
  }

  if (!hasStarted) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#0a0a0a] text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          HERMANDAD DE <span className="text-[#E74C3C]">DISCIPLINA</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-12 uppercase tracking-widest font-semibold">
          No es rutina de gym. Es mentalidad de guerrero.
        </p>
        <button
          onClick={startChallenge}
          className="bg-[#E74C3C] hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full text-xl uppercase transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(231,76,60,0.4)]"
        >
          Comenzar el Reto
        </button>
      </main>
    );
  }

  const allCompleted = completedDays.length === 21;

  return (
    <main className="min-h-screen p-6 md:p-12 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-gray-800 pb-6">
          <h1 className="text-3xl font-bold mb-4 md:mb-0">
            HERMANDAD DE <span className="text-[#E74C3C]">DISCIPLINA</span>
          </h1>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-gray-400 text-sm uppercase tracking-wider">Racha Actual</p>
              <p className="text-3xl font-bold text-[#E74C3C]">{streak} <span className="text-xl text-white">/ 21 Días</span></p>
            </div>
            <button
              onClick={resetChallenge}
              className="text-xs text-gray-500 hover:text-white underline mt-4 md:mt-0"
            >
              Reiniciar
            </button>
          </div>
        </header>

        {currentQuote && !allCompleted && (
          <div className="mb-10 p-6 bg-gray-900 border-l-4 border-[#E74C3C] rounded-r-lg shadow-lg animate-fade-in">
            <p className="text-xl italic font-serif">&quot;{currentQuote}&quot;</p>
          </div>
        )}

        {allCompleted && (
          <div className="mb-12 p-8 bg-gradient-to-r from-gray-900 to-black border border-[#E74C3C] rounded-xl text-center shadow-[0_0_30px_rgba(231,76,60,0.2)]">
            <h2 className="text-3xl font-bold text-[#E74C3C] mb-4 uppercase">¡Reto Completado, Guerrero!</h2>
            <p className="text-xl text-gray-300 mb-8">Has forjado una mentalidad inquebrantable. Este es solo el comienzo.</p>
            <a
              href="https://www.youtube.com/@TuGymbro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#E74C3C] hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full text-lg uppercase transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(231,76,60,0.4)]"
            >
              Suscríbete a Tu Gymbro
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge) => {
            const isCompleted = completedDays.includes(challenge.day);
            const isAvailable = challenge.day === 1 || completedDays.includes(challenge.day - 1);

            return (
              <div
                key={challenge.day}
                className={`
                  relative p-6 rounded-xl border transition-all duration-300
                  ${isCompleted
                    ? 'bg-gray-900 border-[#E74C3C] opacity-70'
                    : isAvailable
                      ? 'bg-black border-gray-700 hover:border-gray-500 cursor-pointer shadow-lg'
                      : 'bg-black border-gray-900 opacity-50 cursor-not-allowed'
                  }
                `}
                onClick={() => isAvailable && markDayComplete(challenge.day)}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-sm font-bold px-3 py-1 rounded-full ${isCompleted ? 'bg-[#E74C3C] text-white' : 'bg-gray-800 text-gray-400'}`}>
                    DÍA {challenge.day}
                  </span>
                  {isCompleted && (
                    <svg className="w-6 h-6 text-[#E74C3C]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
                <h3 className={`text-xl font-bold mb-2 ${isCompleted ? 'text-gray-300' : 'text-white'}`}>
                  {challenge.title}
                </h3>
                <p className={`text-sm ${isCompleted ? 'text-gray-500' : 'text-gray-400'}`}>
                  {challenge.description}
                </p>

                {!isCompleted && isAvailable && (
                  <div className="mt-6 text-center">
                    <button className="text-[#E74C3C] text-sm font-bold uppercase hover:text-red-400 transition-colors">
                      Completar
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
