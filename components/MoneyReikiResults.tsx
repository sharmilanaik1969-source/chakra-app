import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { MONEY_REIKI_QUESTIONS } from '../constants';
import { Language } from '../types';

interface MoneyReikiResultsProps {
  answers: { [key: number]: number };
  onBack: () => void;
  t: any;
  language: Language;
}

const MoneyReikiResults: React.FC<MoneyReikiResultsProps> = ({ answers, onBack, t, language }) => {
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const resultsRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const overallScore = useMemo(() => {
    // FIX: Removed explicit types from reduce callback to rely on TypeScript's type inference, which resolves the arithmetic operation error.
    const totalScore = Object.values(answers).reduce((sum, value) => sum + value, 0);
    const maxScore = MONEY_REIKI_QUESTIONS.length * 5;
    return maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  }, [answers]);

  useEffect(() => {
    const generateResult = async () => {
      if (!process.env.API_KEY) {
        setError("API key is missing.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError('');
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const languageMap: Record<Language, string> = {
          en: 'English',
          hi: 'Hindi',
          mr: 'Marathi',
        };
        const languageName = languageMap[language];
        
        const answerSummary = MONEY_REIKI_QUESTIONS.map(q => `For the statement "${q.text[language]}", the user answered with a score of ${answers[q.id]} (1=Strongly Disagree, 5=Strongly Agree).`).join('\n');

        const prompt = `
          You are a spiritual guide and Money Reiki master.
          Analyze the following Money Reiki test results in ${languageName}. The user answered questions about their relationship with money, with scores from 1 (negative mindset) to 5 (positive mindset). Their overall financial energy health score is ${overallScore}%.
          
          Here are their specific answers:
          ${answerSummary}

          Based on these answers and the overall score, provide an insightful and empowering analysis in ${languageName}.
          - Start with an overview based on the ${overallScore}% score.
          - Identify 2-3 key areas of strength.
          - Identify 2-3 potential blockages or areas for growth.
          - Provide 2-3 simple, actionable tips or affirmations to help improve their financial energy and relationship with money.
          The tone should be encouraging, positive, and non-judgmental.
          The analysis should be about 3-4 paragraphs long. Use markdown for formatting (e.g., headings, bullet points).
          The entire response must be in ${languageName}.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        setAnalysis(response.text);

      } catch (e) {
        console.error(e);
        setError(t.error);
      } finally {
        setLoading(false);
      }
    };

    generateResult();
  }, [answers, overallScore, t, language]);

  const handleDownloadPdf = async () => {
    const element = resultsRef.current;
    if (!element || isDownloading) return;

    setIsDownloading(true);
    try {
        const canvas = await html2canvas(element, {
            scale: 2,
            backgroundColor: '#111827',
            useCORS: true,
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save('money-reiki-report.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
    } finally {
        setIsDownloading(false);
    }
  };
  
  const handleFeedback = () => {
    setFeedbackSubmitted(true);
  };
  
  const chartData = [
      { name: 'Financial Energy', score: overallScore, fill: '#22C55E' },
  ];

  return (
    <div className="w-full max-w-4xl animate-fade-in text-left text-indigo-100">
        <div ref={resultsRef} className="p-4 sm:p-6 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30">
            <h2 className="text-3xl sm:text-4xl font-light text-center text-indigo-200 mb-6">
                {t.moneyReikiResultsTitle}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 items-center">
                <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ top: 20, right: 30, left: 30, bottom: 5 }}>
                            <XAxis type="number" domain={[0, 100]} tick={{ fill: '#E0E7FF', fontSize: 12 }} />
                            <YAxis type="category" dataKey="name" tick={{ fill: 'transparent' }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(30, 41, 59, 0.8)',
                                    borderColor: '#22C55E',
                                    color: '#E0E7FF',
                                    borderRadius: '0.5rem'
                                }}
                                cursor={{ fill: 'rgba(34, 197, 94, 0.1)' }}
                            />
                            <Bar dataKey="score" name="Score" barSize={40} radius={[20, 20, 20, 20]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="text-center">
                    <div className="text-6xl font-bold" style={{ color: '#22C55E' }}>{overallScore}%</div>
                    <div className="text-lg text-indigo-300 mt-2">Overall Financial Energy</div>
                </div>
            </div>
            
            <div className="p-6 sm:p-8 bg-black bg-opacity-30 rounded-2xl border border-purple-500/30 min-h-[300px]">
                {loading && <p className="text-center animate-pulse">{t.loading}</p>}
                {error && <p className="text-center text-red-400">{error}</p>}
                {analysis && (
                <div className="prose prose-sm sm:prose-base prose-invert max-w-none">
                    <Markdown>{analysis}</Markdown>
                </div>
                )}
            </div>

            <div className="mt-6 pt-4 border-t border-purple-500/30 text-center">
                {!feedbackSubmitted ? (
                    <>
                    <p className="text-indigo-300 mb-3">{t.feedbackPrompt}</p>
                    <div className="flex justify-center gap-4">
                        <button
                        onClick={handleFeedback}
                        className="px-6 py-2 bg-green-500 bg-opacity-20 border border-green-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-40 transition-colors duration-200"
                        >
                        {t.feedbackYes}
                        </button>
                        <button
                        onClick={handleFeedback}
                        className="px-6 py-2 bg-red-500 bg-opacity-20 border border-red-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-40 transition-colors duration-200"
                        >
                        {t.feedbackNo}
                        </button>
                    </div>
                    </>
                ) : (
                    <p className="text-green-400 font-semibold">{t.feedbackThanks}</p>
                )}
            </div>
        </div>

        <div className="mt-8 text-center flex flex-wrap justify-center gap-4">
            <button
            onClick={onBack}
            className="px-8 py-3 bg-indigo-500 bg-opacity-30 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-50 transition-colors duration-200"
            >
            {t.backToSelectionButton}
            </button>
            <button
                onClick={handleDownloadPdf}
                disabled={isDownloading || loading || !!error}
                className="px-8 py-3 bg-indigo-500 bg-opacity-30 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isDownloading ? t.downloadingPdfButton : t.downloadPdfButton}
            </button>
            <a
                href="https://www.sharmilasdivineblessings.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-indigo-500 bg-opacity-30 border border-indigo-400/50 text-white font-semibold rounded-lg shadow-md hover:bg-opacity-50 transition-colors duration-200"
            >
                {t.visitWebsiteCTA}
            </a>
            <a
                href="https://sharmilasdivineblessings.com/consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
                {t.bookConsultationButton}
            </a>
        </div>
    </div>
  );
};

export default MoneyReikiResults;