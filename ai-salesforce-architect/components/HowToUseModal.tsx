import React from 'react';
import { CloseIcon, ChartBarIcon, DocumentTextIcon, BriefcaseIcon, SaveIcon, ShareIcon, LightbulbIcon, SparklesIcon, ShieldCheckIcon, DownloadIcon, GaugeIcon, TrendingUpIcon, ServerStackIcon, CodeBracketIcon, BeakerIcon, AcademicCapIcon } from './icons';

interface HowToUseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToUseModal: React.FC<HowToUseModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-use-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl m-4 relative flex flex-col h-full max-h-[90vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 text-center">
            <h2 id="how-to-use-title" className="text-2xl font-bold text-slate-900">
                Your Guide to the AI Enterprise Architect
            </h2>
        </div>
        
        <div className="p-8 flex-grow overflow-y-auto space-y-8">
            <ol className="space-y-8">
                {/* Step 1 */}
                <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-salesforce-blue text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
                    <div>
                        <h4 className="text-lg font-semibold text-slate-900">Define Your Vision</h4>
                        <p className="text-slate-600 mt-1">Start by telling the AI what you want to achieve. A clear, outcome-focused prompt is key to a great result.</p>
                        <div className="mt-3 bg-blue-50 border-l-4 border-salesforce-blue p-3 rounded-r-lg">
                            <p className="text-sm text-blue-800"><LightbulbIcon className="inline h-4 w-4 mr-1"/><strong>Pro Tip:</strong> First, use the "Specialize by Industry" dropdown to tailor the AI's knowledge. Then, describe a business problem. Instead of "build a sales app," try "Create a system for a Government agency to manage grant applications, track funding, and report on outcomes with Tableau dashboards."</p>
                        </div>
                    </div>
                </li>
                {/* Step 2 */}
                <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-salesforce-blue text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
                    <div>
                        <h4 className="text-lg font-semibold text-slate-900">Master Your Blueprint</h4>
                        <p className="text-slate-600 mt-1">The AI will generate a multi-tabbed blueprint. Each tab serves a specific audience and purpose:</p>
                        <ul className="mt-3 space-y-3 text-sm">
                            <li className="flex items-start gap-2 text-slate-600"><ChartBarIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>Impact Report:</strong> The executive view. Use the Tableau dashboards and ROI charts to justify the project's value to stakeholders.</li>
                            <li className="flex items-start gap-2 text-slate-600"><ServerStackIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>System Architecture:</strong> The technical overview. Review the interactive data models for Salesforce, Azure, and other systems.</li>
                            <li className="flex items-start gap-2 text-slate-600"><DocumentTextIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>Build Plan:</strong> Your implementation guide. Follow the step-by-step instructions and use the expert flags to identify complex tasks.</li>
                             <li className="flex items-start gap-2 text-slate-600"><ShieldCheckIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>Compliance & Security:</strong> For regulated industries. This tab provides an AI-generated audit against standards like FedRAMP and NIST.</li>
                            <li className="flex items-start gap-2 text-slate-600"><GaugeIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>Optimization & Health:</strong> The intelligence layer. Check the Org Health Score™, review the Proactive Risk Radar, and use the ROI Tracker template.</li>
                             <li className="flex items-start gap-2 text-slate-600"><CodeBracketIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>Deployment & Data:</strong> Your project accelerators. Get deployable metadata, UAT test cases, and a full data migration strategy.</li>
                            <li className="flex items-start gap-2 text-slate-600"><AcademicCapIcon className="h-4 w-4 text-salesforce-blue mt-0.5 flex-shrink-0"/><strong>Strategy & Adoption:</strong> Drive success post-launch with persona-based advice from the AI Coach and a ready-made Executive Pitch Deck.</li>
                        </ul>
                    </div>
                </li>
                {/* Step 3 */}
                <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-salesforce-blue text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
                    <div>
                        <h4 className="text-lg font-semibold text-slate-900">Execute with Confidence</h4>
                        <p className="text-slate-600 mt-1">Use the generated assets to accelerate your project and reduce risk.</p>
                         <ul className="mt-3 space-y-2 text-sm">
                            <li className="flex items-start gap-2 text-slate-600"><DownloadIcon className="h-4 w-4 text-green-500 mt-0.5"/><strong>Deployable Metadata:</strong> Use the XML files in the "Deployment" tab to get a head start on your Salesforce configuration.</li>
                            <li className="flex items-start gap-2 text-slate-600"><BeakerIcon className="h-4 w-4 text-green-500 mt-0.5"/><strong>Test Cases:</strong> Hand the UAT scripts to your business users to ensure the build meets their requirements.</li>
                            <li className="flex items-start gap-2 text-slate-600"><BriefcaseIcon className="h-4 w-4 text-green-500 mt-0.5"/><strong>Go-to-Market:</strong> If you're a consultant, use the evaluation, pricing, and pitch deck to frame your proposal and win the deal.</li>
                        </ul>
                    </div>
                </li>
                {/* Step 4 */}
                <li className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-salesforce-blue text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
                    <div>
                        <h4 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                            Manage & Collaborate
                        </h4>
                        <p className="text-slate-600 mt-1">Use the controls at the bottom of the results page and in the header to manage your work.</p>
                         <ul className="mt-3 space-y-2 text-sm">
                            <li className="flex items-start gap-2 text-slate-600"><SaveIcon className="h-4 w-4 text-amber-500 mt-0.5"/><strong>Save & Version:</strong> Save your plan to access it later. If you re-generate from a saved plan, you can save it as a new version and compare changes.</li>
                            <li className="flex items-start gap-2 text-slate-600"><ShareIcon className="h-4 w-4 text-amber-500 mt-0.5"/><strong>Share:</strong> Generate a unique, compressed link to share your complete blueprint with clients or colleagues for review.</li>
                            <li className="flex items-start gap-2 text-slate-600"><SparklesIcon className="h-4 w-4 text-amber-500 mt-0.5"/><strong>AI Lead Generator:</strong> Use the Bullseye icon in the header to generate a list of ideal customer profiles based on your prompt.</li>
                        </ul>
                    </div>
                </li>
            </ol>
            
            <div className="mt-8 pt-6 border-t border-slate-200">
                <h4 className="text-lg font-bold text-center text-slate-800">🔥 The Big Idea</h4>
                <blockquote className="mt-3 text-center text-slate-600 italic bg-slate-100 p-4 rounded-lg border border-slate-200">
                    “This is your always-on AI partner for enterprise transformation. Go from a complex business goal to a complete, compliant, and executable multi-cloud plan in minutes.”
                </blockquote>
            </div>

        </div>

        <div className="p-4 bg-slate-50 rounded-b-2xl text-center">
            <button
                onClick={onClose}
                className="bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
                Got It, Let's Build!
            </button>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" aria-label="Close">
            <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};