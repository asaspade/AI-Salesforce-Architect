import React, { useState, useMemo } from 'react';
import { PlanVersion, Instruction } from '../types';
import { CloseIcon, DocumentTextIcon, CodeBracketIcon, EyeIcon as DiagramIcon } from './icons';
import { compareBuilds } from '../utils/diff';
import { InteractiveDiagram } from './InteractiveDiagram';

interface VersionComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  versions: [PlanVersion, PlanVersion] | null;
}

type ActiveTab = 'instructions' | 'metadata' | 'diagram';

export const VersionComparisonModal: React.FC<VersionComparisonModalProps> = ({ isOpen, onClose, versions }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('instructions');

  const diffResult = useMemo(() => {
    if (!versions) return null;
    return compareBuilds(versions[0].build, versions[1].build);
  }, [versions]);

  if (!isOpen || !versions || !diffResult) return null;
  
  const versionA = versions[0];
  const versionB = versions[1];

  const renderInstructions = () => (
    <div className="space-y-2">
        <div className="grid grid-cols-2 gap-4 sticky top-0 bg-slate-100 py-2 px-4 border-b border-slate-300">
            <h4 className="font-semibold text-slate-700">Version from {new Date(versionA.createdAt).toLocaleDateString()}</h4>
            <h4 className="font-semibold text-slate-700">Version from {new Date(versionB.createdAt).toLocaleDateString()}</h4>
        </div>
        {diffResult.instructions.map((item, index) => {
            let bgColor = 'bg-white';
            let borderColor = 'border-transparent';
            if (item.type === 'added') { bgColor = 'bg-green-50'; borderColor = 'border-green-200'; }
            if (item.type === 'removed') { bgColor = 'bg-red-50'; borderColor = 'border-red-200'; }
            if (item.type === 'changed') { bgColor = 'bg-yellow-50'; borderColor = 'border-yellow-200'; }

            const renderInstruction = (inst: Instruction | undefined) => {
                if (!inst) return <div className="min-h-[2rem]"></div>;
                const parts = inst.text.split(':');
                const title = parts.length > 1 ? parts[0] : null;
                const description = parts.length > 1 ? parts.slice(1).join(':').trim() : inst.text;
                return (
                    <div>
                        {title && <p className="font-bold text-slate-800">{title}</p>}
                        <p className="text-slate-600 text-sm">{description}</p>
                    </div>
                );
            };

            return (
                <div key={index} className={`grid grid-cols-2 gap-4 p-3 rounded-md text-sm border ${borderColor} ${bgColor}`}>
                    {renderInstruction(item.versionA)}
                    {renderInstruction(item.versionB)}
                </div>
            );
        })}
    </div>
  );
  
  const renderMetadata = () => (
     <div className="space-y-4">
        <div>
            <h4 className="font-semibold text-slate-800 mb-2">package.xml</h4>
            {diffResult.metadata.packageXml.hasChanged ? (
                <div className="grid grid-cols-2 gap-4">
                    <pre className="bg-red-50 text-xs p-2 rounded border border-red-200 overflow-x-auto"><code>{versionA.build.metadataExport.packageXml}</code></pre>
                    <pre className="bg-green-50 text-xs p-2 rounded border border-green-200 overflow-x-auto"><code>{versionB.build.metadataExport.packageXml}</code></pre>
                </div>
            ) : (
                <p className="text-sm text-slate-500 p-3 bg-slate-100 rounded">No changes detected.</p>
            )}
        </div>
        <div>
            <h4 className="font-semibold text-slate-800 mb-2">Custom Objects</h4>
            <div className="space-y-2">
                {diffResult.metadata.objectXml.map((item, index) => {
                     let bgColor = 'bg-white';
                     if (item.type === 'added') bgColor = 'bg-green-50';
                     if (item.type === 'removed') bgColor = 'bg-red-50';
                     if (item.type === 'changed') bgColor = 'bg-yellow-50';

                     return (
                        <details key={index} className={`p-3 rounded-md ${bgColor}`}>
                            <summary className="font-mono text-sm cursor-pointer font-medium">{item.name}.object-meta.xml <span className="text-xs uppercase font-sans font-bold text-slate-500 ml-2">{item.type}</span></summary>
                            <div className="grid grid-cols-2 gap-4 mt-2 pt-2 border-t border-slate-200">
                                <pre className="text-xs p-2 rounded bg-white overflow-x-auto max-h-80"><code>{item.versionA || 'N/A'}</code></pre>
                                <pre className="text-xs p-2 rounded bg-white overflow-x-auto max-h-80"><code>{item.versionB || 'N/A'}</code></pre>
                            </div>
                        </details>
                     );
                })}
            </div>
        </div>
     </div>
  );

  const renderDiagrams = () => (
    <div className="grid grid-cols-2 gap-4 h-full">
        <div className="flex flex-col h-full">
            <h4 className="font-semibold text-slate-700 text-center mb-2">Version from {new Date(versionA.createdAt).toLocaleDateString()}</h4>
            <div className="flex-grow rounded-lg overflow-hidden border border-slate-300">
                <InteractiveDiagram svgString={diffResult.diagrams.versionA} />
            </div>
        </div>
        <div className="flex flex-col h-full">
            <h4 className="font-semibold text-slate-700 text-center mb-2">Version from {new Date(versionB.createdAt).toLocaleDateString()}</h4>
            <div className="flex-grow rounded-lg overflow-hidden border border-slate-300">
                <InteractiveDiagram svgString={diffResult.diagrams.versionB} />
            </div>
        </div>
    </div>
  );


  const renderContent = () => {
    switch(activeTab) {
      case 'instructions': return renderInstructions();
      case 'metadata': return renderMetadata();
      case 'diagram': return renderDiagrams();
      default: return null;
    }
  };
  
  const TabButton: React.FC<{ tab: ActiveTab; label: string; icon: React.ReactNode }> = ({ tab, label, icon }) => (
    <button
        onClick={() => setActiveTab(tab)}
        className={`${
            activeTab === tab
            ? 'border-salesforce-blue text-salesforce-blue bg-blue-50'
            : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-200'
        } whitespace-nowrap py-3 px-4 border-b-2 font-medium text-sm flex items-center gap-2 rounded-t-md transition-colors`}
    >
        {icon}
        {label}
    </button>
  );

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-slate-100 rounded-2xl shadow-2xl w-full max-w-7xl m-4 relative flex flex-col h-full max-h-[90vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-300 bg-white/70 backdrop-blur-sm rounded-t-2xl">
          <h2 className="text-xl font-bold text-slate-900">Compare Plan Versions</h2>
           <p className="text-sm text-slate-500">
                Comparing version from <strong>{new Date(versionA.createdAt).toLocaleString()}</strong> with version from <strong>{new Date(versionB.createdAt).toLocaleString()}</strong>
           </p>
        </div>
        
        <div className="px-4 pt-2 border-b border-slate-300 bg-white/70 backdrop-blur-sm">
            <nav className="-mb-px flex space-x-2" aria-label="Tabs">
                <TabButton tab="instructions" label="Instructions" icon={<DocumentTextIcon className="h-5 w-5" />} />
                <TabButton tab="metadata" label="Metadata" icon={<CodeBracketIcon className="h-5 w-5" />} />
                <TabButton tab="diagram" label="Diagrams" icon={<DiagramIcon className="h-5 w-5" />} />
            </nav>
        </div>

        <div className="p-4 flex-grow overflow-y-auto">
          {renderContent()}
        </div>
        
        <div className="p-4 bg-white/70 backdrop-blur-sm rounded-b-2xl border-t border-slate-300 text-center">
            <button
                onClick={onClose}
                className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
                Close
            </button>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200 bg-white/50" aria-label="Close">
            <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};
