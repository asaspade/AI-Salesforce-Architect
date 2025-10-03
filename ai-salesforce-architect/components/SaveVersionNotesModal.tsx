import React, { useState } from 'react';
import { CloseIcon } from './icons';

interface SaveVersionNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (notes: string) => void;
}

export const SaveVersionNotesModal: React.FC<SaveVersionNotesModalProps> = ({ isOpen, onClose, onSave }) => {
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(notes);
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-notes-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 relative flex flex-col animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <h2 id="save-notes-title" className="text-2xl font-bold text-slate-900">Save New Version</h2>
          <p className="text-sm text-slate-500 mt-1">Add a brief summary of your changes for this version.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
                <label htmlFor="version-notes" className="block text-sm font-medium text-slate-700">Version Notes (Optional)</label>
                <textarea
                    id="version-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue focus:border-salesforce-blue"
                    placeholder="e.g., Added custom objects for invoice tracking and updated the permission set."
                    autoFocus
                />
            </div>
            <div className="pt-2 flex justify-end gap-3">
                 <button type="button" onClick={onClose} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg text-sm">Cancel</button>
                 <button type="submit" className="bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm">Save Version</button>
            </div>
        </form>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200" aria-label="Close">
            <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};