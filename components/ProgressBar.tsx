import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  t: any;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, t }) => {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full max-w-2xl mb-6">
      <div className="flex justify-between items-center mb-1 text-indigo-200">
        <span className="text-sm font-medium">{t.progress}</span>
        <span className="text-sm font-medium">{current} {t.of} {total}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
