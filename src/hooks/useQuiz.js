import { useState, useMemo } from 'react';
import { questions } from '../data/questions';

export const useQuiz = () => {
  const [gameState, setGameState] = useState('landing'); // 'landing', 'playing', 'results'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  const startQuiz = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (option) => {
    if (selectedAnswer) return; // Prevent changing answer
    setSelectedAnswer(option);
  };

  const nextQuestion = () => {
    const isCorrect = selectedAnswer === currentQuestion.answer;
    
    setAnswers([...answers, {
      questionId: currentQuestion.id,
      selected: selectedAnswer,
      correct: currentQuestion.answer,
      isCorrect
    }]);

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setGameState('results');
    }
  };

  const restartQuiz = () => {
    setGameState('landing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  const computedStats = useMemo(() => {
    const categories = [...new Set(questions.map(q => q.category))];
    const difficulty = [...new Set(questions.map(q => q.difficulty))];
    return {
      totalQuestions: questions.length,
      categories: categories.length,
      difficultyLevels: difficulty.length,
    };
  }, []);

  return {
    gameState,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions: questions.length,
    progress,
    score,
    answers,
    selectedAnswer,
    startQuiz,
    handleAnswerSelect,
    nextQuestion,
    restartQuiz,
    computedStats
  };
};
