import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (email: string) => void;
  onNavigateToSignup: () => void;
  t: any;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onNavigateToSignup, t }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@') && email.includes('.') && password) {
      onLogin(email);
    } else {
      setError(t.invalidEmailError);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30 animate-slide-in">
      <h2 className="text-3xl font-light text-center text-indigo-200 mb-8">
        {t.loginTitle}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
        <div>
          <label htmlFor="email" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.emailLabel}
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
            }}
            required
            placeholder="your.email@example.com"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-purple-500 focus:border-purple-500"
            aria-describedby="email-error"
          />
        </div>
         <div>
          <label htmlFor="password" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.passwordLabel}
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="********"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
        {error && <p id="email-error" className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
        >
          {t.continueButton}
        </button>
      </form>
       <p className="text-center text-sm text-indigo-300 mt-6">
        {t.loginToSignupPrompt}{' '}
        <button onClick={onNavigateToSignup} className="font-semibold text-purple-400 hover:text-purple-300">
          {t.signupLink}
        </button>
      </p>
       <div className="mt-8 text-center border-t border-purple-500/20 pt-4">
        <a 
          href="https://www.sharmilasdivineblessings.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-indigo-300 hover:text-pink-400 transition-colors duration-300"
        >
          {t.visitWebsiteLink}
        </a>
      </div>
    </div>
  );
};

export default LoginScreen;