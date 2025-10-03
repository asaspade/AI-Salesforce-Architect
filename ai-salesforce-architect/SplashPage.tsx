import React, { useState } from 'react';
import { CloseIcon, CheckCircleIcon, SparklesIcon, DocumentTextIcon, ChartBarIcon, BriefcaseIcon, SpinnerIcon, LightbulbIcon, ShieldCheckIcon, TableauIcon, CurrencyDollarIcon, ClockIcon, TrendingUpIcon } from './icons';
import { heroImageBase64 } from '../assets/images';
import { TermsOfServiceModal } from './TermsOfServiceModal';
import { PrivacyPolicyModal } from './PrivacyPolicyModal';
import { ContactModal } from './ContactModal';
import { PricingModal } from './PricingModal';
import * as firebaseService from '../services/firebaseService';

interface SplashPageProps {
  // Props are no longer needed as auth is handled internally
}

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

const DashboardShowcase: React.FC = () => (
    <div className="bg-white/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/30 shadow-xl mt-8">
        <h4 className="text-lg font-bold text-slate-800 text-center">From Prompt to Presentation-Ready Dashboard</h4>
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Chart 1: ROI Over Time */}
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-md">
                <p className="text-sm font-semibold text-slate-700">Projected ROI Over Time</p>
                <svg viewBox="0 0 150 100" className="w-full h-auto mt-2">
                    <line x1="10" y1="0" x2="10" y2="90" stroke="#e2e8f0" strokeWidth="1" />
                    <line x1="10" y1="90" x2="150" y2="90" stroke="#e2e8f0" strokeWidth="1" />
                    <path d="M 10 80 C 40 70, 70 30, 100 20 S 140 0, 145 5" stroke="#0070D2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <circle cx="145" cy="5" r="3" fill="#0070D2" />
                </svg>
            </div>
            {/* Chart 2: KPI Bullet Chart */}
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-md">
                <p className="text-sm font-semibold text-slate-700">Lead Conversion Rate (%)</p>
                <div className="relative h-5 mt-3 bg-slate-100 rounded">
                    <div className="absolute h-full bg-slate-200 rounded" style={{width: '60%'}}></div>
                    <div className="absolute h-full bg-slate-300 rounded" style={{width: '30%'}}></div>
                    <div className="absolute h-full bg-blue-500 rounded-l" style={{width: '45%'}}></div>
                    <div className="absolute top-[-4px] h-8 w-0.5 bg-red-500" style={{left: '75%'}}></div>
                </div>
            </div>
             {/* Chart 3: System Architecture */}
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-md lg:col-span-2">
                <p className="text-sm font-semibold text-slate-700">Multi-Cloud Architecture</p>
                 <svg viewBox="0 0 200 80" className="w-full h-auto mt-2">
                    <rect x="10" y="20" width="40" height="25" rx="3" fill="#00A1E0" />
                    <text x="30" y="38" fontSize="6" fill="white" textAnchor="middle">Salesforce</text>
                     <rect x="80" y="20" width="40" height="25" rx="3" fill="#0072C6" />
                    <text x="100" y="38" fontSize="6" fill="white" textAnchor="middle">Azure</text>
                     <rect x="150" y="20" width="40" height="25" rx="3" fill="#FFC107" />
                    <text x="170" y="38" fontSize="6" fill="black" textAnchor="middle">Workday</text>
                    <path d="M 50 32.5 Q 65 10, 80 32.5" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)"/>
                    <path d="M 120 32.5 Q 135 55, 150 32.5" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)"/>
                    <defs><marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" /></marker></defs>
                </svg>
            </div>
        </div>
        <div className="mt-2 flex justify-end items-center gap-1.5 text-xs text-slate-400">
            <TableauIcon className="h-4 w-4" />
            <span>Powered by Tableau</span>
        </div>
    </div>
);


