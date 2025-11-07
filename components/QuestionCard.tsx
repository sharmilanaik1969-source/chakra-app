import React from 'react';
import { Question, AnswerOption, Language } from '../types';

interface QuestionCardProps {
  question: Question;
  answerOptions: AnswerOption[];
  onAnswer: (value: number) => void;
  language: Language;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, answerOptions, onAnswer, language }) => {
  return (
    <div className="w-full max-w-2xl p-6 sm:p-8 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30 animate-slide-in">
      <h3 className="text-2xl sm:text-3xl font-light text-center text-indigo-200 mb-8">
        {question.text[language]}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {answerOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className="w-full px-4 py-3 bg-indigo-500 bg-opacity-20 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-40 hover:border-indigo-400 transform hover:-translate-y-1 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {option.text[language]}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;