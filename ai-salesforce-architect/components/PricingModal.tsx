import React, { useState } from 'react';
import { CloseIcon, CheckCircleIcon, SpinnerIcon, BriefcaseIcon, WrenchScrewdriverIcon, GaugeIcon, GlobeAmericasIcon, CurrencyDollarIcon, GoogleIcon, MailIcon } from './icons';
import * as firebaseService from '../services/firebaseService';


interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoogleSignIn: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onGoogleSignIn }) => {
    const [isSigningIn, setIsSigningIn] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);


    if (!isOpen) return null;

    const handleCloseAndReset = () => {
        setEmail('');
        setPassword('');
        setError('');
        setIsSignUp(false);
        setIsSigningIn(false);
        onClose();
    }

    const handleGoogleSignIn = async () => {
        setIsSigningIn(true);
        setError('');
        try {
            await onGoogleSignIn();
        } catch (err: any) {
            console.error("Google Sign in failed:", err);
            let friendlyError = "Google Sign-In failed. Please try again.";
            if (err.code) {
                switch(err.code) {
                    case 'auth/popup-closed-by-user':
                        friendlyError = "Sign-in was cancelled. Please try again.";
                        break;
                    case 'auth/popup-blocked':
                        friendlyError = "Popup blocked by browser. Please allow popups for this site to sign in.";
                        break;
                    case 'auth/unauthorized-domain':
                        friendlyError = "This domain is not authorized for sign-in. The app owner needs to configure this in Firebase.";
                        break;
                    case 'auth/cancelled-popup-request':
                        // This is not a user-facing error. The first popup is still active.
                        return;
                    default:
                        friendlyError = `An unexpected error occurred (${err.code}). Please try again.`
                }
            }
            setError(friendlyError);
            setIsSigningIn(false);
        }
    };
    
    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSigningIn(true);
        setError('');
        try {
            if (isSignUp) {
                await firebaseService.signUpWithEmail(email, password);
            } else {
                await firebaseService.signInWithEmail(email, password);
            }
            // onAuthStateChanged will handle closing the modal
        } catch (err: any) {
            let friendlyError = "An unknown error occurred.";
            if (err.code) {
                switch(err.code) {
                    case 'auth/invalid-email':
                        friendlyError = "Please enter a valid email address.";
                        break;
                    case 'auth/user-not-found':
                    case 'auth/wrong-password':
                        friendlyError = "Invalid email or password.";
                        break;
                    case 'auth/email-already-in-use':
                        friendlyError = "An account with this email already exists.";
                        break;
                    case 'auth/weak-password':
                        friendlyError = "Password should be at least 6 characters.";
                        break;
                    default:
                        friendlyError = "Authentication failed. Please try again.";
                }
            }
            setError(friendlyError);
            setIsSigningIn(false);
        }
    };

    const features = {
        "Strategic Planning & GTM": [
            "Industry-Specific Roadmaps",
            "Executive Impact Reports & KPIs",
            "Go-to-Market Evaluation",
            "Generative Pitch Decks",
            "Persona-based AI Coaching"
        ],
        "Technical Execution & QA": [
            "Interactive Architecture Diagrams",
            "Step-by-Step Build Plans",
            "Deployable Salesforce Metadata",
            "User Acceptance Test Cases",
            "Data Migration Plans"
        ],
        "Optimization & Health": [
            "Proprietary Org Health Score™",
            "Proactive Risk Radar",
            "Continuous ROI Tracker Template",
            "Expert Consultation Flags",
        ],
         "Adoption & Ecosystem": [
            "AI-Generated Training Collateral",
            "Certified Partner Marketplace",
            "AI Lead Generation",
            "Unlimited Plan Sharing"
        ]
    };

    return (
        <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 animate-fade-in"
            onClick={handleCloseAndReset}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl relative flex flex-col animate-slide-in-down h-full max-h-[90vh] mt-8"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-4 sm:p-6 border-b border-slate-200 text-center sticky top-0 bg-white/80 backdrop-blur-sm z-10">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Unlock the AI Operating System for CRM Success</h2>
                    <p className="text-slate-500 mt-1">{isSignUp ? 'Create your account to get started.' : 'Sign in to continue.'}</p>
                </div>

                <div className="flex-grow grid grid-cols-1 lg:grid-cols-5 overflow-hidden">
                    {/* Features Column (Left on Desktop) */}
                    <div className="lg:col-span-3 order-2 lg:order-1 p-6 sm:p-8 overflow-y-auto">
                        <h3 className="text-xl font-semibold text-slate-800">Everything you need to go from idea to invoice:</h3>
                         <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                            <div>
                                <h4 className="font-semibold text-slate-700 flex items-center gap-2"><BriefcaseIcon className="h-5 w-5 text-salesforce-blue"/>Strategic Planning & GTM</h4>
                                <ul className="mt-2 space-y-2">
                                    {features["Strategic Planning & GTM"].map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-600"><CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0"/>{f}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h4 className="font-semibold text-slate-700 flex items-center gap-2"><WrenchScrewdriverIcon className="h-5 w-5 text-salesforce-blue"/>Technical Execution & QA</h4>
                                <ul className="mt-2 space-y-2">
                                    {features["Technical Execution & QA"].map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-600"><CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0"/>{f}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h4 className="font-semibold text-slate-700 flex items-center gap-2"><GaugeIcon className="h-5 w-5 text-salesforce-blue"/>Optimization & Health</h4>
                                <ul className="mt-2 space-y-2">
                                    {features["Optimization & Health"].map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-600"><CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0"/>{f}</li>)}
                                </ul>
                            </div>
                              <div>
                                <h4 className="font-semibold text-slate-700 flex items-center gap-2"><GlobeAmericasIcon className="h-5 w-5 text-salesforce-blue"/>Adoption & Ecosystem</h4>
                                <ul className="mt-2 space-y-2">
                                    {features["Adoption & Ecosystem"].map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-600"><CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0"/>{f}</li>)}
                                </ul>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-200">
                            <blockquote className="text-center">
                                <p className="text-lg text-slate-800 font-medium italic">"This tool saved me 40+ hours on my last proposal and helped me land a $25k project. It's a no-brainer for any serious Salesforce professional."</p>
                                <footer className="mt-2 text-sm text-slate-500">— Certified Salesforce Architect</footer>
                            </blockquote>
                        </div>
                    </div>
                    
                    {/* Pricing Column (Right on Desktop) */}
                    <div className="lg:col-span-2 order-1 lg:order-2 bg-slate-50 p-6 sm:p-8 border-b lg:border-b-0 lg:border-l border-slate-200 overflow-y-auto">
                       <h3 className="text-lg font-semibold text-salesforce-blue">Architect Pro Plan</h3>
                       <p className="mt-2">
                           <span className="text-4xl font-extrabold text-slate-900">$149</span>
                           <span className="text-slate-500"> / month</span>
                       </p>
                       <p className="text-sm text-slate-600 mt-2">Billed annually. Cancel anytime.</p>
                   
                      <div className="mt-6 space-y-4">
                           <form onSubmit={handleEmailSubmit} className="space-y-3">
                                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" required className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue text-slate-900" />
                                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue text-slate-900" />
                                <button type="submit" disabled={isSigningIn} className="w-full flex items-center justify-center gap-2 bg-salesforce-blue text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400">
                                    {isSigningIn && !error ? <SpinnerIcon className="h-5 w-5 animate-spin"/> : <MailIcon className="h-5 w-5" />}
                                    {isSignUp ? 'Create Account' : 'Sign In with Email'}
                                </button>
                           </form>
                           
                           <div className="relative flex py-2 items-center">
                               <div className="flex-grow border-t border-slate-300"></div>
                               <span className="flex-shrink mx-4 text-slate-500 text-xs">OR</span>
                               <div className="flex-grow border-t border-slate-300"></div>
                           </div>

                           <button 
                                onClick={handleGoogleSignIn}
                                disabled={isSigningIn}
                                className="w-full flex items-center justify-center gap-3 bg-white text-slate-700 font-semibold py-2.5 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors disabled:opacity-70"
                           >
                               {isSigningIn ? <SpinnerIcon className="h-5 w-5 animate-spin"/> : <GoogleIcon className="h-5 w-5" />}
                               Continue with Google
                           </button>
                       </div>

                       {error && <p className="text-xs text-red-600 text-center mt-3">{error}</p>}
                       
                       <p className="text-xs text-slate-500 text-center mt-4">
                           {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                           <button onClick={() => { setIsSignUp(!isSignUp); setError(''); }} className="font-semibold text-salesforce-blue hover:underline">
                               {isSignUp ? 'Sign In' : 'Sign Up'}
                           </button>
                       </p>

                       <p className="text-xs text-slate-500 text-center mt-3">By signing in, you agree to our Terms of Service.</p>

                       <div className="mt-8 pt-8 border-t border-slate-200">
                           <h4 className="text-lg font-bold text-slate-900 text-center">A Ridiculously Good ROI</h4>
                           <div className="mt-4 bg-white p-4 rounded-lg border border-slate-200 text-center">
                               <CurrencyDollarIcon className="h-10 w-10 text-green-500 mx-auto"/>
                               <p className="mt-2 text-slate-700">
                                   The app's own Go-to-Market plan for a typical project suggests a price of <strong className="text-slate-900">$8,000 - $15,000</strong>.
                               </p>
                               <p className="mt-3 font-semibold text-salesforce-blue">
                                   Just ONE successful project pays for your subscription for over 5 years.
                               </p>
                           </div>
                           <p className="text-sm text-slate-600 mt-4 text-center">Stop billing by the hour. Start delivering high-value outcomes.</p>
                       </div>
                    </div>
                </div>

                <button onClick={handleCloseAndReset} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" aria-label="Close">
                    <CloseIcon className="h-6 w-6" />
                </button>
            </div>
        </div>
    );
};