export const SplashPage: React.FC<SplashPageProps> = () => {
    const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
    const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
    const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [activeIndustry, setActiveIndustry] = useState('General');

    const handleSignIn = async (provider: 'google') => {
        try {
            if (provider === 'google') {
                await firebaseService.signInWithGoogle();
            }
            // The onAuthStateChanged listener in App.tsx will handle the rest.
        } catch (error) {
            console.error("Sign in failed", error);
            alert("Could not sign in. Please try again.");
        }
    };
    
    const features = [
      {
        name: "Multi-System Architecture",
        description: "Generate compliant ERDs and integration patterns for Salesforce, Workday, Marketo, and Azure.",
        icon: SparklesIcon
      },
      {
        name: "Tableau-Powered Dashboards",
        description: "Automatically design and visualize KPIs, ROI projections, and implementation timelines in presentation-ready dashboards.",
        icon: ChartBarIcon
      },
      {
        name: "Secure by Design",
        description: "Embed compliance from the start. Generate audit reports for FedRAMP, NIST, and HIPAA, plus comprehensive risk mitigation plans.",
        icon: ShieldCheckIcon
      },
      {
        name: "Accelerated Execution",
        description: "Go from prompt to plan with deployable metadata, UAT test cases, and AI-coaching for every stakeholder.",
        icon: DocumentTextIcon
      },
    ];

    return (
        <div className="min-h-screen font-sans frosted-bg">
            <div className="bg-white/40 backdrop-blur-md">
                 <PricingModal 
                    isOpen={isPricingModalOpen}
                    onClose={() => setIsPricingModalOpen(false)}
                    onGoogleSignIn={() => handleSignIn('google')}
                />
                <TermsOfServiceModal isOpen={isTermsModalOpen} onClose={() => setIsTermsModalOpen(false)} />
                <PrivacyPolicyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
                <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
                
                {/* Full-screen hero section */}
                <div className="min-h-screen flex flex-col">
                    <header className="w-full bg-transparent sticky top-0 z-20">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
                            <div className="flex items-center">
                                <img src="https://carhostinggurus.com/wp-content/uploads/2025/09/6756-1.png" alt="Application Logo" className="h-16 sm:h-20 w-auto" />
                            </div>
                            <button 
                               onClick={() => setIsPricingModalOpen(true)}
                               className="bg-salesforce-blue text-white font-bold py-2 px-4 sm:px-5 rounded-full transition-all duration-300 transform hover:bg-blue-700 hover:scale-105 shadow-lg"
                            >
                              Sign In / Get Started
                            </button>
                        </div>
                    </header>
                    
                    <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                        <div className="grid lg:grid-cols-2 items-center gap-12 w-full py-8 sm:py-12">
                            <div className="animate-fade-in animate-slide-in-up text-center lg:text-left">
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-900">
                                   AI-Powered Blueprints for Enterprise & Government
                                </h1>
                                <p className="mt-6 text-lg text-slate-700 max-w-xl mx-auto lg:mx-0">
                                    Instantly generate secure, multi-cloud architectures and Tableau-powered dashboards for Salesforce, Workday, Marketo, and Azure. Go from complex requirements to a compliant, executable plan in minutes.
                                </p>
                                 <div className="mt-10 flex justify-center lg:justify-start">
                                     <button 
                                        onClick={() => setIsPricingModalOpen(true)}
                                        className="bg-salesforce-blue text-white font-bold py-3 px-6 sm:px-8 rounded-full text-lg transition-all duration-300 transform hover:bg-blue-700 hover:scale-105 shadow-xl"
                                    >
                                        Activate Your AI Architect
                                    </button>
                                </div>
                            </div>
                             <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                                <img src={heroImageBase64} alt="Salesforce Architecture Illustration" className="w-full h-auto" />
                            </div>
                        </div>
                    </main>
                </div>

                {/* Additional content below the fold */}
                <div id="features" className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="py-24">
                        <div className="max-w-5xl mx-auto text-center">
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Deliver Strategic Clarity, Not Just Code</h2>
                            <p className="mt-4 text-lg text-slate-700">
                                Transform complex requirements into auditable, executive-ready dashboards and blueprints. Justify value, align stakeholders, and win high-stakes government and enterprise contracts.
                            </p>
                        </div>
                        <div className="mt-12 max-w-4xl mx-auto">
                           <DashboardShowcase />
                        </div>
                        <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                            <div className="border-t-2 border-salesforce-blue pt-4">
                                <CurrencyDollarIcon className="h-10 w-10 mx-auto text-salesforce-blue" />
                                <h4 className="mt-2 text-lg font-semibold text-slate-800">Unlock Larger Deals</h4>
                                <p className="mt-1 text-slate-600">Target projects valued at $25k - $100k+ with data-driven proposals.</p>
                            </div>
                            <div className="border-t-2 border-salesforce-blue pt-4">
                                <ClockIcon className="h-10 w-10 mx-auto text-salesforce-blue" />
                                <h4 className="mt-2 text-lg font-semibold text-slate-800">Save 40+ Hours</h4>
                                <p className="mt-1 text-slate-600">Go from discovery to a full blueprint in minutes, not weeks.</p>
                            </div>
                            <div className="border-t-2 border-salesforce-blue pt-4">
                                <DocumentTextIcon className="h-10 w-10 mx-auto text-salesforce-blue" />
                                <h4 className="mt-2 text-lg font-semibold text-slate-800">80% Faster Proposals</h4>
                                <p className="mt-1 text-slate-600">Generate pitch decks, value drivers, and tech specs instantly.</p>
                            </div>
                            <div className="border-t-2 border-salesforce-blue pt-4">
                                <TrendingUpIcon className="h-10 w-10 mx-auto text-salesforce-blue" />
                                <h4 className="mt-2 text-lg font-semibold text-slate-800">Increase Win Rate</h4>
                                <p className="mt-1 text-slate-600">Impress clients with unmatched strategic depth and compliance-readiness.</p>
                            </div>
                        </div>
                    </div>

                    <div className="py-24 my-16 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 border border-white/30">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl font-bold text-slate-900">An OS for Your Enterprise Transformation Journey</h2>
                            <p className="mt-4 text-slate-600">From initial strategy to execution and ecosystem growth, get everything you need to lead high-impact, multi-cloud transformations.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 max-w-5xl mx-auto">
                            {features.map((feature, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-salesforce-blue/10 text-salesforce-blue flex items-center justify-center">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-800">{feature.name}</h3>
                                        <p className="mt-1 text-slate-500">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                 {/* Example Use Cases Section */}
                <div className="py-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl font-bold text-slate-900">See What You Can Build</h2>
                            <p className="mt-4 text-slate-600">Explore tailored use cases and see how the AI can solve industry-specific challenges in minutes.</p>
                        </div>
                        
                        <div className="mt-12 max-w-6xl mx-auto">
                            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8">
                                {Object.keys(industryExamples).map((industry) => (
                                    <button
                                        key={industry}
                                        onClick={() => setActiveIndustry(industry)}
                                        className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-200 ${
                                            activeIndustry === industry
                                                ? 'bg-salesforce-blue text-white shadow-md'
                                                : 'bg-white/80 text-slate-700 hover:bg-white hover:text-salesforce-blue'
                                        }`}
                                    >
                                        {industry}
                                    </button>
                                ))}
                            </div>

                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/30 shadow-xl min-h-[20rem]">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                    {industryExamples[activeIndustry as keyof typeof industryExamples].map((prompt, index) => (
                                        <div key={index} className="flex items-start gap-3 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                                            <LightbulbIcon className="h-5 w-5 text-amber-500 flex-shrink-0 mt-1" />
                                            <p className="text-slate-700">{prompt}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <h4 className="font-semibold text-slate-800">Product</h4>
                            <ul className="mt-4 space-y-2 text-slate-600">
                                <li><a href="#features" className="hover:text-salesforce-blue transition-colors">Features</a></li>
                                <li><button onClick={() => setIsPricingModalOpen(true)} className="hover:text-salesforce-blue transition-colors text-left">Pricing</button></li>
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold text-slate-800">Legal</h4>
                            <ul className="mt-4 space-y-2 text-slate-600">
                                <li><button onClick={() => setIsTermsModalOpen(true)} className="hover:text-salesforce-blue transition-colors text-left">Terms of Service</button></li>
                                <li><button onClick={() => setIsPrivacyModalOpen(true)} className="hover:text-salesforce-blue transition-colors text-left">Privacy Policy</button></li>
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold text-slate-800">Company</h4>
                            <ul className="mt-4 space-y-2 text-slate-600">
                                <li><button onClick={() => setIsContactModalOpen(true)} className="hover:text-salesforce-blue transition-colors text-left">Contact Us</button></li>
                            </ul>
                        </div>
                    </div>
                     <div className="mt-12 border-t border-slate-200 pt-8 text-center text-slate-500 text-sm">
                        <p>&copy; {new Date().getFullYear()} CRM Success OS. All Rights Reserved.</p>
                    </div>
                    <div className="mt-4 text-center">
                        <button onClick={() => handleSignIn('google')} className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
                            Admin Sign In
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};