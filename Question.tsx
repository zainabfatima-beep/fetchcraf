
import React from 'react';
import type { Question as QuestionType } from '../types';
import DogIcon from './icons/DogIcon';
import CatIcon from './icons/CatIcon';

interface QuestionProps {
  question: QuestionType;
  onAnswer: (key: keyof QuestionType['options'], value: any) => void;
  questionIndex: number;
  totalQuestions: number;
}

const Question: React.FC<QuestionProps> = ({ question, onAnswer, questionIndex, totalQuestions }) => {
  const isPetTypeQuestion = question.key === 'petType';
  
  return (
    <div className="p-6 md:p-8 w-full max-w-2xl mx-auto flex flex-col justify-center animate-fade-in-up">
      <div className="mb-8 text-center">
        <p className="text-brand-primary font-semibold mb-2">Question {questionIndex + 1} of {totalQuestions}</p>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark">{question.text}</h2>
      </div>
      <div className={`grid ${isPetTypeQuestion ? 'grid-cols-2 gap-6' : 'grid-cols-1 md:grid-cols-2 gap-4'}`}>
        {question.options.map((option, index) => {
          const Icon = question.key === 'petType' ? (option === 'Dog' ? DogIcon : CatIcon) : null;
          
          return (
            <button
              key={option}
              onClick={() => onAnswer(question.key as any, option)}
              className={`
                p-6 rounded-2xl border-4 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-brand-accent
                ${isPetTypeQuestion 
                  ? 'flex flex-col items-center justify-center aspect-square bg-white border-transparent shadow-lg hover:shadow-xl' 
                  : 'text-left font-semibold text-lg bg-white border-transparent shadow-md hover:shadow-lg hover:border-brand-primary'
                }
              `}
            >
              {Icon && <Icon className="mb-4" />}
              <span className={`font-bold ${isPetTypeQuestion ? 'text-2xl text-brand-dark' : 'text-brand-dark'}`}>
                {option}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Question;
