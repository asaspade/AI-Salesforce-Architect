

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { SalesforceBuild, SavedPlan, PlanVersion, UserRole, UserProfile } from './types';
import { generateSalesforceBuild } from './services/geminiService';
import * as firebaseService from './services/firebaseService';
import { User as FirebaseUser } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { GenerateIcon, InfoIcon, SaveIcon as SavedPlansIcon, BullseyeIcon, QuestionMarkCircleIcon, SpinnerIcon, ClockIcon, ShieldExclamationIcon, UserCircleIcon, CurrencyDollarIcon } from './components/icons';
import { SplashPage } from './components/SplashPage';
import { AboutModal } from './components/AboutModal';
import { SavedPlansModal } from './components/SavedPlansModal';
import { HowToUseModal } from './components/HowToUseModal';
import { Toast } from './components/Toast';
import { GuidedTour } from './components/GuidedTour';
import { ProfilePage } from './components/ProfilePage';
import { SaveVersionNotesModal } from './components/SaveVersionNotesModal';
import { VersionComparisonModal } from './components/VersionComparisonModal';
import ErrorBoundary from './components/ErrorBoundary';
import { TokenUsageModal } from './components/TokenUsageModal';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { CrmPage } from './components/CrmPage';

type Message = {
  role: 'user' | 'assistant';
  content: string | SalesforceBuild | 'loading' | 'error';
  prompt?: string; // To store the original prompt for the results
  error?: string;
  savedPlanId?: string;
  versionId?: string;
};

type AppState = 'splash' | 'chat' | 'admin' | 'crm';

const sharedPlanLoadingMessages = [
    "Locating shared build plan in the cloud...",
    "Decompressing architecture diagram...",
    "Rehydrating the impact report from Firestore...",
    "Setting up the view...",
    "Almost ready..."
];

