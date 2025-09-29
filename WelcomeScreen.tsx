
import React from 'react';
import PawIcon from './icons/PawIcon';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center text-brand-dark p-8 flex flex-col items-center justify-center h-full animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Find Your Pet’s Perfect Toy <span role="img" aria-label="tennis ball and paw prints">🎾🐾</span>
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-md mx-auto">
        Answer a few fun questions and we’ll match your pet with their new favorite toy.
      </p>
      <button
        onClick={onStart}
        className="flex items-center justify-center gap-3 bg-brand-secondary hover:bg-red-500 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out"
      >
        <PawIcon className="w-6 h-6" />
        Let’s Play!
      </button>
    </div>
  );
};

export default WelcomeScreen;
