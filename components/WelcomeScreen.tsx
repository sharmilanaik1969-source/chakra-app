
import React from 'react';
import { APP_NAME } from '../constants';

interface WelcomeScreenProps {
  onStart: () => void;
  t: any;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, t }) => {
  return (
    <div className="text-center animate-fade-in">
      <h1 className="text-5xl sm:text-7xl font-bold text-white mb-4 tracking-wider">
        {APP_NAME}
      </h1>
      <p className="text-lg sm:text-xl text-indigo-300 mb-10">
        {t.welcomeSubtitle}
      </p>
      <button
        onClick={onStart}
        className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-full shadow-lg hover:scale-105 transform transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
      >
        {t.startButton}
      </button>
       <div className="mt-8">
        <a 
          href="https://www.sharmilasdivineblessings.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-indigo-300 hover:text-pink-400 transition-colors duration-300"
        >
          {t.learnMoreCTA}
        </a>
      </div>
    </div>
  );
};

export default WelcomeScreen;