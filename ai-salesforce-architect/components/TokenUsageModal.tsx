import React from 'react';
import { CloseIcon, CheckCircleIcon, CurrencyDollarIcon, TrendingUpIcon } from './icons';

interface TokenUsageModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokensUsed: number;
  monthlyLimit: number;
  bonusTokens: number;
  resetDate: string;
}

const tokenCosts = [
  { action: "1 Salesforce API request (read/write)", cost: 10 },
  { action: "1 Lead enrichment (scraping + AI cleanup)", cost: 500 },
  { action: "1 AI-generated email or report", cost: 1000 },
  { action: "1 Voice agent minute (call, transcription, or response)", cost: 2000 },
  { action: "1 Data sync job (bulk import/export)", cost: 5000 },
];

const planTiers = [
    { name: "Starter", tokens: "500,000", price: "Included", current: true },
    { name: "Pro Add-On", tokens: "1.5M", price: "$299/mo", current: false },
    { name: "Business Add-On", tokens: "5M", price: "$499/mo", current: false },
    { name: "Enterprise", tokens: "10M+", price: "Contact Us", current: false },
];

const tokenAddons = [
    { tokens: "100,000", price: "$49.99" },
    { tokens: "250,000", price: "$99.99" },
    { tokens: "1,000,000", price: "$199.99" },
];

export const TokenUsageModal: React.FC<TokenUsageModalProps> = ({ isOpen, onClose, tokensUsed, monthlyLimit, bonusTokens, resetDate }) => {
  if (!isOpen) return null;

  const totalAvailable = monthlyLimit + bonusTokens;
  const percentageUsed = totalAvailable > 0 ? (tokensUsed / totalAvailable) * 100 : 0;
  const formattedResetDate = new Date(resetDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="token-usage-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl m-4 relative flex flex-col h-full max-h-[90vh] animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <CurrencyDollarIcon className="h-8 w-8 text-salesforce-blue" />
            <div>
              <h2 id="token-usage-title" className="text-2xl font-bold text-slate-900">Token Usage & Billing</h2>
              <p className="text-sm text-slate-500">Salesforce Ultimate Agent Plan - $149/month</p>
            </div>
          </div>
        </div>

        <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 overflow-y-auto">
          {/* Left Column: Usage and Breakdown */}
          <div className="p-6 lg:border-r border-slate-200 space-y-6">
            <section>
                <h3 className="text-lg font-semibold text-slate-800">Monthly Usage</h3>
                <div className="mt-3">
                    <div className="flex justify-between items-baseline mb-1">
                        <p className="text-sm text-slate-600">
                            <span className="font-bold text-slate-800">{tokensUsed.toLocaleString()}</span> / {totalAvailable.toLocaleString()} tokens used
                        </p>
                        <p className="text-xs text-slate-500">Resets on {formattedResetDate}</p>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                        <div 
                            className="bg-salesforce-blue h-4 rounded-full transition-all duration-500 ease-out" 
                            style={{ width: `${percentageUsed}%` }}
                        />
                    </div>
                     <p className="text-xs text-slate-500 mt-1">
                        Monthly Limit: {monthlyLimit.toLocaleString()} + Bonus: {bonusTokens.toLocaleString()}
                    </p>
                </div>
            </section>
            <section>
                <h3 className="text-lg font-semibold text-slate-800">Token Usage Breakdown</h3>
                <div className="mt-3 bg-slate-50 rounded-lg border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-100">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Action</th>
                                <th className="px-4 py-2 text-right text-xs font-medium text-slate-500 uppercase">Token Cost</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {tokenCosts.map((item, i) => (
                                <tr key={i}>
                                    <td className="px-4 py-2 text-sm text-slate-600">{item.action}</td>
                                    <td className="px-4 py-2 text-sm text-slate-800 font-mono text-right">{item.cost.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
          </div>
          {/* Right Column: Upgrades and Add-ons */}
          <div className="p-6 bg-slate-50/70 space-y-6">
            <section>
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2"><TrendingUpIcon className="h-5 w-5"/>Upgrade Your Plan</h3>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {planTiers.map(tier => (
                        <div key={tier.name} className={`p-4 rounded-lg border-2 ${tier.current ? 'border-salesforce-blue bg-blue-50' : 'bg-white border-slate-200'}`}>
                            <h4 className="font-bold text-slate-800">{tier.name}</h4>
                            <p className="text-sm text-slate-600">{tier.tokens} tokens/mo</p>
                            <p className="text-lg font-bold text-slate-900 mt-2">{tier.price}</p>
                            <button disabled={tier.current} className="mt-3 w-full text-center bg-slate-800 text-white font-semibold py-1.5 px-3 rounded-md text-sm hover:bg-slate-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed">
                                {tier.current ? 'Current Plan' : 'Upgrade'}
                            </button>
                        </div>
                    ))}
                </div>
            </section>
             <section>
                <h3 className="text-lg font-semibold text-slate-800">Need More? Buy Add-On Tokens</h3>
                <p className="text-sm text-slate-500 mt-1">One-time purchase. These tokens do not expire.</p>
                 <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {tokenAddons.map(addon => (
                        <div key={addon.tokens} className="p-4 rounded-lg bg-white border border-slate-200 text-center">
                            <p className="text-xl font-bold text-salesforce-blue">{addon.tokens}</p>
                            <p className="text-sm text-slate-500">tokens</p>
                            <button className="mt-3 w-full text-center bg-green-600 text-white font-semibold py-1.5 px-3 rounded-md text-sm hover:bg-green-700 transition-colors">
                                Buy for {addon.price}
                            </button>
                        </div>
                    ))}
                </div>
            </section>
          </div>
        </div>
        
        <div className="p-4 bg-slate-100 rounded-b-2xl text-center border-t border-slate-200">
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
