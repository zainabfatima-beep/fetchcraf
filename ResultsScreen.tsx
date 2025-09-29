
import React, { useState } from 'react';
import type { ToyRecommendation, QuizAnswers } from '../types';
import ShareIcon from './icons/ShareIcon';
import RestartIcon from './icons/RestartIcon';
import PawIcon from './icons/PawIcon';

interface ResultsScreenProps {
  recommendations: ToyRecommendation[];
  isLoading: boolean;
  onRestart: () => void;
  answers: QuizAnswers;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center text-brand-dark p-8">
     <div className="w-16 h-16 border-8 border-brand-accent border-solid border-t-transparent rounded-full animate-spin mb-4"></div>
    <h2 className="text-2xl font-bold mb-2">Pawsitively Perfecting Your Picks...</h2>
    <p>Our toy experts are sniffing out the best options!</p>
  </div>
);

const ToyCard: React.FC<{ toy: ToyRecommendation }> = ({ toy }) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col animate-fade-in-up">
    {toy.imageUrl ? (
      <img src={toy.imageUrl} alt={toy.toyName} className="w-full h-64 object-cover" />
    ) : (
      <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
        <PawIcon className="w-16 h-16 text-gray-400" />
      </div>
    )}
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-2xl font-bold text-brand-dark mb-2">{toy.toyName}</h3>
      <p className="text-brand-dark flex-grow mb-4">{toy.description}</p>
      <button className="mt-auto w-full bg-brand-primary hover:bg-teal-500 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
        Add to Cart
      </button>
    </div>
  </div>
);


const ResultsScreen: React.FC<ResultsScreenProps> = ({ recommendations, isLoading, onRestart, answers }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // Here you would typically send the email to a server
      console.log('Email submitted:', email);
    }
  };
  
  const getSummary = () => {
    return `My ${answers.petType?.toLowerCase()} is a ${answers.playStyle?.toLowerCase()} and would love these toys from FetchCraft!`;
  }
  
  const handleShare = () => {
    const text = getSummary();
    const url = "https://fetchcraft.com"; // dummy url
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank');
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-4 md:p-8 w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-2">Tail-Waggingly Good Matches!</h2>
        <p className="text-lg text-gray-600">Based on your answers, here are the perfect toys for your furry friend:</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {recommendations.map((rec, index) => (
          <ToyCard key={index} toy={rec} />
        ))}
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 text-center mb-8">
        <h3 className="text-2xl font-bold text-brand-dark mb-4">Get 10% Off Your Pet's New Toy!</h3>
        {submitted ? (
          <p className="text-xl font-semibold text-brand-primary">🎉 Awesome! Check your inbox for your discount code.</p>
        ) : (
          <form onSubmit={handleEmailSubmit} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-grow p-3 rounded-full border-2 border-gray-300 focus:border-brand-primary focus:ring-brand-primary transition"
            />
            <button type="submit" className="bg-brand-secondary hover:bg-red-500 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-md transform hover:scale-105">
              Unlock Offer
            </button>
          </form>
        )}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <button onClick={handleShare} className="flex items-center gap-2 bg-blue-400 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 shadow-md transform hover:scale-105">
          <ShareIcon /> Share Results
        </button>
        <button onClick={onRestart} className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 shadow-md transform hover:scale-105">
          <RestartIcon /> Retake Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;