const industryExamples: { [key: string]: string[] } = {
  "General": [
    "A 3-year roadmap for scaling a Service Cloud instance globally.",
    "A strategy to improve an org's health score and reduce technical debt.",
    "A basic lead-to-cash process for a small B2B business.",
    "A project management app for an internal marketing team.",
    "A custom approvals process for expense reports.",
    "An internal IT help desk and asset tracking system.",
  ],
  "Financial Services": [
    "A wealth management platform with advanced client reporting and compliance features.",
    "An insurance claims processing system using Financial Services Cloud.",
    "A mortgage application and approval process with automated document verification.",
    "A system for FINRA compliance tracking for investment advisors.",
    "A commercial banking client onboarding process.",
    "A retail banking app for personalized offers and service requests.",
  ],
  "Healthcare & Life Sciences": [
    "A HIPAA-compliant patient management and scheduling system.",
    "A clinical trial management application on Health Cloud.",
    "A system for tracking medical device sales and inventory.",
    "A patient outreach program for post-visit follow-ups.",
    "A provider relationship management portal for a hospital network.",
    "A system for managing pharmaceutical sales and sample tracking.",
  ],
   "Government": [
    "A FedRAMP-compliant case management system on Salesforce Gov Cloud with Azure data archiving.",
    "A multi-agency data sharing platform using Azure Synapse and Salesforce for transparency.",
    "A citizen services portal integrating Workday for employee data and Marketo for public outreach.",
    "A NIST 800-53 compliant architecture for a new public benefits system.",
    "An auditable grant management system with Tableau dashboards for reporting.",
    "A secure-by-design architecture for a defense contractor's sales and compliance process."
  ],
  "Retail & Consumer Goods": [
    "An omnichannel customer journey linking Marketing and Commerce Clouds.",
    "A loyalty program management system with personalized offers.",
    "A B2B commerce portal for wholesale ordering and inventory management.",
    "A system for managing trade promotions and retail execution.",
    "A direct-to-consumer (DTC) order management system.",
    "A solution for tracking and analyzing customer sentiment from social media.",
  ],
  "Manufacturing": [
    "A CPQ and billing solution for a subscription-based hardware model.",
    "A partner relationship management (PRM) portal for distributors.",
    "A field service management system for equipment maintenance and scheduling.",
    "An inventory and supply chain visibility solution with IoT integration.",
    "A dealer management system for automotive sales and service.",
    "A quality control and issue tracking system for a factory floor.",
  ],
  "Non-Profit": [
    "A fundraising and donor management system using Nonprofit Cloud.",
    "A volunteer management and engagement portal with scheduling.",
    "A grant application, management, and reporting system.",
    "An impact measurement dashboard to report to stakeholders.",
    "A case management system for a social services organization.",
    "A marketing and outreach plan for an annual giving campaign.",
  ]
};


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [appState, setAppState] = useState<AppState>('chat'); // Default to chat to show loading screen
  const [isOffline, setIsOffline] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I am your AI Transformation Partner. Describe a business goal for a specific industry, and I'll generate a complete success plan for your CRM ecosystem." }
  ]);
  const [input, setInput] = useState(localStorage.getItem('userInput') || '');
  const [industry, setIndustry] = useState(localStorage.getItem('userIndustry') || 'General');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingSharedPlan, setIsLoadingSharedPlan] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isHowToUseModalOpen, setIsHowToUseModalOpen] = useState(false);
  const [isSavedPlansModalOpen, setIsSavedPlansModalOpen] = useState(false);
  const [saveNotesModalData, setSaveNotesModalData] = useState<{
    isOpen: boolean;
    prompt: string;
    build: SalesforceBuild;
    savedPlanId: string;
  } | { isOpen: false }>({ isOpen: false });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
  const [isTokenUsageModalOpen, setIsTokenUsageModalOpen] = useState(false);
  const [versionsToCompare, setVersionsToCompare] = useState<[PlanVersion, PlanVersion] | null>(null);

  // Hardcoded token data to simulate backend state
  const [tokenData, setTokenData] = useState({
    plan: 'Ultimate',
    monthlyTokens: 500000,
    tokensUsed: 320000,
    bonusTokens: 50000,
    resetDate: '2025-10-01',
  });
  
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const [recentPrompts, setRecentPrompts] = useState<string[]>([]);
  const [isRecentPromptsOpen, setIsRecentPromptsOpen] = useState(false);
  const promptsPopoverRef = useRef<HTMLDivElement>(null);

  const [showTour, setShowTour] = useState(false);

  // Persist input and industry to localStorage
  useEffect(() => {
    localStorage.setItem('userInput', input);
  }, [input]);
  useEffect(() => {
    localStorage.setItem('userIndustry', industry);
  }, [industry]);

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = firebaseService.onAuthStateChangedListener(async (user) => {
      if (user) {
        try {
            await firebaseService.createUserDocumentFromAuth(user);
            const profile = await firebaseService.getUserProfile(user.uid);

            if (!profile) {
                throw new Error("Failed to create or retrieve user profile from the database.");
            }
            
            setIsOffline(false); // We connected successfully
            const plans = await firebaseService.getPlansForUser(user.uid);
            
            setUserProfile(profile);
            setCurrentUser(user);
            setSavedPlans(plans);
        } catch (error) {
            console.error("Error during post-login setup:", error);
            // Instead of signing out, enter offline mode
            setIsOffline(true);
            setToast({ message: "Offline Mode: Saving and loading plans disabled.", type: 'info' });

            setCurrentUser(user);
            setUserProfile({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
              role: 'Standard User', // Default role for offline mode
              createdAt: new Date().toISOString(),
            });
            setSavedPlans([]); // Clear any stale plans
        }
      } else {
        setCurrentUser(null);
        setUserProfile(null);
        setSavedPlans([]);
        setIsOffline(false);
      }
      setIsAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  // Load shared plan from URL on initial render
  useEffect(() => {
    const loadSharedPlan = async () => {
        if (!window.location.hash.startsWith('#shared=')) return;
        
        setIsLoadingSharedPlan(true);

        try {
            const planId = window.location.hash.substring('#shared='.length);
            const sharedData = await firebaseService.getSharedPlan(planId);
            
            if (sharedData && sharedData.build && sharedData.prompt) {
                setMessages([
                    { role: 'user', content: sharedData.prompt },
                    { role: 'assistant', content: sharedData.build, prompt: sharedData.prompt }
                ]);
            } else {
                throw new Error("Shared plan not found or is malformed.");
            }
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (error) {
            console.error("Failed to load shared plan:", error);
            alert("Could not load the shared build plan. The link may be corrupted or invalid.");
            window.location.hash = '';
        } finally {
            setIsLoadingSharedPlan(false);
        }
    };
    if (window.location.hash) {
        loadSharedPlan();
    }
  }, []);

  // Load recent prompts from local storage on initial render
  useEffect(() => {
    try {
      const storedPrompts = localStorage.getItem('salesforceRecentPrompts');
      if (storedPrompts) setRecentPrompts(JSON.parse(storedPrompts));

      const hasCompletedTour = localStorage.getItem('hasCompletedTour');
      if (!hasCompletedTour) {
          setShowTour(true);
      }
    } catch (error) {
      console.error("Failed to load from local storage:", error);
    }
  }, []);
  
  // App state logic based on auth
  useEffect(() => {
    if (isAuthLoading || isLoadingSharedPlan) {
      // Keep showing loading screen
    } else if (!currentUser) {
      setAppState('splash');
    } else {
      // If was admin, stay admin. If was crm, stay crm. Otherwise chat.
      if (appState !== 'admin' && appState !== 'crm') {
         setAppState('chat');
      }
    }
  }, [currentUser, isAuthLoading, isLoadingSharedPlan, appState]);


  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && (lastMessage.role === 'user' || lastMessage.content === 'loading')) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (promptsPopoverRef.current && !promptsPopoverRef.current.contains(event.target as Node)) {
        setIsRecentPromptsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleGenerate = useCallback(async (userPrompt: string) => {
    if (!userPrompt.trim() || isGenerating) return;
    
    const displayPrompt = industry === 'General' ? userPrompt : `(${industry}) ${userPrompt}`;
    const finalPrompt = industry === 'General' ? userPrompt : `For the ${industry} industry: ${userPrompt}`;

    setRecentPrompts(prev => {
        const updatedPrompts = [displayPrompt, ...prev.filter(p => p !== displayPrompt)].slice(0, 10);
        localStorage.setItem('salesforceRecentPrompts', JSON.stringify(updatedPrompts));
        return updatedPrompts;
    });

    setInput('');
    localStorage.removeItem('userInput');
    setIsGenerating(true);
    const newMessages: Message[] = [
      ...messages,
      { role: 'user', content: displayPrompt },
      { role: 'assistant', content: 'loading' }
    ];
    setMessages(newMessages);

    try {
      const result = await generateSalesforceBuild(finalPrompt);
      setMessages(prev => prev.map((msg, index) => 
        index === prev.length - 1 
          ? { role: 'assistant', content: result, prompt: displayPrompt } 
          : msg
      ));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
      setMessages(prev => prev.map((msg, index) => 
        index === prev.length - 1 
          ? { role: 'assistant', content: 'error', error: message } 
          : msg
      ));
    } finally {
      setIsGenerating(false);
    }
  }, [messages, isGenerating, industry]);
  
  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      handleGenerate(input);
  }

  const handleSavePlan = async (prompt: string, build: SalesforceBuild, savedPlanId?: string) => {
    if (isOffline) {
        setToast({ message: "Cannot save plans while in offline mode.", type: 'info' });
        return;
    }
    if (!currentUser) {
        setToast({ message: 'Please sign in to save plans.', type: 'info' });
        return;
    }
    const existingPlan = savedPlanId ? savedPlans.find(p => p.id === savedPlanId) : null;

    if (existingPlan) {
        setSaveNotesModalData({ isOpen: true, prompt, build, savedPlanId });
    } else {
        const now = new Date().toISOString();
        const newVersion: PlanVersion = { versionId: now, createdAt: now, prompt, build };
        const newPlan: Omit<SavedPlan, 'id'> = {
            prompt: prompt,
            createdAt: now,
            updatedAt: now,
            versions: [newVersion]
        };
        // Firestore generates the ID
        const newPlanId = await firebaseService.savePlanForUser(currentUser.uid, newPlan);
        if (newPlanId) {
            setSavedPlans(prev => [{ ...newPlan, id: newPlanId } as SavedPlan, ...prev]);
            setToast({ message: 'Plan successfully saved!', type: 'success' });
            setMessages(prev => prev.map((msg, index) => {
                if (index === prev.length - 1) {
                    return { ...msg, savedPlanId: newPlanId, versionId: newVersion.versionId };
                }
                return msg;
            }));
        }
    }
  };

  const handleSaveVersionWithNotes = async (notes: string) => {
    if (!saveNotesModalData.isOpen || !currentUser) return;
    
    const { prompt, build, savedPlanId } = saveNotesModalData;
    const now = new Date().toISOString();
    const newVersion: PlanVersion = {
        versionId: now,
        createdAt: now,
        prompt,
        build,
        notes: notes.trim() ? notes.trim() : undefined
    };
    
    await firebaseService.saveNewVersionForPlan(currentUser.uid, savedPlanId, newVersion);

    setSavedPlans(prev => prev.map(p => 
        p.id === savedPlanId 
        ? { ...p, versions: [...p.versions, newVersion], updatedAt: newVersion.createdAt } 
        : p
    ));
    setToast({ message: 'New version saved!', type: 'success' });

    setMessages(prev => prev.map((msg, index) => {
        if (index === prev.length - 1) {
            return { ...msg, savedPlanId: savedPlanId, versionId: newVersion.versionId };
        }
        return msg;
    }));

    setSaveNotesModalData({ isOpen: false });
  };
  
  const handleDeletePlan = async (id: string) => {
      if (!currentUser) return;
      await firebaseService.deletePlanForUser(currentUser.uid, id);
      setSavedPlans(prev => prev.filter(p => p.id !== id));
      setToast({ message: 'Plan has been deleted.', type: 'info' });
  }

  const handleViewPlan = (plan: SavedPlan, version: PlanVersion) => {
      setMessages([
          { role: 'user', content: version.prompt },
          { role: 'assistant', content: version.build, prompt: version.prompt, savedPlanId: plan.id, versionId: version.versionId }
      ]);
      setIsSavedPlansModalOpen(false);
      setToast({ message: `Loaded version from ${new Date(version.createdAt).toLocaleDateString()}`, type: 'info' });
  }
  
  const handleStartCompare = (versions: [PlanVersion, PlanVersion]) => {
      setVersionsToCompare(versions);
      setIsComparisonModalOpen(true);
      setIsSavedPlansModalOpen(false);
  };

  const handleSelectRecentPrompt = (prompt: string) => {
    const match = prompt.match(/^\(([^)]+)\)\s(.*)/);
    if (match) {
        setIndustry(match[1]);
        setInput(match[2]);
    } else {
        setIndustry('General');
        setInput(prompt);
    }
    setIsRecentPromptsOpen(false);
  };
  
  const handleBuildUpdate = (prompt: string, updatedBuild: SalesforceBuild) => {
    setMessages(prev => prev.map(msg => {
        if (msg.prompt === prompt && typeof msg.content === 'object') {
            return { ...msg, content: updatedBuild };
        }
        return msg;
    }));
  };

  const handleLogout = async () => {
    await firebaseService.signOutUser();
    setIsProfileModalOpen(false);
    setMessages([messages[0]]);
    setToast({ message: "You have been logged out.", type: 'info' });
  };


  const renderMessageContent = (message: Message) => {
    switch (message.content) {
      case 'loading':
        return <div className="p-4"><LoadingScreen /></div>;
      case 'error':
        return (
          <div className="p-4 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 pt-1"><ShieldExclamationIcon className="h-6 w-6 text-red-500" aria-hidden="true" /></div>
              <div className="flex-grow">
                <h3 className="text-md font-semibold text-red-800">An Error Occurred</h3>
                <p className="text-sm text-slate-600 mt-1">The request to the AI service failed. Here is the specific error for debugging:</p>
                <div className="mt-3 text-sm text-red-700 bg-red-50 p-3 rounded-md border border-red-200"><pre className="font-mono text-xs whitespace-pre-wrap">{message.error}</pre></div>
                <div className="mt-4"><p className="text-xs text-slate-500">This could be a temporary issue with the AI service or your prompt. Please try again, or simplify your request if the problem persists.</p></div>
              </div>
            </div>
          </div>
        );
      default:
        if (typeof message.content === 'object') {
          if (message.prompt) {
             const savedPlan = message.savedPlanId ? savedPlans.find(p => p.id === message.savedPlanId) : null;
              let saveState: 'unsaved' | 'saved_latest' | 'saved_old' = 'unsaved';
              if (savedPlan) {
                  const latestVersion = savedPlan.versions[savedPlan.versions.length - 1];
                  if (latestVersion.versionId === message.versionId) {
                      saveState = 'saved_latest';
                  } else {
                      saveState = 'saved_old';
                  }
              }

            return <ResultsScreen 
                      buildResult={message.content} 
                      prompt={message.prompt} 
                      onReset={() => setMessages([messages[0]])}
                      onSave={() => handleSavePlan(message.prompt!, message.content as SalesforceBuild, message.savedPlanId)}
                      saveState={saveState}
                      onUpdate={(updatedBuild) => handleBuildUpdate(message.prompt!, updatedBuild)}
                      isOffline={isOffline}
                      currentUserRole={userProfile?.role || 'Standard User'}
                   />;
          }
          return null;
        }
        return <p className="p-4 leading-relaxed">{message.content}</p>;
    }
  };
  
  const industries = ["General", "Financial Services", "Healthcare & Life Sciences", "Government", "Retail & Consumer Goods", "Manufacturing", "Non-Profit"];
  const examplesToShow = industryExamples[industry] || industryExamples["General"];

  if (isAuthLoading || isLoadingSharedPlan) {
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center">
            <LoadingScreen 
                title={isLoadingSharedPlan ? "Loading Shared Plan" : "Authenticating..."}
                messages={isLoadingSharedPlan ? sharedPlanLoadingMessages : ["Connecting to your account...", "Loading your plans..."]}
                showProgressBar={false}
            />
        </div>
    );
  }

  if (appState === 'splash') {
    return <SplashPage />;
  }

  if (appState === 'admin') {
    return <AdminDashboardPage onExit={() => setAppState('chat')} />;
  }

  if (appState === 'crm') {
    return <CrmPage onExit={() => setAppState('chat')} />;
  }

  return (
    <>
      <ErrorBoundary>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </ErrorBoundary>
      <ErrorBoundary>
        <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
      </ErrorBoundary>
      <ErrorBoundary>
        <HowToUseModal isOpen={isHowToUseModalOpen} onClose={() => setIsHowToUseModalOpen(false)} />
      </ErrorBoundary>
      <ErrorBoundary>
        <SaveVersionNotesModal
          isOpen={saveNotesModalData.isOpen}
          onClose={() => setSaveNotesModalData({ isOpen: false })}
          onSave={handleSaveVersionWithNotes}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <SavedPlansModal 
          isOpen={isSavedPlansModalOpen}
          onClose={() => setIsSavedPlansModalOpen(false)}
          plans={savedPlans}
          onView={handleViewPlan}
          onDelete={handleDeletePlan}
          onCompare={handleStartCompare}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <VersionComparisonModal
          isOpen={isComparisonModalOpen}
          onClose={() => setIsComparisonModalOpen(false)}
          versions={versionsToCompare}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        {currentUser && userProfile && (
            <ProfilePage 
                isOpen={isProfileModalOpen} 
                onClose={() => setIsProfileModalOpen(false)} 
                onLogout={handleLogout} 
                tokenData={tokenData}
                onOpenTokenUsageModal={() => setIsTokenUsageModalOpen(true)}
                currentUser={currentUser}
                userProfile={userProfile}
                onGoToAdmin={() => setAppState('admin')}
            />
        )}
      </ErrorBoundary>
      <ErrorBoundary>
        <TokenUsageModal
            isOpen={isTokenUsageModalOpen}
            onClose={() => setIsTokenUsageModalOpen(false)}
            tokensUsed={tokenData.tokensUsed}
            monthlyLimit={tokenData.monthlyTokens}
            bonusTokens={tokenData.bonusTokens}
            resetDate={tokenData.resetDate}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        {messages.length <= 1 && <GuidedTour isOpen={showTour} onClose={() => { setShowTour(false); localStorage.setItem('hasCompletedTour', 'true'); }} />}
      </ErrorBoundary>
      <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
        <div className={`sticky z-20 ${isOffline ? 'top-0' : '-top-12'} transition-all duration-300`}>
            {isOffline && (
                <div className="bg-yellow-100 border-b-2 border-yellow-300 text-yellow-800 text-sm font-semibold p-2 text-center w-full animate-slide-in-down">
                    Offline Mode: Could not connect to the database. Saving and loading plans are disabled.
                </div>
            )}
        </div>
        <header className={`w-full bg-white backdrop-blur-sm border-b border-slate-200 shadow-sm sticky z-10 ${isOffline ? 'top-[36px]' : 'top-0'} transition-all duration-300`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
            <div className="flex items-center">
              <img src="https://carhostinggurus.com/wp-content/uploads/2025/09/6756-1.png" alt="Application Logo" className="h-16 sm:h-20 w-auto" />
            </div>
            <div className="flex items-center gap-2">
                <button 
                  onClick={() => setAppState('crm')}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" 
                  aria-label="Open Lead Management"
                >
                  <BullseyeIcon className="h-6 w-6"/>
                </button>
                <button 
                  onClick={() => setIsSavedPlansModalOpen(true)}
                  disabled={isOffline}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                  aria-label="View saved plans"
                >
                  <SavedPlansIcon className="h-6 w-6"/>
                </button>
                 <button 
                  onClick={() => setIsTokenUsageModalOpen(true)}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" 
                  aria-label="View Token Usage"
                >
                  <CurrencyDollarIcon className="h-6 w-6"/>
                </button>
                 <button 
                  onClick={() => setIsHowToUseModalOpen(true)}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" 
                  aria-label="How to use this app"
                >
                  <QuestionMarkCircleIcon className="h-6 w-6"/>
                </button>
                <button 
                  onClick={() => setIsAboutModalOpen(true)}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" 
                  aria-label="About this app"
                >
                  <InfoIcon className="h-6 w-6"/>
                </button>
                <div className="w-px h-6 bg-slate-200 mx-1"></div>
                <button 
                  onClick={() => setIsProfileModalOpen(true)}
                  className="p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" 
                  aria-label="Open Profile"
                >
                  {currentUser?.photoURL ? <img src={currentUser.photoURL} alt="Profile" className="h-6 w-6 rounded-full"/> : <UserCircleIcon className="h-6 w-6"/>}
                </button>
            </div>
          </div>
        </header>

        <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 w-full flex flex-col">
          <div className="flex-grow space-y-6 overflow-y-auto">
              {messages.map((msg, index) => (
                  <div key={index} className={`flex items-start gap-4 animate-fade-in ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.role === 'assistant' && <img src="https://t4.ftcdn.net/jpg/09/43/48/93/360_F_943489384_zq3u5kkefFjPY3liE6t81KrX8W3lvxSz.jpg" alt="AI Architect" className="h-8 w-8 rounded-full flex-shrink-0 mt-2 object-cover" />}
                      <div className={`w-full max-w-4xl rounded-xl shadow-md ${msg.role === 'user' 
                          ? 'bg-salesforce-blue text-white' 
                          : 'bg-white border border-slate-200'}`}>
                          <ErrorBoundary>
                            {renderMessageContent(msg)}
                          </ErrorBoundary>
                      </div>
                  </div>
              ))}
              <div ref={chatEndRef} />
          </div>

          <div className="mt-6">
              {!isGenerating && messages.length <= 1 && (
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 animate-fade-in">
                      {examplesToShow.map((ex) => (
                          <button 
                          key={ex} 
                          onClick={() => handleGenerate(ex)}
                          className="p-3 bg-white rounded-lg text-slate-600 text-sm hover:bg-slate-50 border border-slate-200 transition-colors duration-200 text-left"
                          >
                          {ex}
                          </button>
                      ))}
                  </div>
              )}
              <div className="relative" ref={promptsPopoverRef}>
                {isRecentPromptsOpen && recentPrompts.length > 0 && (
                    <div className="absolute bottom-full w-full mb-2 p-2 bg-white rounded-xl shadow-lg border border-slate-200 z-20 max-h-60 overflow-y-auto animate-fade-in"
                         style={{ animationDuration: '200ms' }}>
                        <p className="text-xs font-semibold text-slate-400 uppercase px-2 pb-1">Recent Prompts</p>
                        <ul className="space-y-1">
                            {recentPrompts.map((prompt, index) => (
                                <li key={index}>
                                    <button
                                        onClick={() => handleSelectRecentPrompt(prompt)}
                                        className="w-full text-left p-2 rounded-md text-sm text-slate-600 hover:bg-slate-100 transition-colors"
                                        title={prompt}
                                    >
                                        <p className="truncate">{prompt}</p>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                <div className="w-full sticky bottom-0 pt-4 bg-slate-100">
                    <div className="mb-2 flex justify-start items-center gap-2">
                         <label
                           htmlFor="industry-select"
                           className="flex-shrink-0 text-sm font-semibold text-slate-600"
                         >
                           Specialize by Industry:
                         </label>
                       <select
                         id="industry-select"
                         data-tour-id="industry-selector"
                         value={industry}
                         onChange={(e) => setIndustry(e.target.value)}
                         disabled={isGenerating}
                         className="bg-white border-slate-300 rounded-md text-sm font-medium text-slate-700 focus:ring-salesforce-blue focus:border-salesforce-blue shadow-sm"
                       >
                        {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                       </select>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="bg-white p-2 rounded-xl shadow-lg border border-slate-200 focus-within:ring-2 focus-within:ring-salesforce-blue transition-shadow duration-300 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setIsRecentPromptsOpen(prev => !prev)}
                              className="flex-shrink-0 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              aria-label="Recent Prompts"
                              title="Recent Prompts"
                              disabled={recentPrompts.length === 0}
                            >
                              <ClockIcon className="h-5 w-5" />
                            </button>
                            
                            <textarea
                              data-tour-id="prompt-input"
                              value={input}
                              onChange={(e) => setInput(e.target.value)}
                              onKeyDown={(e) => {
                                  if (e.key === 'Enter' && !e.shiftKey) {
                                      e.preventDefault();
                                      handleSubmit(e);
                                  }
                              }}
                              placeholder="Describe your Salesforce vision..."
                              className="w-full h-12 p-3 bg-white text-slate-900 placeholder-slate-400 resize-none focus:outline-none text-base"
                              disabled={isGenerating}
                            />
                            <button
                                type="submit"
                                disabled={isGenerating || !input.trim()}
                                className="flex items-center gap-2 bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform disabled:bg-slate-400 disabled:cursor-not-allowed"
                            >
                                {isGenerating ? <SpinnerIcon className="h-5 w-5 animate-spin" /> : <GenerateIcon className="h-5 w-5" />}
                                <span>{isGenerating ? 'Generating...' : 'Send'}</span>
                            </button>
                        </div>
                    </form>
                </div>
              </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default App;