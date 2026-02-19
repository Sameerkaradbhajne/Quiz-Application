import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, CheckCircle, XCircle } from 'lucide-react';

const Results = ({ score, totalQuestions, onRestart, answers }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-4xl mx-auto px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-12"
      >
        <div className="relative inline-flex items-center justify-center mb-6">
          <svg className="w-48 h-48 transform -rotate-90">
            <circle
              className="text-gray-800"
              strokeWidth="8"
              stroke="currentColor"
              fill="transparent"
              r="70"
              cx="96"
              cy="96"
            />
            <motion.circle
              className="text-primary"
              strokeWidth="8"
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="70"
              cx="96"
              cy="96"
              initial={{ strokeDasharray: "440 440", strokeDashoffset: 440 }}
              animate={{ strokeDashoffset: 440 - (440 * percentage) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-5xl font-bold">{percentage}%</span>
            <span className="text-gray-400 text-sm">Score</span>
          </div>
        </div>

        <h2 className="text-4xl font-bold mb-2">Quiz Completed!</h2>
        <p className="text-gray-400">
          You answered {score} out of {totalQuestions} questions correctly.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
        {answers.map((ans, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`p-4 rounded-xl border flex items-center justify-between ${
              ans.isCorrect ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/20 bg-red-500/5'
            }`}
          >
            <div className="flex items-center gap-3">
              {ans.isCorrect ? (
                <CheckCircle className="text-green-500" size={20} />
              ) : (
                <XCircle className="text-red-500" size={20} />
              )}
              <span className="text-sm text-gray-300">Question {idx + 1}</span>
            </div>
            <span className={`text-sm font-semibold ${ans.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {ans.isCorrect ? 'Correct' : 'Incorrect'}
            </span>
          </motion.div>
        ))}
      </div>

      <button
        onClick={onRestart}
        className="btn-primary flex items-center gap-2 px-8 py-3"
      >
        <RefreshCcw size={20} />
        Restart Quiz
      </button>
    </div>
  );
};

export default Results;
