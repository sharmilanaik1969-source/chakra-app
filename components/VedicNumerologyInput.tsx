
import React, { useState } from 'react';

interface VedicNumerologyInputProps {
  onSubmit: (date: string, name: string) => void;
  t: any;
}

const VedicNumerologyInput: React.FC<VedicNumerologyInputProps> = ({ onSubmit, t }) => {
  const [date, setDate] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date && name) {
      onSubmit(date, name);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30 animate-slide-in">
      <h2 className="text-3xl font-light text-center text-indigo-200 mb-8">
        {t.numerologyTestButton}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
        <div>
          <label htmlFor="dob" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.dateOfBirthLabel}
          </label>
          <input
            type="date"
            id="dob"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        <div>
          <label htmlFor="name" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.fullNameLabel}
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g. Jane Doe"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
        >
          {t.calculateButton}
        </button>
      </form>
    </div>
  );
};

export default VedicNumerologyInput;
