import React from 'react';
import { motion } from 'framer-motion';
import { Play, Brain, Layers, Zap } from 'lucide-react';

const Landing = ({ onStart, totalQuestions, categories, difficultyLevels }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 relative"
      >
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <Brain className="w-32 h-32 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary to-secondary bg-clip-text text-transparent"
      >
        QuizMode
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-lg mb-12 max-w-lg"
      >
        Challenge yourself with our curated questions. Test your knowledge across multiple categories.
      </motion.p>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex gap-4 mb-12"
      >
        <StatBadge icon={Layers} label={`${totalQuestions} Questions`} />
        <StatBadge icon={Brain} label={`${categories} Categories`} />
        <StatBadge icon={Zap} label={`${difficultyLevels} Levels`} />
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="btn-primary flex items-center gap-2 text-xl px-12 py-4"
      >
        <Play className="fill-current" />
        Start Quiz
      </motion.button>
    </div>
  );
};

const StatBadge = ({ icon: Icon, label }) => (
  <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm text-gray-300">
    <Icon size={16} className="text-secondary" />
    <span>{label}</span>
  </div>
);

export default Landing;
