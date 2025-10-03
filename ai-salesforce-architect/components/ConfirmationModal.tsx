import React from 'react';
import { CloseIcon, ShieldExclamationIcon, CheckCircleIcon } from './icons';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'default';
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
}) => {
  if (!isOpen) return null;

  const confirmButtonClass = variant === 'danger'
    ? 'bg-red-600 hover:bg-red-700'
    : 'bg-salesforce-blue hover:bg-blue-700';
    
  const Icon = variant === 'danger' 
    ? <ShieldExclamationIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
    : <CheckCircleIcon className="h-12 w-12 text-salesforce-blue mx-auto mb-4" />

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md m-4 relative flex flex-col animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 text-center">
          {Icon}
          <h2 id="confirmation-modal-title" className="text-xl font-bold text-slate-900">{title}</h2>
          <p className="mt-2 text-slate-600">{message}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-b-2xl flex justify-center gap-4">
          <button
            onClick={onClose}
            className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-2 px-6 rounded-lg transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`${confirmButtonClass} text-white font-bold py-2 px-6 rounded-lg transition-colors`}
          >
            {confirmText}
          </button>
        </div>
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200" aria-label="Close">
          <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};
