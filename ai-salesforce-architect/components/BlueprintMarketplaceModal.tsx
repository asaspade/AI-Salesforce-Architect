import React from 'react';
import { BlueprintTemplate } from '../types';
import { CloseIcon, BuildingStorefrontIcon } from './icons';

interface BlueprintMarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  templates: BlueprintTemplate[];
  onUseTemplate: (template: BlueprintTemplate) => void;
}

export const BlueprintMarketplaceModal: React.FC<BlueprintMarketplaceModalProps> = ({ isOpen, onClose, templates, onUseTemplate }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl m-4 relative flex flex-col h-full max-h-[90vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <BuildingStorefrontIcon className="h-8 w-8 text-salesforce-blue" />
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Blueprint Marketplace</h2>
              <p className="text-sm text-slate-500">Explore and use pre-built solutions from the community.</p>
            </div>
          </div>
        </div>

        <div className="p-6 flex-grow overflow-y-auto bg-slate-50/50">
          {templates.length === 0 ? (
            <div className="text-center py-16">
              <BuildingStorefrontIcon className="h-16 w-16 text-slate-300 mx-auto" />
              <h3 className="mt-4 text-xl font-semibold text-slate-700">The Marketplace is Growing</h3>
              <p className="text-slate-500 mt-2 max-w-md mx-auto">This is where community-shared solutions will appear. Be the first to contribute and help others build faster!</p>
              <p className="text-sm text-slate-400 mt-2">Generate a plan and click the <span className="font-bold text-slate-600">"Publish as Template"</span> button to share your blueprint.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {templates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(template => (
                <div key={template.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col hover:border-salesforce-blue hover:shadow-lg transition-all">
                    <div className="flex-grow">
                        <h3 className="font-bold text-slate-800">{template.name}</h3>
                        <p className="text-xs text-slate-400 mt-1">By {template.author}</p>
                        <p className="text-sm text-slate-600 mt-3 line-clamp-3">{template.description}</p>
                    </div>
                  <button
                    onClick={() => onUseTemplate(template)}
                    className="mt-4 w-full bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-lg text-sm transition-colors"
                  >
                    Use Template
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
         <div className="p-4 bg-slate-50 rounded-b-2xl text-center">
            <button
                onClick={onClose}
                className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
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