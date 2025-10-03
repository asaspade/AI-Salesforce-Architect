import React, { useState, useRef, ChangeEvent, useEffect } from 'react';
import { CloseIcon, CameraIcon, UserCircleIcon, CreditCardIcon, KeyIcon, ArrowRightOnRectangleIcon, Cog6ToothIcon, SpinnerIcon } from './icons';
import { UserProfile } from '../types';
import { User as FirebaseUser } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import * as firebaseService from '../services/firebaseService';

interface ProfilePageProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  tokenData: {
    tokensUsed: number;
    monthlyTokens: number;
    bonusTokens: number;
  };
  onOpenTokenUsageModal: () => void;
  currentUser: FirebaseUser;
  userProfile: UserProfile;
  onGoToAdmin: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ 
  isOpen, 
  onClose, 
  onLogout, 
  tokenData, 
  onOpenTokenUsageModal, 
  currentUser, 
  userProfile, 
  onGoToAdmin 
}) => {
  const [displayName, setDisplayName] = useState(currentUser.displayName || '');
  const [profilePic, setProfilePic] = useState<string | null>(currentUser.photoURL);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setDisplayName(currentUser.displayName || '');
    setProfilePic(currentUser.photoURL);
  }, [currentUser]);

  if (!isOpen) return null;

  const handlePhotoUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const downloadURL = await firebaseService.uploadProfileImage(currentUser.uid, file);
      if (downloadURL) {
        setProfilePic(downloadURL);
      }
      setIsUploading(false);
    }
  };
  
  const handleConfirmPasswordReset = () => {
    // In a real app, you would handle the password update logic here using Firebase Auth functions.
    console.log("Password reset functionality would be implemented here.");
    setIsResettingPassword(false);
    setNewPassword('');
  };

  const totalAvailableTokens = tokenData.monthlyTokens + tokenData.bonusTokens;
  const tokenPercentageUsed = totalAvailableTokens > 0 ? (tokenData.tokensUsed / totalAvailableTokens) * 100 : 0;

  return (
    <div
      className="fixed inset-0 frosted-bg bg-white/40 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-page-title"
    >
      <div
        className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-4xl m-4 relative flex flex-col h-full max-h-[90vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-200 bg-white rounded-t-2xl">
          <h2 id="profile-page-title" className="text-xl font-bold text-slate-900">Account Settings</h2>
        </div>

        <div className="flex-grow grid grid-cols-1 md:grid-cols-3 overflow-y-auto">
            {/* Left Column: Profile Info */}
            <div className="md:col-span-1 p-6 border-b md:border-b-0 md:border-r border-slate-200 bg-white">
                <div className="flex flex-col items-center text-center">
                    <div className="relative mb-4 group">
                        {profilePic ? (
                            <img src={profilePic} alt="Profile" className="h-28 w-28 rounded-full object-cover" />
                        ) : (
                            <UserCircleIcon className="h-28 w-28 text-slate-300" />
                        )}
                        <button 
                            onClick={handlePhotoUploadClick}
                            disabled={isUploading}
                            className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Change profile picture"
                        >
                            {isUploading ? <SpinnerIcon className="h-7 w-7 animate-spin" /> : <CameraIcon className="h-7 w-7" />}
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handlePhotoChange}
                            className="hidden"
                            accept="image/*"
                        />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">{displayName}</h3>
                    <p className="text-sm text-slate-500">{currentUser.email}</p>
                </div>
            </div>

            {/* Right Column: Settings */}
            <div className="md:col-span-2 p-6 space-y-8">
                {/* Account Settings */}
                <section>
                    <h4 className="text-lg font-semibold text-slate-800 mb-4">Profile</h4>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="full-name" className="block text-sm font-medium text-slate-700">Full Name</label>
                            <input
                                type="text"
                                id="full-name"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue"
                            />
                        </div>
                        <div>
                            {!isResettingPassword ? (
                                <button
                                    onClick={() => setIsResettingPassword(true)}
                                    className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg text-sm"
                                >
                                    <KeyIcon className="h-4 w-4" /> Reset Password
                                </button>
                            ) : (
                                <div className="bg-slate-100 p-3 rounded-lg border border-slate-200 space-y-2 animate-fade-in">
                                    <label htmlFor="new-password" className="block text-sm font-medium text-slate-700">New Password</label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="password"
                                            id="new-password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Enter new password"
                                            className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue"
                                            autoFocus
                                        />
                                        <button
                                            onClick={handleConfirmPasswordReset}
                                            className="bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-lg text-sm flex-shrink-0"
                                        >
                                            Confirm
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsResettingPassword(false);
                                                setNewPassword('');
                                            }}
                                            className="text-sm font-medium text-slate-600 hover:text-slate-800"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Token Usage */}
                <section>
                    <h4 className="text-lg font-semibold text-slate-800 mb-4">Token Usage</h4>
                    <div className="bg-white p-5 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-baseline mb-1">
                            <span className="text-sm font-medium text-slate-600">
                                {tokenData.tokensUsed.toLocaleString()} / {totalAvailableTokens.toLocaleString()} used
                            </span>
                            <span className="text-sm font-semibold text-salesforce-blue">
                                {Math.round(100 - tokenPercentageUsed)}% remaining
                            </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                            <div 
                                className="bg-gradient-to-r from-salesforce-light-blue to-salesforce-blue h-3 rounded-full" 
                                style={{ width: `${tokenPercentageUsed}%` }}
                            ></div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <p className="text-slate-500">Monthly Limit</p>
                                <p className="text-lg font-semibold text-slate-800">{tokenData.monthlyTokens.toLocaleString()}</p>
                            </div>
                             <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <p className="text-slate-500">Bonus Tokens</p>
                                <p className="text-lg font-semibold text-slate-800">{tokenData.bonusTokens.toLocaleString()}</p>
                            </div>
                        </div>
                        <button 
                            onClick={onOpenTokenUsageModal} 
                            className="mt-5 w-full text-center bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
                        >
                            Manage Plan & Billing
                        </button>
                    </div>
                </section>
                
                 {/* Subscription & Billing */}
                <section>
                    <h4 className="text-lg font-semibold text-slate-800 mb-4">Subscription & Billing</h4>
                    <div className="bg-white p-4 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-slate-800">Architect Pro Plan</p>
                                <p className="text-sm text-slate-500">Renews on Jan 1, {new Date().getFullYear() + 1}</p>
                            </div>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Active
                            </span>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-3">
                            <CreditCardIcon className="h-6 w-6 text-slate-400 flex-shrink-0" />
                            <div>
                                <p className="font-medium text-slate-700">Visa ending in 4242</p>
                                <p className="text-xs text-slate-500">Expires 12/26</p>
                            </div>
                        </div>
                         <button className="mt-3 text-sm font-medium text-salesforce-blue hover:text-blue-700">Manage Subscription</button>
                    </div>
                </section>

            </div>
        </div>

        <div className="p-5 bg-white rounded-b-2xl border-t border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-600 transition-colors"
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
              Log Out
            </button>
            {userProfile.role === 'Admin' && (
                <button
                    onClick={() => {
                        onGoToAdmin();
                        onClose();
                    }}
                    className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-salesforce-blue transition-colors"
                >
                    <Cog6ToothIcon className="h-5 w-5" />
                    <span>Admin Dashboard</span>
                </button>
            )}
          </div>
          <div>
            <button onClick={onClose} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg text-sm mr-2">
                Cancel
            </button>
             <button onClick={onClose} className="bg-salesforce-blue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm">
                Save Changes
            </button>
          </div>
        </div>
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-200 transition-colors" aria-label="Close">
          <CloseIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};