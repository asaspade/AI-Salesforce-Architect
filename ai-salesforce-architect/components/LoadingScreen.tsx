import React, { useState, useEffect } from 'react';
import { SpinnerIcon } from './icons';

const defaultLoadingMessages = [
  "Consulting with our AI Salesforce architect...",
  "Designing the optimal data model schema...",
  "Generating the SVG data model diagram...",
  "Drafting detailed step-by-step instructions...",
  "Compiling the executive summary for the report...",
  "Analyzing key business value drivers...",
  "Projecting KPI improvements...",
  "Generating interactive data visualizations...",
  "Formulating the go-to-market strategy...",
  "Estimating project pricing and timeline...",
  "Polishing the final blueprint...",
  "Almost there, preparing your build plan...",
];

interface LoadingScreenProps {
  title?: string;
  messages?: string[];
  showProgressBar?: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
    title = "Generating Your Build Plan", 
    messages = defaultLoadingMessages,
    showProgressBar = true,
}) => {
  const [message, setMessage] = useState(messages[0] || '');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (messages.length > 1) {
        const messageInterval = setInterval(() => {
        setMessage(prevMessage => {
            const currentIndex = messages.indexOf(prevMessage);
            const nextIndex = (currentIndex + 1) % messages.length;
            return messages[nextIndex];
        });
        }, 2500);

        return () => clearInterval(messageInterval);
    }
  }, [messages]);

  useEffect(() => {
    if (showProgressBar) {
        // This simulates a progress bar that slows down as it approaches 99%
        const progressInterval = setInterval(() => {
        setProgress(prev => {
            if (prev < 99) {
            const increment = (100 - prev) / 40; // Slow down as it gets closer
            return Math.min(prev + increment, 99);
            }
            clearInterval(progressInterval);
            return 99;
        });
        }, 150);

        return () => clearInterval(progressInterval);
    }
  }, [showProgressBar]);


  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
      <SpinnerIcon className="h-16 w-16 text-salesforce-blue animate-pulse-fast" />
      <h2 className="text-2xl font-semibold text-slate-700 mt-6">{title}</h2>
      
      {showProgressBar ? (
        <div className="w-full max-w-md mt-6 px-4">
            <div className="flex justify-between items-center mb-1 text-sm">
            <p className="text-slate-500 transition-opacity duration-500">{message}</p>
            <p className="text-slate-600 font-semibold">{Math.floor(progress)}%</p>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div 
                className="bg-salesforce-blue h-2.5 rounded-full transition-all duration-200 ease-linear" 
                style={{ width: `${progress}%` }}
            ></div>
            </div>
            <p className="text-xs text-slate-500 mt-3 animate-pulse">Please be patient as I build this for you. This may take a few moments.</p>
        </div>
        ) : (
            messages.length > 0 && <p className="text-slate-500 mt-4 transition-opacity duration-500">{message}</p>
        )}
    </div>
  );
};