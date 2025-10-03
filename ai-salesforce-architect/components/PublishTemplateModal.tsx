import React, { useState } from 'react';
import { CloseIcon } from './icons';

interface PublishTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (details: { name: string; description: string; author: string }) => void;
}

export const PublishTemplateModal: React.FC<PublishTemplateModalProps> = ({ isOpen, onClose, onPublish }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;
    onPublish({ name, description, author: author.trim() || 'Anonymous' });
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 relative flex flex-col animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">Publish Blueprint as Template</h2>
          <p className="text-sm text-slate-500 mt-1">Share your solution with the community.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
                <label htmlFor="template-name" className="block text-sm font-medium text-slate-700">Template Name</label>
                <input
                    type="text"
                    id="template-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue focus:border-salesforce-blue"
                    placeholder="e.g., HIPAA-Compliant Patient Portal"
                    required
                />
            </div>
            <div>
                <label htmlFor="template-description" className="block text-sm font-medium text-slate-700">Description</label>
                <textarea
                    id="template-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue focus:border-salesforce-blue"
                    placeholder="A brief summary of what this blueprint does and its key features."
                    required
                />
            </div>
            <div>
                <label htmlFor="template-author" className="block text-sm font-medium text-slate-700">Author / Credit (Optional)</label>
                <input
                    type="text"
                    id="template-author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue focus:border-salesforce-blue"
                    placeholder="Your Name or Company"
                />
            </div>
            <div className="pt-2 flex justify-end gap-3">
                 <button type="button" onClick={onClose} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg text-sm">Cancel</button>
                 <button type="submit" className="bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm">Publish</button>
            </div>
        </form>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200" aria-label="Close">
            <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};
