import React, { useState } from 'react';

interface SignupScreenProps {
  onSignup: (email: string) => void;
  onNavigateToLogin: () => void;
  t: any;
}

const SignupScreen: React.FC<SignupScreenProps> = ({ onSignup, onNavigateToLogin, t }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
        setError("Please enter your name.");
        return;
    }
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError(t.invalidEmailError);
      return;
    }
    if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
    }
    onSignup(email);
  };

  return (
    <div className="w-full max-w-md p-8 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30 animate-slide-in">
      <h2 className="text-3xl font-light text-center text-indigo-200 mb-8">
        {t.signupTitle}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
        <div>
          <label htmlFor="name" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.nameLabel}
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
        <div>
          <label htmlFor="email-signup" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.emailLabel}
          </label>
          <input
            type="email"
            id="email-signup"
            value={email}
            onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
            }}
            required
            placeholder="your.email@example.com"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-purple-500 focus:border-purple-500"
            aria-describedby="form-error"
          />
        </div>
        <div>
          <label htmlFor="password-signup" className="block mb-2 text-sm font-medium text-indigo-200">
            {t.passwordLabel}
          </label>
          <input
            type="password"
            id="password-signup"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="********"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-purple-500 focus:border-purple-500"
            aria-describedby="form-error"
          />
        </div>
        {error && <p id="form-error" className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
        >
          {t.signupButton}
        </button>
      </form>
      <p className="text-center text-sm text-indigo-300 mt-6">
        {t.signupToLoginPrompt}{' '}
        <button onClick={onNavigateToLogin} className="font-semibold text-purple-400 hover:text-purple-300">
          {t.loginLink}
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

export default SignupScreen;