import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import QuestionCard from './QuestionCard';

const Quiz = ({ 
  currentQuestion, 
  currentQuestionIndex, 
  totalQuestions, 
  progress, 
  onAnswerSelect, 
  selectedAnswer, 
  onNext 
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 pt-24">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            onSelect={onAnswerSelect}
          />
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!selectedAnswer}
          className={`
            flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-all duration-300
            ${selectedAnswer 
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-105'
              : 'bg-gray-800 text-gray-500 cursor-not-allowed'}
          `}
        >
          Next Question
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Quiz;
