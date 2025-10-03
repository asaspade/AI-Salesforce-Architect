

import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { SalesforceBuild, CertifiedExpert, ProjectedOutcome, Instruction, UserRole } from '../types';
import { ResetIcon, DocumentTextIcon, ChartBarIcon, DownloadIcon, ExpandIcon, CloseIcon, BriefcaseIcon, CheckCircleIcon, ShieldCheckIcon, UsersIcon, SaveIcon, ShareIcon, CalendarIcon, AcademicCapIcon, WrenchScrewdriverIcon, PresentationChartBarIcon, ClipboardDocumentIcon, CodeBracketIcon, BeakerIcon, ArrowPathIcon, BookOpenIcon, ClipboardDocumentCheckIcon, GaugeIcon, ShieldExclamationIcon, TrendingUpIcon, UserGroupIcon, StarIcon, MailIcon, ServerStackIcon, TableauIcon, AzureIcon, ChevronDownIcon, InfoIcon, ArrowsRightLeftIcon, DatabaseIcon, SpinnerIcon, QuestionMarkCircleIcon, SparklesIcon } from './icons';
import { InteractiveDiagram } from './InteractiveDiagram';
import { InteractiveChart } from './InteractiveChart';
import { ProjectedOutcomeChart } from './ProjectedOutcomeChart';
import { ExecutiveScorecard, KpiBulletChart, ImplementationGanttChart } from './TableauDashboards';
import { refineExecutiveSummary } from '../services/geminiService';
import * as firebaseService from '../services/firebaseService';


interface ResultsScreenProps {
  prompt: string;
  buildResult: SalesforceBuild;
  onReset: () => void;
  onSave: () => void;
  saveState: 'unsaved' | 'saved_latest' | 'saved_old';
  onUpdate: (build: SalesforceBuild) => void;
  currentUserRole: UserRole;
  isOffline?: boolean;
}

type ActiveTab = 'report' | 'architecture' | 'integrations' | 'dataPlatform' | 'plan' | 'deployment' | 'optimization' | 'compliance' | 'strategy' | 'evaluation';

const allTabs: { id: ActiveTab; label: string; icon: React.ReactNode; adminOnly?: boolean }[] = [
    { id: 'report', label: 'Impact Report', icon: <ChartBarIcon className="h-5 w-5"/> },
    { id: 'architecture', label: 'System Architecture', icon: <ServerStackIcon className="h-5 w-5"/> },
    { id: 'integrations', label: 'Integrations', icon: <ArrowsRightLeftIcon className="h-5 w-5"/> },
    { id: 'dataPlatform', label: 'Data Platform', icon: <AzureIcon className="h-5 w-5"/> },
    { id: 'plan', label: 'Build Plan', icon: <WrenchScrewdriverIcon className="h-5 w-5"/> },
    { id: 'compliance', label: 'Compliance & Security', icon: <ShieldCheckIcon className="h-5 w-5"/> },
    { id: 'optimization', label: 'Optimization & Health', icon: <GaugeIcon className="h-5 w-5"/> },
    { id: 'deployment', label: 'Deployment & Data', icon: <CodeBracketIcon className="h-5 w-5"/>, adminOnly: true },
    { id: 'strategy', label: 'Strategy & Adoption', icon: <AcademicCapIcon className="h-5 w-5"/> },
    { id: 'evaluation', label: 'Go-to-Market', icon: <BriefcaseIcon className="h-5 w-5"/>, adminOnly: true },
];

const HealthScoreGauge: React.FC<{ score: number }> = ({ score }) => {
    const circumference = 2 * Math.PI * 45; // r = 45
    const offset = circumference - (score / 100) * circumference;
    let colorClass = 'text-green-500';
    if (score < 50) colorClass = 'text-red-500';
    else if (score < 80) colorClass = 'text-yellow-500';

    return (
        <div className="relative flex items-center justify-center h-48 w-48">
            <svg className="absolute" width="100%" height="100%" viewBox="0 0 100 100">
                <circle
                    className="text-slate-200"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                />
                <circle
                    className={`${colorClass} transition-all duration-1000 ease-out`}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                    transform="rotate(-90 50 50)"
                />
            </svg>
            <div className="text-center">
                <span className={`text-4xl font-extrabold text-slate-800`}>{score}</span>
                <p className="text-xs text-slate-500">/ 100</p>
            </div>
        </div>
    );
};


