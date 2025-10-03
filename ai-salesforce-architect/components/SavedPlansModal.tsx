import React, { useState } from 'react';
import { SavedPlan, PlanVersion } from '../types';
import { CloseIcon, TrashIcon, EyeIcon, BeakerIcon, SaveIcon } from './icons';

interface SavedPlansModalProps {
  isOpen: boolean;
  onClose: () => void;
  plans: SavedPlan[];
  onView: (plan: SavedPlan, version: PlanVersion) => void;
  onDelete: (id: string) => void;
  onCompare: (versions: [PlanVersion, PlanVersion]) => void;
}

export const SavedPlansModal: React.FC<SavedPlansModalProps> = ({ isOpen, onClose, plans, onView, onDelete, onCompare }) => {
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);
  const [comparisonSelection, setComparisonSelection] = useState<{ planId: string | null; versions: PlanVersion[] }>({ planId: null, versions: [] });

  if (!isOpen) return null;

  const toggleExpand = (planId: string) => {
    setExpandedPlanId(prevId => (prevId === planId ? null : planId));
  };
  
  const handleVersionSelect = (plan: SavedPlan, version: PlanVersion) => {
    setComparisonSelection(prev => {
      // If selecting from a different plan, reset selection to start fresh
      if (prev.planId !== null && prev.planId !== plan.id) {
        return { planId: plan.id, versions: [version] };
      }

      const isSelected = prev.versions.some(v => v.versionId === version.versionId);
      let newVersions: PlanVersion[];

      if (isSelected) {
        newVersions = prev.versions.filter(v => v.versionId !== version.versionId);
      } else {
        // Allow selecting up to 2 versions
        if (prev.versions.length < 2) {
          newVersions = [...prev.versions, version];
        } else {
          // If 2 are already selected, replace the last-selected one
          newVersions = [prev.versions[0], version];
        }
      }
      
      const newPlanId = newVersions.length > 0 ? plan.id : null;
      return { planId: newPlanId, versions: newVersions };
    });
  };

  const handleCompareClick = () => {
    if (comparisonSelection.versions.length === 2) {
      // Sort by creation date to have a consistent order [old, new]
      const sortedVersions = [...comparisonSelection.versions].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      onCompare(sortedVersions as [PlanVersion, PlanVersion]);
    }
  };


  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-plans-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl m-4 relative flex flex-col h-full max-h-[80vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <h2 id="saved-plans-title" className="text-2xl font-bold text-slate-900">Saved Build Plans</h2>
        </div>

        <div className="p-6 flex-grow overflow-y-auto">
          {plans.length === 0 ? (
            <div className="text-center py-12">
              <SaveIcon className="h-16 w-16 text-slate-300 mx-auto" />
              <h3 className="mt-4 text-xl font-semibold text-slate-700">No Saved Plans Found</h3>
              <p className="text-slate-500 mt-2">Your generated build plans will appear here once you save them.</p>
              <p className="text-sm text-slate-400 mt-1">After generating a plan, click the <span className="font-bold text-salesforce-blue">"Save Plan"</span> button to keep it for later.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {plans.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).map(plan => (
                <li key={plan.id} className="bg-slate-50 rounded-lg border border-slate-200 transition-shadow hover:shadow-md">
                  <div className="p-4 flex items-center justify-between gap-4 cursor-pointer" onClick={() => toggleExpand(plan.id)}>
                    <div className="flex-grow overflow-hidden">
                      <p className="font-semibold text-slate-800 truncate" title={plan.prompt}>{plan.prompt}</p>
                      <p className="text-sm text-slate-500">
                        {plan.versions.length} version(s) &bull; Last updated on {new Date(plan.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                       <button
                        onClick={(e) => { e.stopPropagation(); onDelete(plan.id); }}
                        className="p-2 rounded-full text-red-500 hover:bg-red-100 transition-colors"
                        aria-label="Delete plan"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                      <svg className={`h-5 w-5 text-slate-500 transition-transform ${expandedPlanId === plan.id ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  {expandedPlanId === plan.id && (
                    <div className="px-4 pb-4 animate-fade-in" style={{ animationDuration: '300ms' }}>
                        <ul className="space-y-2 border-t border-slate-200 pt-3">
                            {plan.versions.slice().reverse().map((version, index) => {
                                const isSelected = comparisonSelection.versions.some(v => v.versionId === version.versionId);
                                const isSelectable = comparisonSelection.planId === null || comparisonSelection.planId === plan.id;

                                return (
                                <li key={version.versionId} className="bg-white p-3 rounded-md border border-slate-200 flex flex-col">
                                    <div className="flex items-start sm:items-center justify-between gap-3">
                                        <div className="flex-grow">
                                            <p className="font-medium text-sm text-slate-700">
                                                Version {plan.versions.length - index} 
                                                <span className="ml-2 text-xs font-normal text-slate-400">({new Date(version.createdAt).toLocaleString()})</span>
                                            </p>
                                            <p className="text-xs text-slate-500 truncate italic" title={version.prompt}>"{version.prompt}"</p>
                                        </div>
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <div className="flex items-center gap-2 p-1.5 rounded-full bg-slate-100" onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    className="h-4 w-4 rounded border-slate-300 text-salesforce-blue focus:ring-salesforce-blue disabled:opacity-50"
                                                    checked={isSelected}
                                                    disabled={!isSelectable && !isSelected}
                                                    onChange={() => handleVersionSelect(plan, version)}
                                                    aria-label={`Select version ${plan.versions.length - index} for comparison`}
                                                />
                                                <button
                                                  onClick={() => onView(plan, version)}
                                                  className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-600 font-semibold py-1 px-2 rounded-full text-xs transition-colors border border-slate-200"
                                                >
                                                  <EyeIcon className="h-4 w-4" /> Load
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    {version.notes && (
                                        <div className="mt-2 pt-2 border-t border-slate-200/60">
                                            <p className="text-xs font-semibold text-slate-500">Notes:</p>
                                            <p className="text-sm text-slate-600 whitespace-pre-wrap mt-1">{version.notes}</p>
                                        </div>
                                    )}
                                </li>
                            )})}
                        </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
         <div className="p-4 bg-slate-50 rounded-b-2xl flex justify-between items-center">
            <button
                onClick={handleCompareClick}
                disabled={comparisonSelection.versions.length !== 2}
                className="flex items-center gap-2 bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-all disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
                <BeakerIcon className="h-5 w-5" />
                Compare ({comparisonSelection.versions.length}/2)
            </button>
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