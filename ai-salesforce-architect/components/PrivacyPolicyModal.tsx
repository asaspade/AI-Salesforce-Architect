import React from 'react';
import { CloseIcon } from './icons';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl m-4 relative flex flex-col h-full max-h-[85vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <h2 id="privacy-modal-title" className="text-2xl font-bold text-slate-900">Privacy Policy</h2>
        </div>

        <div className="p-8 flex-grow overflow-y-auto text-slate-600 space-y-4">
            <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
            <p>This Privacy Policy describes how your information is handled when you use The Ultimate Salesforce Architect ("the App").</p>

            <h3 className="text-lg font-bold text-slate-800 pt-2">1. Information We Collect</h3>
            <p><strong>User Prompts:</strong> We process the text prompts you enter to generate build plans. This data is sent to a third-party AI service (Google Gemini API) to fulfill your request. We do not store your prompts on our servers after the request is completed.</p>
            <p><strong>Saved Plans:</strong> If you use the "Save Plan" feature, the generated build plan data is stored exclusively in your web browser's Local Storage. This data is not transmitted to or stored on our servers.</p>
            <p><strong>Analytics:</strong> This is a demo app and does not currently use any analytics or tracking cookies.</p>

            <h3 className="text-lg font-bold text-slate-800 pt-2">2. How We Use Information</h3>
            <p>The information you provide is used solely for the purpose of operating the App's features, such as generating content and saving plans locally on your device.</p>
            
            <h3 className="text-lg font-bold text-slate-800 pt-2">3. Data Sharing</h3>
            <p>Your prompts are shared with the Google Gemini API to generate content. We do not share your data with any other third parties. We are not responsible for the privacy practices of our API providers.</p>

            <h3 className="text-lg font-bold text-slate-800 pt-2">4. Data Security</h3>
            <p>We take reasonable measures to protect the information transmitted through our app, but we cannot guarantee its absolute security. Data saved locally is as secure as your own device and browser.</p>

            <h3 className="text-lg font-bold text-slate-800 pt-2">5. Your Rights</h3>
            <p>You can clear any saved build plans by deleting them within the app or by clearing your browser's Local Storage for this site.</p>
        </div>

        <div className="p-4 bg-slate-50 rounded-b-2xl text-center">
            <button onClick={onClose} className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">Close</button>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" aria-label="Close">
          <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};