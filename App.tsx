
import React, { useState, useEffect, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Question from './components/Question';
import ResultsScreen from './components/ResultsScreen';
import { getToyRecommendations } from './services/geminiService';
import { PetType, PlayStyle, ActivityLevel, PetAge, EcoFeatures } from './types';
import type { QuizAnswers, Question as QuestionType, ToyRecommendation } from './types';
import PawIcon from './components/icons/PawIcon';

const questions: QuestionType[] = [
  {
    key: 'petType',
    text: 'First, what type of furry friend do you have?',
    options: [PetType.Dog, PetType.Cat],
  },
  {
    key: 'playStyle',
    text: "What's your pet's favorite way to play?",
    options: [PlayStyle.Chewer, PlayStyle.Chaser, PlayStyle.Cuddler, PlayStyle.ProblemSolver, PlayStyle.Vocal],
  },
  {
    key: 'activityLevel',
    text: 'How would you describe their energy level?',
    options: [ActivityLevel.High, ActivityLevel.Medium, ActivityLevel.Low],
  },
  {
    key: 'petAge',
    text: "How old is your companion?",
    options: [PetAge.Young, PetAge.Adult, PetAge.Senior],
  },
  {
    key: 'ecoFeatures',
    text: 'Do you prefer eco-friendly materials or special sensory features?',
    options: [EcoFeatures.Yes, EcoFeatures.No],
  },
];

const initialAnswers: QuizAnswers = {
  petType: null,
  playStyle: null,
  activityLevel: null,
  petAge: null,
  ecoFeatures: null,
};

const App: React.FC = () => {
  const [step, setStep] = useState('welcome'); // welcome, question, results
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [recommendations, setRecommendations] = useState<ToyRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = () => {
    setStep('question');
  };

  const handleAnswer = (key: keyof QuizAnswers, value: any) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('results');
    }
  };
  
  const fetchRecommendations = useCallback(async () => {
    if (step === 'results' && !isLoading) {
      setIsLoading(true);
      const recs = await getToyRecommendations(answers);
      setRecommendations(recs);
      setIsLoading(false);
    }
  }, [answers, step, isLoading]);

  useEffect(() => {
    if (step === 'results') {
      fetchRecommendations();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);
  

  const handleRestart = () => {
    setAnswers(initialAnswers);
    setCurrentQuestionIndex(0);
    setRecommendations([]);
    setStep('welcome');
  };

  const renderContent = () => {
    switch (step) {
      case 'question':
        return (
          <Question
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            questionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
          />
        );
      case 'results':
        return (
          <ResultsScreen
            recommendations={recommendations}
            isLoading={isLoading}
            onRestart={handleRestart}
            answers={answers}
          />
        );
      case 'welcome':
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  const progress = step === 'question' ? ((currentQuestionIndex) / questions.length) * 100 : (step === 'results' ? 100 : 0);

  return (
    <div className="bg-brand-light min-h-screen font-sans flex flex-col antialiased">
      <header className="w-full p-4 bg-white/50 backdrop-blur-sm shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <PawIcon className="w-8 h-8 text-brand-primary" />
          <h1 className="text-2xl font-bold text-brand-dark">FetchCraft</h1>
        </div>
      </header>
      
      {step === 'question' && (
        <div className="w-full h-2 bg-gray-200">
            <div 
                className="h-2 bg-brand-secondary transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
            ></div>
        </div>
      )}

      <main className="flex-grow flex items-center justify-center p-4">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
