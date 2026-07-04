import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, Star, Trophy, Shield } from 'lucide-react';
import type { Mission, Question } from '../../types';

interface MissionPlayerProps {
  mission: Mission;
  onComplete: (score: number, points: number) => void;
  onExit: () => void;
}

export default function MissionPlayer({ mission, onComplete, onExit }: MissionPlayerProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [missionComplete, setMissionComplete] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (!missionComplete && !showExplanation) {
      const interval = setInterval(() => setTimer(t => t + 1), 1000);
      return () => clearInterval(interval);
    }
  }, [missionComplete, showExplanation]);

  const question = mission.questions[currentQuestion];

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === question.correctAnswer) {
      setCorrectAnswers(c => c + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < mission.questions.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const scorePercent = Math.round((correctAnswers / mission.questions.length) * 100);
      const earnedPoints = Math.round(mission.points * (scorePercent / 100));
      setMissionComplete(true);
      onComplete(scorePercent, earnedPoints);
    }
  };

  if (missionComplete) {
    const scorePercent = Math.round((correctAnswers / mission.questions.length) * 100);
    const earnedPoints = Math.round(mission.points * (scorePercent / 100));
    const isPerfect = scorePercent === 100;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-empire max-w-lg mx-auto text-center"
      >
        <div className="mb-6">
          <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${isPerfect ? 'bg-green-500/20' : 'bg-yellow-500/20'}`}>
            {isPerfect ? <Trophy className="w-10 h-10 text-green-500" /> : <Shield className="w-10 h-10 text-yellow-500" />}
          </div>
          <h3 className="font-orbitron text-xl font-bold text-white mb-2">Mission Complete</h3>
          <p className="text-sm text-gray-400">{mission.title}</p>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-empire-dark/50 rounded p-3">
            <p className="text-[10px] text-gray-500">Score</p>
            <p className={`font-orbitron text-xl font-bold ${isPerfect ? 'text-green-500' : 'text-yellow-500'}`}>{scorePercent}%</p>
          </div>
          <div className="bg-empire-dark/50 rounded p-3">
            <p className="text-[10px] text-gray-500">Correct</p>
            <p className="font-orbitron text-xl font-bold text-white">{correctAnswers}/{mission.questions.length}</p>
          </div>
          <div className="bg-empire-dark/50 rounded p-3">
            <p className="text-[10px] text-gray-500">Points</p>
            <p className="font-orbitron text-xl font-bold text-red-500">+{earnedPoints}</p>
          </div>
        </div>
        {isPerfect && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-500/10 border border-green-500/20 rounded p-3 mb-6"
          >
            <p className="text-sm text-green-400 font-orbitron">PERFECT MISSION - The Cat is pleased</p>
          </motion.div>
        )}
        <div className="flex gap-3">
          <button onClick={onExit} className="btn-empire-outline flex-1">
            Return to Academy
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onExit} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </button>
        <div className="flex-1">
          <h3 className="font-orbitron text-sm font-bold text-white">{mission.title}</h3>
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
            <span>Question {currentQuestion + 1} of {mission.questions.length}</span>
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-500" /> {mission.points} pts
            </span>
          </div>
        </div>
        <div className="text-xs font-orbitron text-gray-500">
          {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex gap-1">
          {mission.questions.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i < currentQuestion ? 'bg-green-500' : i === currentQuestion ? 'bg-red-500' : 'bg-empire-dark'
              }`}
            />
          ))}
        </div>
      </div>

      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="card-empire"
      >
        <p className="text-lg text-white mb-6 leading-relaxed">{question.text}</p>
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            const showResult = showExplanation && (isSelected || isCorrect);
            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`w-full p-4 text-left rounded-lg border transition-all ${
                  showResult
                    ? isCorrect
                      ? 'bg-green-500/10 border-green-500/30 text-green-400'
                      : isSelected
                      ? 'bg-red-500/10 border-red-500/30 text-red-400'
                      : 'bg-empire-dark/50 border-empire-border text-gray-400'
                    : isSelected
                    ? 'bg-red-500/10 border-red-500/30 text-white'
                    : 'bg-empire-dark/50 border-empire-border text-gray-300 hover:border-red-500/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-orbitron text-xs text-gray-500 w-6">{String.fromCharCode(65 + index)}</span>
                  <span className="text-sm">{option}</span>
                  {showResult && isCorrect && <CheckCircle2 className="w-4 h-4 text-green-500 ml-auto" />}
                  {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500 ml-auto" />}
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 pt-4 border-t border-empire-border"
            >
              <p className="text-sm text-gray-400 mb-4">{question.explanation}</p>
              <button
                onClick={handleNext}
                className="btn-empire flex items-center gap-2 ml-auto"
              >
                <span>{currentQuestion < mission.questions.length - 1 ? 'Next Question' : 'Complete Mission'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
