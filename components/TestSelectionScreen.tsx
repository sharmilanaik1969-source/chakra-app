import React from 'react';

interface TestSelectionScreenProps {
  onSelectTest: (testType: 'chakra' | 'numerology' | 'moneyReiki') => void;
  t: any;
}

const TestSelectionScreen: React.FC<TestSelectionScreenProps> = ({ onSelectTest, t }) => {
  return (
    <div className="w-full max-w-md p-8 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30 animate-slide-in">
      <h2 className="text-3xl font-light text-center text-indigo-200 mb-8">
        {t.selectTestTitle}
      </h2>
      <div className="flex flex-col space-y-4">
        <button
          onClick={() => onSelectTest('chakra')}
          className="w-full px-6 py-4 bg-indigo-500 bg-opacity-20 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-40 hover:border-indigo-400 transform hover:-translate-y-1 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          {t.chakraTestButton}
        </button>
        <button
          onClick={() => onSelectTest('numerology')}
          className="w-full px-6 py-4 bg-indigo-500 bg-opacity-20 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-40 hover:border-indigo-400 transform hover:-translate-y-1 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          {t.numerologyTestButton}
        </button>
        <button
          onClick={() => onSelectTest('moneyReiki')}
          className="w-full px-6 py-4 bg-indigo-500 bg-opacity-20 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-40 hover:border-indigo-400 transform hover:-translate-y-1 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          {t.moneyReikiTestButton}
        </button>
      </div>
       <div className="mt-8 text-center">
        <a 
          href="https://www.sharmilasdivineblessings.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-indigo-300 hover:text-pink-400 transition-colors duration-300"
        >
          {t.exploreServicesCTA}
        </a>
      </div>
    </div>
  );
};

export default TestSelectionScreen;