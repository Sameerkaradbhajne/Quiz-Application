import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Bookmark } from 'lucide-react';
import clsx from 'clsx';

const QuestionCard = ({ question, selectedAnswer, onSelect }) => {
  return (
    <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      
      {/* Metadata */}
      <div className="flex gap-3 mb-6 relative z-10">
        <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          {question.category}
        </span>
        <div className="flex items-center gap-1 text-gray-400 text-xs">
          <Bookmark size={12} />
          <span>{question.difficulty}</span>
        </div>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight relative z-10">
        {question.question}
      </h2>

      <div className="space-y-4 relative z-10">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          
          return (
            <motion.button
              key={option}
              onClick={() => onSelect(option)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={clsx(
                "w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 group",
                isSelected 
                  ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(168,85,247,0.2)]" 
                  : "border-white/10 hover:border-white/30 hover:bg-white/5"
              )}
            >
              <div className={clsx(
                "w-6 h-6 rounded-full border flex items-center justify-center transition-colors duration-300",
                isSelected ? "border-primary bg-primary text-white" : "border-gray-500 group-hover:border-gray-300"
              )}>
                {isSelected && <Sparkles size={14} />}
              </div>
              <span className={clsx(
                "font-medium",
                isSelected ? "text-white" : "text-gray-300"
              )}>
                {option}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
