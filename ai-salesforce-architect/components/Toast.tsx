import React, { useEffect } from 'react';
import { CheckCircleIcon, InfoIcon } from './icons';

interface ToastProps {
  message: string;
  type: 'success' | 'info';
  onClose: () => void;
}

const icons = {
  success: <CheckCircleIcon className="h-6 w-6 text-green-500" />,
  info: <InfoIcon className="h-6 w-6 text-blue-500" />,
};

const colors = {
  success: 'bg-green-50 border-green-200 text-green-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
};

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className={`fixed top-5 right-5 z-[100] max-w-sm w-full p-4 rounded-xl shadow-lg border animate-fade-in ${colors[type]}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{icons[type]}</div>
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
};
