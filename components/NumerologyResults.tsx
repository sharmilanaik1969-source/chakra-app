import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { NumerologyData, Language } from '../types';
import Markdown from 'react-markdown';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


interface NumerologyResultsProps {
  data: NumerologyData;
  onBack: () => void;
  t: any;
  language: Language;
}

const NumerologyResults: React.FC<NumerologyResultsProps> = ({ data, onBack, t, language }) => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const resultsRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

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
        
        const prompt = `
          Provide an insightful, positive, and encouraging Vedic numerology reading in ${languageName} based on the following numbers:
          - Psychic Number (from day of birth): ${data.psychicNumber}
          - Destiny Number (from full date of birth): ${data.destinyNumber}
          - Name Number (from full name): ${data.nameNumber}

          For each number, explain its meaning and how it influences the person's personality, life path, and potential.
          Conclude with a summary of how these numbers interact. The entire reading should be about 4-5 paragraphs long.
          Present the analysis in a spiritual and uplifting tone. Use markdown for formatting, with headings for each number.
          The entire response must be in ${languageName}.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        setResult(response.text);
      } catch (e) {
        console.error(e);
        setError(t.error);
      } finally {
        setLoading(false);
      }
    };

    generateResult();
  }, [data, t, language]);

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
        pdf.save('vedic-numerology-report.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
    } finally {
        setIsDownloading(false);
    }
  };
  
  const handleFeedback = () => {
    setFeedbackSubmitted(true);
  };

  const numerologyChartData = [
    { name: t.numerologyPsychic, value: data.psychicNumber, fill: '#f472b6' },
    { name: t.numerologyDestiny, value: data.destinyNumber, fill: '#c084fc' },
    { name: t.numerologyName, value: data.nameNumber, fill: '#2dd4bf' },
  ];

  return (
    <div className="w-full max-w-4xl animate-fade-in text-left text-indigo-100">
        <div ref={resultsRef} className="p-4 sm:p-6 rounded-2xl">
            <h2 className="text-3xl sm:text-4xl font-light text-center text-indigo-200 mb-6">
                {t.numerologyResultsTitle}
            </h2>
            <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex justify-center gap-4 sm:gap-8">
                    <div className="text-center p-4 bg-black bg-opacity-20 rounded-lg flex-1">
                        <div className="text-3xl font-bold text-pink-400">{data.psychicNumber}</div>
                        <div className="text-sm text-indigo-300">{t.numerologyPsychic}</div>
                    </div>
                    <div className="text-center p-4 bg-black bg-opacity-20 rounded-lg flex-1">
                        <div className="text-3xl font-bold text-purple-400">{data.destinyNumber}</div>
                        <div className="text-sm text-indigo-300">{t.numerologyDestiny}</div>
                    </div>
                    <div className="text-center p-4 bg-black bg-opacity-20 rounded-lg flex-1">
                        <div className="text-3xl font-bold text-teal-400">{data.nameNumber}</div>
                        <div className="text-sm text-indigo-300">{t.numerologyName}</div>
                    </div>
                </div>
                <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={numerologyChartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="name" tick={{ fill: '#E0E7FF', fontSize: 12 }} />
                            <YAxis domain={[0, 9]} tickCount={10} tick={{ fill: '#E0E7FF', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(30, 41, 59, 0.8)',
                                    borderColor: '#8B5CF6',
                                    color: '#E0E7FF',
                                    borderRadius: '0.5rem'
                                }}
                                cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
                            />
                            <Bar dataKey="value" name="Number" radius={[4, 4, 0, 0]}>
                                {numerologyChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="p-6 sm:p-8 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30 min-h-[300px]">
                {loading && <p className="text-center animate-pulse">{t.loading}</p>}
                {error && <p className="text-center text-red-400">{error}</p>}
                {result && (
                <div className="prose prose-invert max-w-none">
                    <Markdown>{result}</Markdown>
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

export default NumerologyResults;