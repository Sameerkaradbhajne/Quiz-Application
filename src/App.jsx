import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Landing from './components/Landing';
import Quiz from './components/Quiz.jsx'; // careful with extensions
import Results from './components/Results';
import { useQuiz } from './hooks/useQuiz';

function App() {
  const {
    gameState,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    progress,
    score,
    answers,
    selectedAnswer,
    startQuiz,
    handleAnswerSelect,
    nextQuestion,
    restartQuiz,
    computedStats
  } = useQuiz();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary/30">
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      
      <Header />

      <main className="relative z-10 container mx-auto px-4 py-20 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {gameState === 'landing' && (
            <motion.div
              key="landing"
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col justify-center"
            >
              <Landing
                onStart={startQuiz}
                totalQuestions={totalQuestions}
                categories={computedStats.categories}
                difficultyLevels={computedStats.difficultyLevels}
              />
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col justify-center"
            >
              <Quiz
                currentQuestion={currentQuestion}
                currentQuestionIndex={currentQuestionIndex}
                totalQuestions={totalQuestions}
                progress={progress}
                onAnswerSelect={handleAnswerSelect}
                selectedAnswer={selectedAnswer}
                onNext={nextQuestion}
              />
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-grow flex flex-col justify-center"
            >
              <Results
                score={score}
                totalQuestions={totalQuestions}
                onRestart={restartQuiz}
                answers={answers}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