export const ResultsScreen: React.FC<ResultsScreenProps> = ({ prompt, buildResult, onReset, onSave, saveState, onUpdate, currentUserRole, isOffline = false }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('report');
  const [isRefiningSummary, setIsRefiningSummary] = useState(false);
  const [fullScreenDiagram, setFullScreenDiagram] = useState<{
    isOpen: boolean;
    svgString: string;
    title: string;
  }>({ isOpen: false, svgString: '', title: '' });
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const [isPitchDeckCopied, setIsPitchDeckCopied] = useState(false);
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});
  const [expandedCheck, setExpandedCheck] = useState<string | null>(null);

  const [showCoachHighlight, setShowCoachHighlight] = useState(false);
  const [showCoachTooltip, setShowCoachTooltip] = useState(false);
  
  const navRef = useRef<HTMLElement>(null);
  const scrollPositionRef = useRef(0);

  const visibleTabs = useMemo(() => {
    if (currentUserRole === 'Admin') {
        return allTabs;
    }
    return allTabs.filter(tab => !tab.adminOnly);
  }, [currentUserRole]);

  useEffect(() => {
    // If the current active tab is no longer visible due to a role change, reset to the first visible tab.
    const isCurrentTabVisible = visibleTabs.some(tab => tab.id === activeTab);
    if (!isCurrentTabVisible) {
        setActiveTab(visibleTabs[0]?.id || 'report');
    }
  }, [visibleTabs, activeTab]);

  useEffect(() => {
    const hasSeenCoach = localStorage.getItem('hasSeenCoachFeature');
    if (!hasSeenCoach) {
      setShowCoachHighlight(true);
    }
  }, []);
  
  // Effect to restore scroll position of the tab bar after a re-render
  useEffect(() => {
    if (navRef.current) {
      // A small timeout helps ensure the DOM has settled before we restore scroll
      setTimeout(() => {
          if (navRef.current) {
              navRef.current.scrollLeft = scrollPositionRef.current;
          }
      }, 0);
    }
  }); // Runs after every render

  const handleTabClick = (tab: ActiveTab) => {
    if (navRef.current) {
        scrollPositionRef.current = navRef.current.scrollLeft;
    }
    setActiveTab(tab);
    if (tab === 'strategy' && showCoachHighlight) {
        setShowCoachTooltip(true);
        setShowCoachHighlight(false); // Remove beacon once clicked
        localStorage.setItem('hasSeenCoachFeature', 'true');
    }
  };

  const handleRefineSummary = async () => {
    setIsRefiningSummary(true);
    try {
      const newSummary = await refineExecutiveSummary(prompt, buildResult.report);
      const updatedBuild = {
        ...buildResult,
        report: {
          ...buildResult.report,
          executiveSummary: newSummary,
        },
      };
      onUpdate(updatedBuild);
    } catch (error) {
      console.error("Failed to refine summary:", error);
      // Maybe show a toast message here in a real app
    } finally {
      setIsRefiningSummary(false);
    }
  };

  const handleOpenFullScreen = (svgString: string, title: string) => {
    setFullScreenDiagram({ isOpen: true, svgString, title });
  };

  const handleCloseFullScreen = () => {
    setFullScreenDiagram({ isOpen: false, svgString: '', title: '' });
  };

  const handleDownloadSvg = useCallback((svgString: string, title: string) => {
    const safeTitle = title.slice(0, 30).replace(/\s/g, '_');
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `diagram-${safeTitle}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(svgUrl);
  }, []);

  const handleShare = useCallback(async () => {
    if (isLinkCopied) return;

    try {
        const planId = await firebaseService.sharePlan({ prompt, build: buildResult });
        if (planId) {
            const url = `${window.location.origin}${window.location.pathname}#shared=${planId}`;
            await navigator.clipboard.writeText(url);
            setIsLinkCopied(true);
            setTimeout(() => setIsLinkCopied(false), 3000);
        } else {
            throw new Error("Failed to create a shareable link in the database.");
        }
    } catch (error) {
        console.error("Failed to create share link:", error);
        alert("Could not create a share link. There might be a problem with the connection.");
    }
  }, [buildResult, prompt, isLinkCopied]);

  const handleCopyPitchDeck = useCallback(() => {
    if (!buildResult.pitchDeck || isPitchDeckCopied) return;

    const deckContent = buildResult.pitchDeck.slides.map(slide =>
        `## ${slide.title}\n\n${slide.content.map(point => `- ${point}`).join('\n')}`
    ).join('\n\n---\n\n');

    const fullText = `# ${buildResult.pitchDeck.title}\n\n${deckContent}`;

    navigator.clipboard.writeText(fullText);
    setIsPitchDeckCopied(true);
    setTimeout(() => setIsPitchDeckCopied(false), 3000);
  }, [buildResult.pitchDeck, isPitchDeckCopied]);

  const handleInstructionUpdate = (index: number, newValues: Partial<Instruction>) => {
    const newInstructions = [...buildResult.instructions];
    newInstructions[index] = { ...newInstructions[index], ...newValues };
    const updatedBuild = { ...buildResult, instructions: newInstructions };
    onUpdate(updatedBuild);
  };
  
  const handleCopyCode = (key: string, content: string) => {
      navigator.clipboard.writeText(content);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      setTimeout(() => setCopiedStates(prev => ({ ...prev, [key]: false })), 2000);
  };

  const personaIcons: { [key: string]: React.ReactNode } = {
    'Executive': <BriefcaseIcon className="h-6 w-6 text-white" />,
    'Admin/Builder': <WrenchScrewdriverIcon className="h-6 w-6 text-white" />,
    'Sales/End-User': <UsersIcon className="h-6 w-6 text-white" />,
  };

  const saveButtonContent = {
    unsaved: { text: 'Save Plan', icon: <SaveIcon className="h-5 w-5" />, disabled: false },
    saved_old: { text: 'Save as New Version', icon: <SaveIcon className="h-5 w-5" />, disabled: false },
    saved_latest: { text: 'Saved', icon: <CheckCircleIcon className="h-5 w-5" />, disabled: true }
  };
  const { text: saveText, icon: saveIcon, disabled: saveDisabled } = saveButtonContent[saveState];
  
  const TabButton: React.FC<{ tab: ActiveTab; label: string; icon: React.ReactNode }> = ({ tab, label, icon }) => (
      <button
          onClick={() => handleTabClick(tab)}
          className={`${
            activeTab === tab
              ? 'border-salesforce-blue text-salesforce-blue'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
      >
          {icon}
          {label}
      </button>
  );

  return (
    <>
      <div className="animate-fade-in p-4 sm:p-6 flex flex-col h-full">
        <div className="mb-6">
          <p className="text-sm text-slate-500 mb-1">Original Request</p>
          <p className="font-medium text-slate-700">"{prompt}"</p>
        </div>

        <div className="mb-6 border-b border-slate-200">
          <nav ref={navRef} className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
            {visibleTabs.map(tab => (
              <TabButton key={tab.id} tab={tab.id} label={tab.label} icon={tab.icon} />
            ))}
          </nav>
        </div>
        
        <div className="flex-grow min-h-0 overflow-y-auto pr-2">
            {activeTab === 'report' && (
                <div className="space-y-6 animate-slide-in-up">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold text-slate-900">Executive Summary</h3>
                            <button
                                onClick={handleRefineSummary}
                                disabled={isRefiningSummary}
                                className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-1.5 px-3 rounded-full text-xs transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isRefiningSummary ? (
                                    <>
                                        <SpinnerIcon className="h-4 w-4 animate-spin" />
                                        <span>Refining...</span>
                                    </>
                                ) : (
                                    <>
                                        <SparklesIcon className="h-4 w-4 text-salesforce-blue" />
                                        <span>Refine with AI</span>
                                    </>
                                )}
                            </button>
                        </div>
                        <div className="relative mt-2">
                            {isRefiningSummary && (
                                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
                                    <SpinnerIcon className="h-8 w-8 animate-spin text-salesforce-blue"/>
                                </div>
                            )}
                            <p className={`text-slate-600 whitespace-pre-wrap transition-opacity ${isRefiningSummary ? 'opacity-50' : 'opacity-100'}`}>{buildResult.report.executiveSummary}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                       {buildResult.report.executiveScorecards.map((sc, i) => <ExecutiveScorecard key={i} scorecard={sc} />)}
                    </div>
                    {buildResult.report.roiOverTimeChart && (
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900">{buildResult.report.roiOverTimeChart.title}</h3>
                            <p className="mt-1 text-slate-500 text-sm">{buildResult.report.roiOverTimeChart.description}</p>
                            <InteractiveChart chartData={JSON.parse(JSON.stringify(buildResult.report.roiOverTimeChart.chartData))} />
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Value Drivers</h3>
                            <ul className="space-y-4">
                                {buildResult.report.valueDrivers.map((vd, i) => (
                                    <li key={i}>
                                        <p className="font-semibold text-slate-800">{vd.name}</p>
                                        <ul className="list-disc list-inside mt-1 text-slate-600 space-y-1">
                                            {vd.points.map((p, j) => <li key={j}>{p}</li>)}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">KPI Improvements</h3>
                            <ul className="space-y-4">
                                {buildResult.report.kpis.map((kpi, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"/>
                                        <div>
                                            <p className="font-semibold text-slate-800">{kpi.name} <span className="text-green-600 font-bold">({kpi.improvement})</span></p>
                                            <p className="text-sm text-slate-500">{kpi.explanation}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {buildResult.report.projectedOutcomes.map((po, i) => <ProjectedOutcomeChart key={i} outcome={JSON.parse(JSON.stringify(po))} />)}
                    </div>
                </div>
            )}
            
            {activeTab === 'architecture' && (
                 <div className="space-y-6 animate-slide-in-up h-full flex flex-col">
                     <div className="flex-grow min-h-[500px] relative">
                        <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
                            <button 
                                onClick={() => handleDownloadSvg(buildResult.diagram, 'system-architecture')}
                                className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-slate-600 hover:bg-white hover:text-salesforce-blue transition-colors shadow-md"
                                aria-label="Download diagram"
                                title="Download diagram"
                            >
                                <DownloadIcon className="h-5 w-5" />
                            </button>
                            <button 
                                onClick={() => handleOpenFullScreen(buildResult.diagram, 'System Architecture')}
                                className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-slate-600 hover:bg-white hover:text-salesforce-blue transition-colors shadow-md"
                                aria-label="View full screen"
                                title="View full screen"
                            >
                                <ExpandIcon className="h-5 w-5" />
                            </button>
                        </div>
                        <InteractiveDiagram svgString={buildResult.diagram} />
                     </div>
                 </div>
            )}

            {activeTab === 'integrations' && (
                 <div className="space-y-8 animate-slide-in-up">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-slate-900">Integration Blueprints</h3>
                        <p className="mt-2 text-slate-600">These patterns provide actionable blueprints for key data flows between systems in your architecture. Each includes a focused diagram, implementation steps, and governance rules.</p>
                    </div>
                    {buildResult.integrationPatterns && buildResult.integrationPatterns.length > 0 ? (
                        buildResult.integrationPatterns.map((pattern, i) => (
                            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">{pattern.name}</h3>
                                        <div className="flex items-center gap-2 mt-2">
                                            {pattern.systems.map(system => (
                                                <span key={system} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">{system}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <p className="mt-4 text-slate-600">{pattern.description}</p>

                                <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200 relative">
                                    <h4 className="text-sm font-semibold text-slate-600 mb-2">Integration Flow Diagram</h4>
                                    <div className="absolute top-6 right-6 z-10 flex items-center gap-2">
                                        <button 
                                            onClick={() => handleDownloadSvg(pattern.diagram, pattern.name)}
                                            className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-slate-600 hover:bg-white hover:text-salesforce-blue transition-colors shadow-md"
                                            aria-label="Download diagram"
                                            title="Download diagram"
                                        >
                                            <DownloadIcon className="h-5 w-5" />
                                        </button>
                                        <button 
                                            onClick={() => handleOpenFullScreen(pattern.diagram, pattern.name)}
                                            className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-slate-600 hover:bg-white hover:text-salesforce-blue transition-colors shadow-md"
                                            aria-label="View full screen"
                                            title="View full screen"
                                        >
                                            <ExpandIcon className="h-5 w-5" />
                                        </button>
                                    </div>
                                    <div className="diagram-container" dangerouslySetInnerHTML={{ __html: pattern.diagram }} />
                                </div>

                                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-2">Implementation Steps</h4>
                                        <ol className="list-decimal list-inside space-y-2 text-slate-600 text-sm">
                                            {pattern.steps.map((step, j) => <li key={j}>{step}</li>)}
                                        </ol>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-800 mb-2">Data Governance</h4>
                                        <p className="text-slate-600 text-sm">{pattern.dataGovernance}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                            <ArrowsRightLeftIcon className="mx-auto h-12 w-12 text-slate-400" />
                            <h3 className="mt-2 text-sm font-medium text-slate-900">No Integration Patterns</h3>
                            <p className="mt-1 text-sm text-slate-500">The AI did not generate specific integration blueprints for this plan.</p>
                        </div>
                    )}
                 </div>
            )}
            
            {activeTab === 'dataPlatform' && (
                <div className="space-y-6 animate-slide-in-up">
                    {buildResult.azureDatabaseRecommendation ? (
                        <>
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <h3 className="text-xl font-bold text-slate-900">Azure Data Platform Recommendation</h3>
                                <p className="mt-2 text-slate-600">This recommendation outlines a robust and secure data architecture using Microsoft Azure, tailored for enterprise and government use cases requiring scalability, compliance, and advanced analytics.</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                                <div className="lg:col-span-3 space-y-6">
                                    {/* Justification */}
                                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                        <h4 className="text-lg font-bold text-slate-800">Strategic Justification</h4>
                                        <p className="mt-2 text-slate-600">{buildResult.azureDatabaseRecommendation.justification}</p>
                                    </div>

                                    {/* Security */}
                                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                        <h4 className="text-lg font-bold text-slate-800">Key Security & Compliance Features</h4>
                                        <ul className="mt-4 space-y-4">
                                            {buildResult.azureDatabaseRecommendation.securityAndCompliance.map((item, i) => (
                                                <li key={i} className="flex items-start gap-4">
                                                    <div className="flex-shrink-0 pt-1">
                                                        <ShieldCheckIcon className="h-6 w-6 text-green-500" />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-800">{item.feature}</p>
                                                        <p className="text-sm text-slate-600">{item.description}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="lg:col-span-2 space-y-6">
                                   {/* Services */}
                                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                        <h4 className="text-lg font-bold text-slate-800">Recommended Services</h4>
                                        <ul className="mt-4 space-y-3">
                                            {buildResult.azureDatabaseRecommendation.services.map((service, i) => (
                                                <li key={i} className="flex items-center gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
                                                    <DatabaseIcon className="h-6 w-6 text-blue-500 flex-shrink-0" />
                                                    <div>
                                                        <p className="font-semibold text-slate-800 text-sm">{service.name}</p>
                                                        <p className="text-xs text-slate-500">{service.category}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                     {/* Cost */}
                                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                        <h4 className="text-lg font-bold text-slate-800">Cost Estimation</h4>
                                        <p className="mt-2 text-slate-600">{buildResult.azureDatabaseRecommendation.costEstimation}</p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Diagram */}
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <h4 className="text-lg font-bold text-slate-800">Architecture Diagram</h4>
                                <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200 min-h-[300px] relative">
                                    <div className="absolute top-6 right-6 z-10 flex items-center gap-2">
                                        <button 
                                            onClick={() => handleDownloadSvg(buildResult.azureDatabaseRecommendation.architectureDiagram, 'azure-architecture')}
                                            className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-slate-600 hover:bg-white hover:text-salesforce-blue transition-colors shadow-md"
                                            aria-label="Download diagram"
                                            title="Download diagram"
                                        >
                                            <DownloadIcon className="h-5 w-5" />
                                        </button>
                                        <button 
                                            onClick={() => handleOpenFullScreen(buildResult.azureDatabaseRecommendation.architectureDiagram, 'Azure Architecture Diagram')}
                                            className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-slate-600 hover:bg-white hover:text-salesforce-blue transition-colors shadow-md"
                                            aria-label="View full screen"
                                            title="View full screen"
                                        >
                                            <ExpandIcon className="h-5 w-5" />
                                        </button>
                                    </div>
                                    <div className="diagram-container" dangerouslySetInnerHTML={{ __html: buildResult.azureDatabaseRecommendation.architectureDiagram }} />
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                            <AzureIcon className="mx-auto h-12 w-12 text-slate-400" />
                            <h3 className="mt-2 text-sm font-medium text-slate-900">No Azure Data Platform Recommendation</h3>
                            <p className="mt-1 text-sm text-slate-500">The AI did not generate a specific data platform blueprint for this plan.</p>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'plan' && (() => {
                // Calculate progress
                const totalInstructions = buildResult.instructions.length;
                const completedCount = buildResult.instructions.filter(inst => inst.completed).length;
                const progressPercentage = totalInstructions > 0 ? (completedCount / totalInstructions) * 100 : 0;

                // Separate tasks
                const todoInstructions: { inst: Instruction, originalIndex: number }[] = [];
                const completedInstructions: { inst: Instruction, originalIndex: number }[] = [];
                buildResult.instructions.forEach((inst, index) => {
                    (inst.completed ? completedInstructions : todoInstructions).push({ inst, originalIndex: index });
                });

                return (
                    <div className="space-y-6 animate-slide-in-up">
                        {buildResult.implementationTimeline && (
                            <ImplementationGanttChart chartData={buildResult.implementationTimeline} />
                        )}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Step-by-Step Build Instructions</h3>

                            {/* Progress Bar */}
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-1">
                                    <p className="text-sm font-medium text-slate-600">Task Progress</p>
                                    <p className="text-sm font-semibold text-salesforce-blue">{completedCount} / {totalInstructions} Completed</p>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2.5">
                                    <div 
                                        className="bg-salesforce-blue h-2.5 rounded-full transition-all duration-500 ease-in-out" 
                                        style={{ width: `${progressPercentage}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-3">
                                {/* To-Do Section */}
                                <div>
                                    <h4 className="text-lg font-semibold text-slate-800 mb-3">To-Do</h4>
                                    <div className="space-y-4">
                                        {todoInstructions.length > 0 ? (
                                            todoInstructions.map(({ inst, originalIndex }) => (
                                                <div key={originalIndex} className={`p-4 rounded-lg border flex items-start gap-4 bg-white border-slate-200`}>
                                                    <input 
                                                        type="checkbox"
                                                        checked={inst.completed}
                                                        onChange={(e) => handleInstructionUpdate(originalIndex, { completed: e.target.checked })}
                                                        className="mt-1 h-5 w-5 rounded border-slate-300 text-salesforce-blue focus:ring-salesforce-blue cursor-pointer"
                                                        id={`inst-${originalIndex}`}
                                                    />
                                                    <label htmlFor={`inst-${originalIndex}`} className="flex-grow cursor-pointer">
                                                        <p className={`text-slate-700`}>{inst.text}</p>
                                                        {inst.expertNeeded && (
                                                            <div className="mt-2 flex items-center gap-2 text-xs text-yellow-800 bg-yellow-100 border border-yellow-200 p-2 rounded-md">
                                                                <ShieldExclamationIcon className="h-4 w-4 flex-shrink-0" />
                                                                <div>
                                                                    <strong>Expert Review Recommended:</strong> {inst.expertJustification}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </label>
                                                </div>
                                            ))
                                        ) : completedInstructions.length > 0 ? (
                                            <div className="text-center py-6 text-slate-500">
                                                <CheckCircleIcon className="h-10 w-10 mx-auto text-green-500" />
                                                <p className="mt-2 text-sm font-medium">All tasks completed! Great job. ✨</p>
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                                
                                {/* Completed Section */}
                                {completedInstructions.length > 0 && (
                                    <details className="pt-4 border-t border-slate-200">
                                        <summary className="cursor-pointer text-lg font-semibold text-slate-700 hover:text-slate-900">
                                            Completed Tasks ({completedInstructions.length})
                                        </summary>
                                        <div className="mt-4 space-y-4">
                                            {completedInstructions.map(({ inst, originalIndex }) => (
                                                <div key={originalIndex} className={`p-4 rounded-lg border flex items-start gap-4 bg-green-50 border-green-200`}>
                                                    <input 
                                                        type="checkbox"
                                                        checked={inst.completed}
                                                        onChange={(e) => handleInstructionUpdate(originalIndex, { completed: e.target.checked })}
                                                        className="mt-1 h-5 w-5 rounded border-slate-300 text-salesforce-blue focus:ring-salesforce-blue cursor-pointer"
                                                        id={`inst-${originalIndex}`}
                                                    />
                                                    <label htmlFor={`inst-${originalIndex}`} className="flex-grow cursor-pointer">
                                                        <p className={`text-slate-700 line-through text-slate-500`}>{inst.text}</p>
                                                        {inst.expertNeeded && (
                                                            <div className="mt-2 flex items-center gap-2 text-xs text-yellow-800 bg-yellow-100 border border-yellow-200 p-2 rounded-md opacity-70">
                                                                <ShieldExclamationIcon className="h-4 w-4 flex-shrink-0" />
                                                                <div>
                                                                    <strong>Expert Review Recommended:</strong> {inst.expertJustification}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </details>
                                )}

                                {totalInstructions === 0 && (
                                    <div className="text-center py-10 text-slate-500">
                                        <WrenchScrewdriverIcon className="h-10 w-10 mx-auto text-slate-400" />
                                        <p className="mt-2 text-sm">No build instructions were generated for this plan.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })()}
            
            {activeTab === 'compliance' && (
                buildResult.complianceReport ? (
                    <div className="space-y-6 animate-slide-in-up">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Compliance & Security Audit</h3>
                            <p className="text-slate-600">{buildResult.complianceReport.summary}</p>
                        </div>
                        <div className="space-y-3">
                            {buildResult.complianceReport.checks.map((check, index) => {
                                const isExpanded = expandedCheck === check.control;
                                const statusColors = {
                                    'Met': { bg: 'bg-green-50', text: 'text-green-800', border: 'border-green-200', icon: <CheckCircleIcon className="h-5 w-5 text-green-500"/> },
                                    'Needs Review': { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-200', icon: <ShieldExclamationIcon className="h-5 w-5 text-yellow-500"/> },
                                    'Not Applicable': { bg: 'bg-slate-50', text: 'text-slate-800', border: 'border-slate-200', icon: <InfoIcon className="h-5 w-5 text-slate-500"/> },
                                };
                                const colors = statusColors[check.status];

                                return (
                                    <div key={index} className={`rounded-lg border ${colors.border} ${colors.bg}`}>
                                        <button 
                                            className="w-full p-4 text-left flex justify-between items-center"
                                            onClick={() => setExpandedCheck(isExpanded ? null : check.control)}
                                            aria-expanded={isExpanded}
                                            aria-controls={`compliance-details-${index}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="flex-shrink-0">{colors.icon}</div>
                                                <div>
                                                    <p className={`font-bold ${colors.text}`}>{check.control} <span className="font-medium text-slate-500 text-sm">- {check.standard}</span></p>
                                                    <p className="text-sm text-slate-600 mt-1">{check.recommendation}</p>
                                                </div>
                                            </div>
                                            <ChevronDownIcon className={`h-6 w-6 text-slate-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                        </button>
                                        {isExpanded && (
                                            <div id={`compliance-details-${index}`} className="px-4 pb-4 pt-2 border-t border-slate-200 animate-fade-in" style={{animationDuration: '300ms'}}>
                                                <h5 className="font-semibold text-sm text-slate-700 mb-2">Implementation Details:</h5>
                                                <p className="text-sm text-slate-600 whitespace-pre-wrap">{check.details}</p>
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                        <ShieldCheckIcon className="mx-auto h-12 w-12 text-slate-400" />
                        <h3 className="mt-2 text-sm font-medium text-slate-900">No Compliance Report</h3>
                        <p className="mt-1 text-sm text-slate-500">The AI did not generate a compliance and security audit for this plan.</p>
                    </div>
                )
            )}

            {activeTab === 'optimization' && (
                <div className="space-y-6 animate-slide-in-up">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                            <h3 className="text-xl font-bold text-slate-900">Org Health Score™</h3>
                            <HealthScoreGauge score={buildResult.report.orgHealthScore.score} />
                            <p className="mt-2 text-sm text-slate-600">{buildResult.report.orgHealthScore.summary}</p>
                            <p className="mt-2 text-xs text-slate-500 italic">{buildResult.report.orgHealthScore.benchmarking}</p>
                        </div>
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Proactive Risk Radar</h3>
                            <ul className="space-y-4">
                                {buildResult.report.proactiveRecommendations.map((rec, i) => (
                                    <li key={i}>
                                        <p className="font-semibold text-slate-800 flex items-center gap-2"><ShieldExclamationIcon className="h-5 w-5 text-yellow-500"/> {rec.risk}</p>
                                        <p className="mt-1 text-slate-600 pl-7 text-sm">{rec.recommendation}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Continuous ROI Tracker Template</h3>
                        <p className="text-sm text-slate-500 mb-4">Use this template to track the key metrics post-implementation to prove the value of the solution.</p>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Metric to Track</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tracking Method</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Target / Goal</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {buildResult.report.roiTracker.map((metric, i) => (
                                        <tr key={i}>
                                            <td className="px-4 py-3 text-sm font-medium text-slate-800">{metric.metricToTrack}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600">{metric.trackingMethod}</td>
                                            <td className="px-4 py-3 text-sm text-slate-600">{metric.target}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'deployment' && (
                <div className="space-y-6 animate-slide-in-up">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Deployable Metadata</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-center">
                                    <h4 className="font-semibold text-slate-800">package.xml</h4>
                                    <button onClick={() => handleCopyCode('pkg', buildResult.metadataExport.packageXml)} className="text-xs font-semibold text-slate-500 hover:text-salesforce-blue flex items-center gap-1">
                                        {copiedStates['pkg'] ? <CheckCircleIcon className="h-4 w-4 text-green-500"/> : <ClipboardDocumentIcon className="h-4 w-4"/>}
                                        Copy
                                    </button>
                                </div>
                                <pre className="mt-2 text-xs p-3 bg-slate-800 text-slate-100 rounded-lg overflow-x-auto"><code>{buildResult.metadataExport.packageXml}</code></pre>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-800">Object Metadata</h4>
                                <div className="space-y-2 mt-2">
                                    {buildResult.metadataExport.objectXml.map((xml, i) => (
                                        <details key={i}>
                                            <summary className="cursor-pointer text-sm font-medium text-slate-600 hover:text-slate-900">
                                                CustomObject {i+1}
                                            </summary>
                                            <div className="relative">
                                                <button onClick={() => handleCopyCode(`obj${i}`, xml)} className="absolute top-2 right-2 text-xs font-semibold text-slate-500 hover:text-salesforce-blue flex items-center gap-1 bg-slate-800 p-1 rounded">
                                                    {copiedStates[`obj${i}`] ? <CheckCircleIcon className="h-4 w-4 text-green-500"/> : <ClipboardDocumentIcon className="h-4 w-4"/>}
                                                    Copy
                                                </button>
                                                <pre className="mt-1 text-xs p-3 bg-slate-800 text-slate-100 rounded-lg overflow-x-auto max-h-80"><code>{xml}</code></pre>
                                            </div>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Data Migration Plan</h3>
                            <div className="space-y-3">
                                <p><strong className="text-slate-700">Strategy:</strong> {buildResult.dataMigrationPlan.strategy}</p>
                                <p><strong className="text-slate-700">Recommended Tools:</strong> {buildResult.dataMigrationPlan.recommendedTools.join(', ')}</p>
                                <div>
                                    <strong className="text-slate-700">Object Mapping:</strong>
                                    <ul className="list-disc list-inside text-sm mt-1">
                                        {buildResult.dataMigrationPlan.objectMapping.map((om, i) => <li key={i}>{om.source} &rarr; {om.target} (Key: {om.keyFields})</li>)}
                                    </ul>
                                </div>
                                 <div>
                                    <strong className="text-slate-700">Cleansing Steps:</strong>
                                    <ul className="list-disc list-inside text-sm mt-1">
                                        {buildResult.dataMigrationPlan.cleansingSteps.map((step, i) => <li key={i}>{step}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">User Acceptance Test Cases</h3>
                            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                                {buildResult.testCases.map((tc, i) => (
                                    <div key={i} className="border-b border-slate-200 pb-3">
                                        <p className="font-semibold text-slate-800">{tc.userStory}</p>
                                        <ul className="list-disc list-inside text-sm mt-1 text-slate-600">
                                            {tc.acceptanceCriteria.map((ac, j) => <li key={j}>{ac}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            {activeTab === 'strategy' && (
                <div className="space-y-6 animate-slide-in-up">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative">
                        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                            AI Coach <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-salesforce-blue text-white">New</span>
                        </h3>
                        {showCoachTooltip && (
                            <div className="absolute top-4 right-4 bg-slate-800 text-white p-3 rounded-lg text-sm shadow-lg max-w-xs animate-fade-in z-10">
                                <p>The AI Coach provides tailored advice for different stakeholders to drive adoption and ensure project success.</p>
                                <button onClick={() => setShowCoachTooltip(false)} className="text-xs font-bold mt-2 text-slate-300 hover:text-white">Got it</button>
                            </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {buildResult.aiCoach.map((coach, i) => (
                                <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0">
                                            {personaIcons[coach.persona as keyof typeof personaIcons]}
                                        </div>
                                        <h4 className="font-bold text-slate-800">{coach.persona}</h4>
                                    </div>
                                    <ul className="mt-3 list-disc list-inside text-sm text-slate-600 space-y-1">
                                        {coach.advice.map((a, j) => <li key={j}>{a}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">{buildResult.pitchDeck.title}</h3>
                                    <p className="text-sm text-slate-500">Executive Pitch Deck Outline</p>
                                </div>
                                <button onClick={handleCopyPitchDeck} className="text-sm font-semibold text-slate-500 hover:text-salesforce-blue flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-md">
                                    {isPitchDeckCopied ? <CheckCircleIcon className="h-4 w-4 text-green-500"/> : <ClipboardDocumentCheckIcon className="h-4 w-4"/>}
                                    {isPitchDeckCopied ? 'Copied!' : 'Copy as Markdown'}
                                </button>
                            </div>
                            <div className="mt-4 space-y-3 max-h-96 overflow-y-auto pr-2">
                                {buildResult.pitchDeck.slides.map((slide, i) => (
                                    <div key={i}>
                                        <p className="font-semibold text-slate-800">{i+1}. {slide.title}</p>
                                        <ul className="list-disc list-inside text-sm text-slate-600 ml-4">
                                            {slide.content.map((c, j) => <li key={j}>{c}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                             <h3 className="text-xl font-bold text-slate-900">Training & Adoption Collateral</h3>
                             <div className="mt-4 space-y-4 max-h-96 overflow-y-auto pr-2">
                                <div>
                                    <h4 className="font-semibold text-slate-800 flex items-center gap-2"><BookOpenIcon className="h-5 w-5"/> Quick Start Guide</h4>
                                    <ul className="list-decimal list-inside text-sm text-slate-600 mt-2 space-y-1">
                                        {buildResult.trainingCollateral.quickStartGuide.map((step, i) => <li key={i}>{step}</li>)}
                                    </ul>
                                </div>
                                <div>
                                     <h4 className="font-semibold text-slate-800 flex items-center gap-2"><QuestionMarkCircleIcon className="h-5 w-5"/> Frequently Asked Questions (FAQ)</h4>
                                     <div className="mt-2 space-y-2">
                                        {buildResult.trainingCollateral.faq.map((faq, i) => (
                                            <details key={i}>
                                                <summary className="cursor-pointer text-sm font-medium text-slate-700">{faq.question}</summary>
                                                <p className="text-sm text-slate-600 pt-1 pl-4">{faq.answer}</p>
                                            </details>
                                        ))}
                                     </div>
                                </div>
                             </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Recommended Certified Experts</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {buildResult.certifiedExperts.map((expert: CertifiedExpert, i: number) => (
                                <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                    <p className="font-bold text-slate-800">{expert.companyName}</p>
                                    <p className="text-sm font-semibold text-salesforce-blue">{expert.specialty}</p>
                                    <p className="text-xs text-slate-500 mt-2">{expert.justification}</p>
                                    <a href={expert.website} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-blue-600 hover:underline mt-3 inline-block">Visit Website &rarr;</a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            
            {activeTab === 'evaluation' && (
                <div className="animate-slide-in-up space-y-6">
                    {/* Summary Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-sm font-medium text-slate-600">Potential Value</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{buildResult.evaluation.potentialValue}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-sm font-medium text-slate-600">Suggested Price</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{buildResult.evaluation.freelanceCharge.amount}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-sm font-medium text-slate-600">Est. Timeline</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{buildResult.evaluation.estimatedTime}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-sm font-medium text-slate-600">Target Lead Profile</p>
                            <p className="text-sm font-semibold text-slate-800 mt-2 leading-tight">{buildResult.evaluation.marketingStrategy[0] || 'Not specified'}</p>
                        </div>
                    </div>
                    
                    {/* Detailed Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <h4 className="font-semibold text-slate-800">Marketing & Sales Strategy</h4>
                                <p className="text-sm text-slate-500 mt-1">Key talking points and customer profiles to target.</p>
                                <ul className="list-disc list-inside mt-3 text-slate-600 space-y-1 text-sm">
                                    {buildResult.evaluation.marketingStrategy.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <h4 className="font-semibold text-slate-800">Pricing Rationale</h4>
                                <p className="text-slate-600 mt-1">{buildResult.evaluation.freelanceCharge.justification}</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <h4 className="font-semibold text-slate-800">Market Comparison</h4>
                                <p className="text-slate-600 mt-1">{buildResult.evaluation.marketComparison}</p>
                            </div>
                            {buildResult.evaluation.marketBenchmarkChart && (
                                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                    <h4 className="font-semibold text-slate-800">{buildResult.evaluation.marketBenchmarkChart.title}</h4>
                                    <p className="text-sm text-slate-500 mt-1">{buildResult.evaluation.marketBenchmarkChart.description}</p>
                                    <InteractiveChart chartData={JSON.parse(JSON.stringify(buildResult.evaluation.marketBenchmarkChart.chartData))} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
        
        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap justify-between items-center gap-3">
            <button onClick={onReset} className="flex items-center gap-2 text-sm text-slate-600 font-semibold hover:text-salesforce-blue transition-colors">
                <ResetIcon className="h-5 w-5"/>
                Start New Plan
            </button>
            <div className="flex items-center gap-3">
                <button 
                    onClick={onSave}
                    disabled={saveDisabled || isOffline}
                    className="flex items-center gap-2 bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-all disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    {saveIcon}
                    {saveText}
                </button>
                 <button
                    onClick={handleShare}
                    className="flex items-center gap-2 bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors"
                 >
                    {isLinkCopied ? <CheckCircleIcon className="h-5 w-5"/> : <ShareIcon className="h-5 w-5"/>}
                    {isLinkCopied ? 'Link Copied!' : 'Share'}
                </button>
            </div>
        </div>
      </div>

      {fullScreenDiagram.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 flex items-center justify-center animate-fade-in" onClick={handleCloseFullScreen}>
            <div className="bg-white rounded-lg w-full h-full max-w-6xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-bold">{fullScreenDiagram.title}</h3>
                    <button onClick={handleCloseFullScreen} className="p-2 rounded-full hover:bg-slate-200">
                        <CloseIcon className="h-6 w-6"/>
                    </button>
                </div>
                <div className="flex-grow p-4 min-h-0">
                    <InteractiveDiagram svgString={fullScreenDiagram.svgString} />
                </div>
            </div>
        </div>
      )}
    </>
  );
};