import React from 'react';
import { CloseIcon, SalesforceIcon } from './icons';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 relative flex flex-col animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 text-center">
            <SalesforceIcon className="h-10 w-10 text-salesforce-blue mx-auto mb-2"/>
            <h2 id="about-modal-title" className="text-2xl font-bold text-slate-900">
                About CRM Success OS
            </h2>
        </div>
        
        <div className="p-8 flex-grow overflow-y-auto">
            <p className="text-slate-600 leading-relaxed mb-6">
                CRM Success OS is your AI Transformation Partner for the entire CRM ecosystem. It goes beyond traditional Salesforce planning by leveraging industry-specialized AI to generate holistic success plans. From initial strategy and architecture to execution, optimization, and connecting you with a network of expert partners, it's designed to accelerate every phase of your CRM lifecycle.
            </p>
            <p className="text-slate-600 leading-relaxed">
                Our goal is to empower architects, consultants, and business leaders to deliver high-impact transformations with greater efficiency, strategic insight, and a clear path to demonstrating value.
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                <img src="https://carhostinggurus.com/wp-content/uploads/2025/09/6756-1.png" alt="CRM Success OS Logo" className="h-24 w-auto mx-auto" />
                <h3 className="font-bold text-slate-800 text-lg mt-4">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed mt-2 max-w-md mx-auto">
                    To empower professionals with intelligent tools that bridge the gap between strategy and execution. We believe in building solutions that are not only powerful but also intuitive, enabling our users to achieve their goals faster and with greater confidence.
                </p>
            </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-b-2xl text-center">
            <button
                onClick={onClose}
                className="bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
                Close
            </button>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" aria-label="Close">
            <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};