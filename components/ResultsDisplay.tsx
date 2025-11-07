import React, { useState, useEffect, useMemo, useRef } from 'react';
// Fix: Import `Type` to use for `responseSchema`.
import { GoogleGenAI, Type } from '@google/genai';
import Markdown from 'react-markdown';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { QUESTIONS, CHAKRAS } from '../constants';
import { Language } from '../types';

interface ResultsDisplayProps {
  answers: { [key: number]: number };
  onBack: () => void;
  t: any;
  language: Language;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ answers, onBack, t, language }) => {
  const [analysis, setAnalysis] = useState<{[key: string]: string}>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const resultsRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const chakraScores = useMemo(() => {
    const scores: { [key: string]: { total: number; count: number } } = {};
    
    CHAKRAS.forEach(chakra => {
      scores[chakra.id] = { total: 0, count: 0 };
    });

    QUESTIONS.forEach(question => {
      const answerValue = answers[question.id];
      if (answerValue) {
        scores[question.chakra].total += answerValue;
        scores[question.chakra].count += 1;
      }
    });

    return CHAKRAS.map(chakra => {
      const scoreData = scores[chakra.id];
      const maxScore = scoreData.count * 5;
      const percentageScore = maxScore > 0 ? (scoreData.total / maxScore) * 100 : 0;
      return {
        chakraId: chakra.id,
        name: chakra.name,
        score: Math.round(percentageScore),
        color: chakra.color,
      };
    });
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
        
        const scoresSummary = chakraScores.map(cs => `${cs.name}: ${cs.score}%`).join(', ');

        const languageMap: Record<Language, string> = {
          en: 'English',
          hi: 'Hindi',
          mr: 'Marathi',
        };
        const languageName = languageMap[language];

        const prompt = `
          You are a spiritual guide specializing in chakra balancing.
          Analyze the following chakra test results, where scores are percentages representing the energy flow (0% is blocked, 100% is fully open).
          The results are: ${scoresSummary}.

          For each of the seven chakras, provide a brief, insightful, and encouraging analysis (2-3 sentences) in ${languageName}.
          - If the score is low (under 40%), describe it as underactive and suggest a small, simple practice to help open it.
          - If the score is high (over 80%), describe it as overactive and suggest a small, simple practice for balance.
          - If the score is in the middle range (40-80%), describe it as relatively balanced and offer encouragement.
          
          Format the entire response as a JSON object where keys are the chakra IDs (${CHAKRAS.map(c => c.id).join(', ')}) and values are the markdown-formatted analysis strings.
          The entire analysis text for each chakra must be in ${languageName}.
          Do not wrap the JSON in markdown code fences.
          Example for one chakra: {"root": "Your Root Chakra score indicates... Here's a tip..."}
        `;
        
        // Fix: Use `responseSchema` for robust JSON output.
        const schemaProperties = CHAKRAS.reduce((acc, chakra) => {
          acc[chakra.id] = {
            type: Type.STRING,
            description: `A brief, insightful, and encouraging analysis for the ${chakra.name} in ${languageName}.`,
          };
          return acc;
        }, {} as Record<string, { type: Type; description: string }>);


        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: schemaProperties,
              },
            }
        });
        
        const text = response.text.trim();
        setAnalysis(JSON.parse(text));

      } catch (e) {
        console.error(e);
        setError(t.error);
      } finally {
        setLoading(false);
      }
    };

    generateResult();
  }, [chakraScores, t, language]);
  
  const chartData = chakraScores.map(cs => ({
      subject: cs.name.replace(' Chakra', ''),
      A: cs.score,
      fullMark: 100,
  }));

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
        pdf.save('chakra-analysis-report.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
    } finally {
        setIsDownloading(false);
    }
  };

  const handleFeedback = () => {
    setFeedbackSubmitted(true);
  };

  return (
    <div className="w-full max-w-6xl animate-fade-in">
        <div ref={resultsRef} className="p-4 sm:p-6 bg-black bg-opacity-30 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/30">
        <h2 className="text-3xl sm:text-4xl font-light text-center text-indigo-200 mb-6">
            {t.chakraResultsTitle}
        </h2>
        
        {loading && <p className="text-center animate-pulse min-h-[300px] flex items-center justify-center">{t.loading}</p>}
        {error && <p className="text-center text-red-400 min-h-[300px] flex items-center justify-center">{error}</p>}
        
        {!loading && !error && (
            <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="w-full h-80 sm:h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                            <PolarGrid stroke="#6366F1" strokeOpacity={0.3} />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#E0E7FF', fontSize: 14 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'transparent' }} />
                            <Radar name="Chakra Balance" dataKey="A" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
                <div className="w-full h-80 sm:h-96">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <XAxis dataKey="subject" tick={{ fill: '#E0E7FF', fontSize: 12 }} />
                            <YAxis domain={[0, 100]} tick={{ fill: '#E0E7FF', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(30, 41, 59, 0.8)',
                                    borderColor: '#8B5CF6',
                                    color: '#E0E7FF',
                                    borderRadius: '0.5rem'
                                }}
                                cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
                            />
                            <Bar dataKey="A" name="Score" radius={[4, 4, 0, 0]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={chakraScores[index].color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-indigo-100">
                {chakraScores.map(chakra => (
                <div key={chakra.chakraId} className="p-4 rounded-lg border" style={{borderColor: chakra.color, backgroundColor: `${chakra.color}1A`}}>
                    <h3 className="text-xl font-bold mb-2 flex items-center" style={{color: chakra.color}}>
                        <span className="w-4 h-4 rounded-full mr-2" style={{backgroundColor: chakra.color}}></span>
                        {chakra.name} ({chakra.score}%)
                    </h3>
                    <div className="prose prose-sm prose-invert max-w-none">
                        {analysis[chakra.chakraId] ? (
                        <Markdown>{analysis[chakra.chakraId]}</Markdown>
                        ) : (
                        <p>Analysis not available.</p>
                        )}
                    </div>
                </div>
                ))}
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
            </>
        )}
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

export default ResultsDisplay;