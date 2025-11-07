import React from 'react';

interface LandingPageProps {
  onStart: () => void;
  t: any;
}

const ServiceCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-black bg-opacity-20 backdrop-blur-sm p-6 rounded-xl border border-purple-500/30 text-center transform hover:scale-105 hover:border-purple-400 transition-all duration-300">
    <h3 className="text-xl font-bold text-purple-300 mb-2">{title}</h3>
    <p className="text-indigo-200 text-sm">{description}</p>
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onStart, t }) => {
  return (
    <div className="w-full max-w-5xl mx-auto text-center animate-fade-in p-4">
      <header className="mb-12">
        <h1 className="text-5xl sm:text-7xl font-bold text-white mb-4 tracking-wider">
          {t.landingTitle}
        </h1>
        <p className="text-lg sm:text-xl text-indigo-300 mb-8">
          {t.landingSubtitle}
        </p>
         <a
            href="https://www.sharmilasdivineblessings.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-indigo-500 bg-opacity-30 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-50 transition-colors duration-200"
        >
            {t.visitWebsiteCTA}
        </a>
      </header>

      <section className="mb-12">
        <h2 className="text-3xl font-light text-indigo-200 mb-8">{t.servicesTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard title={t.chakraServiceTitle} description={t.chakraServiceDesc} />
          <ServiceCard title={t.numerologyServiceTitle} description={t.numerologyServiceDesc} />
          <ServiceCard title={t.moneyReikiServiceTitle} description={t.moneyReikiServiceDesc} />
        </div>
      </section>

      <div className="mb-16">
        <button
          onClick={onStart}
          className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-full shadow-lg hover:scale-105 transform transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
        >
          {t.landingCTA}
        </button>
      </div>

      <footer className="pt-8 border-t border-purple-500/20">
        <p className="text-sm text-indigo-400">
          {t.developerCredit}
        </p>
         <p className="text-sm text-indigo-400 mt-2">
            <a href="https://www.sharmilasdivineblessings.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                © {new Date().getFullYear()} Sharmilas Divine Blessings. All Rights Reserved.
            </a>
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;