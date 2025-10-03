import React from 'react';
import { CloseIcon, MailIcon, LinkedInIcon } from './icons';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 relative flex flex-col animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 text-center">
          <h2 id="contact-modal-title" className="text-2xl font-bold text-slate-900">Contact Us</h2>
          <p className="text-slate-500 mt-1">We'd love to hear your feedback!</p>
        </div>
        
        <div className="p-8 flex-grow">
            <p className="text-slate-600 leading-relaxed text-center mb-8">
                For questions, feature requests, or partnership inquiries, please reach out.
            </p>
            <div className="space-y-4">
                <a href="mailto:contact@luxautomaton.com" className="flex items-center gap-4 p-4 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200">
                    <MailIcon className="h-6 w-6 text-slate-500" />
                    <div>
                        <p className="font-semibold text-slate-800">Email</p>
                        <p className="text-salesforce-blue">contact@luxautomaton.com</p>
                    </div>
                </a>
                 <a href="https://www.linkedin.com/in/asa-spade-3a7554240/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200">
                    <LinkedInIcon className="h-6 w-6 text-slate-500" />
                    <div>
                        <p className="font-semibold text-slate-800">LinkedIn</p>
                        <p className="text-salesforce-blue">Connect with the Creator</p>
                    </div>
                </a>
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