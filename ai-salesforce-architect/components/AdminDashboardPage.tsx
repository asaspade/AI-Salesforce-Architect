
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChartPieIcon, UsersIcon, CreditCardIcon, Cog6ToothIcon, ArrowUpRightIcon, ArrowDownRightIcon, PencilIcon, TrashIcon, NoSymbolIcon, ArrowPathIcon, ClipboardDocumentListIcon, CheckCircleIcon, ShieldExclamationIcon, TrendingUpIcon, StripeIcon } from './icons';
import { ConfirmationModal } from './ConfirmationModal';

// Chart.js is global from index.html
declare const Chart: any;

// --- MOCK DATA ---
const generatePastDate = (daysAgo: number) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
};

const initialUsers = [
    { id: 1, name: 'Alex Chen', email: 'alex.chen@consulting.io', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(90), role: 'Admin' as const },
    { id: 2, name: 'Samantha Bee', email: 'sam.b@example.com', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(88), role: 'Standard User' as const },
    { id: 3, name: 'John Doe', email: 'j.doe@workplace.com', plan: 'Free Trial', status: 'Suspended', joined: generatePastDate(85), role: 'Standard User' as const },
    { id: 4, name: 'Maria Garcia', email: 'maria.g@web.com', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(75), role: 'Standard User' as const },
    { id: 5, name: 'Kenji Tanaka', email: 'ktanaka@jp-corp.com', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(74), role: 'Admin' as const },
    { id: 6, name: 'Chloe Kim', email: 'chloe.k@startup.co', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(60), role: 'Standard User' as const },
    { id: 7, name: 'Leo Martinez', email: 'leo.m@enterprise.com', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(55), role: 'Standard User' as const },
    { id: 8, name: 'Aisha Khan', email: 'a.khan@global.net', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(40), role: 'Standard User' as const },
    { id: 9, name: 'Ben Carter', email: 'ben.c@tech.io', plan: 'Free Trial', status: 'Active', joined: generatePastDate(32), role: 'Standard User' as const },
    { id: 10, name: 'Sofia Rossi', email: 's.rossi@fashion.it', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(21), role: 'Standard User' as const },
    { id: 11, name: 'David Lee', email: 'd.lee@finance.com', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(10), role: 'Standard User' as const },
    { id: 12, name: 'Eva Schmidt', email: 'eva.s@engineering.de', plan: 'Architect Pro', status: 'Active', joined: generatePastDate(3), role: 'Standard User' as const },
];

const initialTransactions = [
    { id: 'txn_1', email: 'alex.chen@consulting.io', amount: '$149.00', date: generatePastDate(90), status: 'Succeeded' },
    { id: 'txn_2', email: 'sam.b@example.com', amount: '$149.00', date: generatePastDate(88), status: 'Succeeded' },
    { id: 'txn_3', email: 'maria.g@web.com', amount: '$149.00', date: generatePastDate(75), status: 'Succeeded' },
    { id: 'txn_4', email: 'kenji.tanaka@jp-corp.com', amount: '$149.00', date: generatePastDate(74), status: 'Succeeded' },
    { id: 'txn_5', email: 'chloe.k@startup.co', amount: '$149.00', date: generatePastDate(60), status: 'Succeeded' },
    { id: 'txn_6', email: 'leo.m@enterprise.com', amount: '$149.00', date: generatePastDate(55), status: 'Succeeded' },
    { id: 'txn_7', email: 'a.khan@global.net', amount: '$149.00', date: generatePastDate(40), status: 'Succeeded' },
    { id: 'txn_8', email: 's.rossi@fashion.it', amount: '$149.00', date: generatePastDate(21), status: 'Succeeded' },
    { id: 'txn_9', email: 'd.lee@finance.com', amount: '$149.00', date: generatePastDate(10), status: 'Succeeded' },
    { id: 'txn_10', email: 'eva.s@engineering.de', amount: '$149.00', date: generatePastDate(3), status: 'Succeeded' },
];

const initialAuditLogs = [
    { id: 1, timestamp: '2023-10-15 14:32:10', admin: 'admin@crmsuccess.ai', action: 'USER_STATUS_CHANGE', details: 'Suspended user j.doe@workplace.com (ID: 3)' },
    { id: 2, timestamp: '2023-10-15 11:05:45', admin: 'admin@crmsuccess.ai', action: 'SITE_SETTINGS_UPDATE', details: 'Enabled Maintenance Mode' },
    { id: 3, timestamp: '2023-10-14 09:15:22', admin: 'system', action: 'BILLING_TRANSACTION', details: 'Payment of $149.00 succeeded for ktanaka@jp-corp.com' },
    { id: 4, timestamp: '2023-10-13 18:45:01', admin: 'admin@crmsuccess.ai', action: 'USER_LOGIN', details: 'Admin user logged in successfully' },
    { id: 5, timestamp: '2023-10-13 18:40:15', admin: 'admin@crmsuccess.ai', action: 'SITE_SETTINGS_UPDATE', details: 'Disabled New Feature X' },
];

const industryConversionData = [
    { industry: 'Financial Services', leads: 310, conversionRate: 12.5, status: 'High' },
    { industry: 'Government', leads: 450, conversionRate: 8.2, status: 'Medium' },
    { industry: 'Healthcare', leads: 220, conversionRate: 7.5, status: 'Medium' },
    { industry: 'Manufacturing', leads: 150, conversionRate: 5.1, status: 'Low' },
    { industry: 'Retail & C.G.', leads: 85, conversionRate: 4.3, status: 'Low' },
];

// --- TYPES & INTERFACES ---
type User = typeof initialUsers[0];
type UserRole = 'Admin' | 'Standard User';

interface SettingsState {
    appName: string;
    logoUrl: string;
    maintenanceMode: boolean;
    enableLeadGen: boolean;
    enablePlanSharing: boolean;
    enableMarketplace: boolean;
    geminiModel: string;
    generationTimeout: number;
    allowSignups: boolean;
    defaultTokenLimit: number;
    enableStripePayments: boolean;
    stripePublicKey: string;
    stripeSecretKey: string;
}

interface ConfirmationState {
    isOpen: boolean;
    user: User | null;
    action: 'suspend' | 'reactivate' | null;
}


const defaultSettings: SettingsState = {
    appName: 'AI Salesforce Architect',
    logoUrl: 'https://carhostinggurus.com/wp-content/uploads/2025/09/6756-1.png',
    maintenanceMode: false,
    enableLeadGen: true,
    enablePlanSharing: true,
    enableMarketplace: false,
    geminiModel: 'gemini-2.5-flash',
    generationTimeout: 120,
    allowSignups: true,
    defaultTokenLimit: 500000,
    enableStripePayments: true,
    stripePublicKey: 'pk_live_51H...SAMPLE',
    stripeSecretKey: 'sk_live_51H...SAMPLE',
};

// --- CHILD COMPONENTS ---

const StatCard: React.FC<{ title: string; value: string; change?: string; isPositive?: boolean }> = ({ title, value, change, isPositive }) => (
    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
        {change && (
            <div className={`mt-2 flex items-center text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? <ArrowUpRightIcon className="h-4 w-4" /> : <ArrowDownRightIcon className="h-4 w-4" />}
                <span>{change}</span>
            </div>
        )}
    </div>
);

const SettingsCard: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500 mt-1">{description}</p>
        <div className="mt-6 space-y-4">{children}</div>
    </div>
);

const ToggleSwitch: React.FC<{ id: string; label: string; checked: boolean; onChange: (checked: boolean) => void }> = ({ id, label, checked, onChange }) => (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-md border border-slate-200">
        <label htmlFor={id} className="font-medium text-slate-700 text-sm">{label}</label>
        <div className="relative inline-flex items-center cursor-pointer">
            <input 
                id={id} 
                type="checkbox" 
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-salesforce-blue rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-salesforce-blue"></div>
        </div>
    </div>
);

const TextInput: React.FC<{ id: string; label: string; value: string | number; type?: string; onChange: (value: string) => void }> = ({ id, label, value, type = 'text', onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <input 
            id={id} 
            type={type} 
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-salesforce-blue"
        />
    </div>
);

// --- MAIN COMPONENT ---

interface AdminDashboardPageProps {
  onExit: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onExit }) => {
    const [activeTab, setActiveTab] = useState('overview');
    
    // Simulate current user's role for RBAC
    const [currentUserRole, setCurrentUserRole] = useState<UserRole>('Admin');
    const currentUserId = 1; // Alex Chen is the simulated logged-in admin
    
    // State for managing data
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [auditLogs, setAuditLogs] = useState(initialAuditLogs);
    
    // Derived stats from mock data
    const totalRevenue = useMemo(() => initialTransactions.reduce((sum, t) => sum + parseFloat(t.amount.replace('$', '')), 0), []);
    const totalUsers = useMemo(() => users.length, [users]);
    const activeSubscriptions = useMemo(() => users.filter(u => u.status === 'Active' && u.plan === 'Architect Pro').length, [users]);
    
    // State for live "plans generated" simulation
    const [plansGenerated, setPlansGenerated] = useState(8921);
    useEffect(() => {
        const interval = setInterval(() => {
            setPlansGenerated(prev => prev + Math.floor(Math.random() * 20));
        }, 2500);
        return () => clearInterval(interval);
    }, []);


    // State for confirmation modal
    const [confirmation, setConfirmation] = useState<ConfirmationState>({
        isOpen: false,
        user: null,
        action: null,
    });
    const [isDiscardConfirmationOpen, setIsDiscardConfirmationOpen] = useState(false);
    
    // State for settings page
    const [settings, setSettings] = useState<SettingsState>(defaultSettings);
    const [dirtySettings, setDirtySettings] = useState<SettingsState>(defaultSettings);
    const [showSaveToast, setShowSaveToast] = useState(false);
    const [stripeConnected, setStripeConnected] = useState(true);

    const isDirty = JSON.stringify(settings) !== JSON.stringify(dirtySettings);

    // Load settings from localStorage on mount
    useEffect(() => {
        try {
            const savedSettings = localStorage.getItem('adminSettings');
            if (savedSettings) {
                const parsedSettings: SettingsState = { ...defaultSettings, ...JSON.parse(savedSettings) };
                setSettings(parsedSettings);
                setDirtySettings(parsedSettings);
            }
        } catch (error) {
            console.error("Failed to load admin settings from localStorage:", error);
        }
    }, []);

    const handleSettingChange = (key: keyof SettingsState, value: any) => {
        setDirtySettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSaveChanges = () => {
        setSettings(dirtySettings);
        localStorage.setItem('adminSettings', JSON.stringify(dirtySettings));
        setShowSaveToast(true);
        setTimeout(() => setShowSaveToast(false), 3000);
    };

    const handleDiscardChanges = () => {
        setIsDiscardConfirmationOpen(true);
    };

    const handleConfirmDiscard = () => {
        setDirtySettings(settings);
    };
    
    // --- User and Audit Logic ---
    const openConfirmationModal = (user: User, action: 'suspend' | 'reactivate') => {
        setConfirmation({ isOpen: true, user, action });
    };

    const handleConfirmStatusChange = () => {
        if (!confirmation.user || !confirmation.action) return;

        const { user, action } = confirmation;
        const newStatus = action === 'suspend' ? 'Suspended' : 'Active';

        // Update user status
        setUsers(currentUsers =>
            currentUsers.map(u => (u.id === user.id ? { ...u, status: newStatus } : u))
        );

        // Add to audit log
        const newLogEntry = {
            id: auditLogs.length + 1,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            admin: 'admin@crmsuccess.ai',
            action: 'USER_STATUS_CHANGE',
            details: `${action === 'suspend' ? 'Suspended' : 'Reactivated'} user ${user.email} (ID: ${user.id})`,
        };
        setAuditLogs(currentLogs => [newLogEntry, ...currentLogs]);
        
        // The modal's onConfirm callback will close the modal
    };
    
    const handleRoleChange = (userId: number, newRole: UserRole) => {
        let changedByUser: User | undefined;
        
        setUsers(currentUsers =>
            currentUsers.map(u => {
                if (u.id === userId) {
                    changedByUser = u;
                    return { ...u, role: newRole };
                }
                return u;
            })
        );
    
        if (changedByUser) {
            const newLogEntry = {
                id: auditLogs.length + 1,
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                admin: 'admin@crmsuccess.ai',
                action: 'USER_ROLE_CHANGE',
                details: `Changed role for ${changedByUser.email} (ID: ${userId}) from "${changedByUser.role}" to "${newRole}"`,
            };
            setAuditLogs(currentLogs => [newLogEntry, ...currentLogs]);
        }
    };

    // Refs for charts
    const revenueChartRef = useRef<HTMLCanvasElement>(null);
    const signupsChartRef = useRef<HTMLCanvasElement>(null);
    const leadFunnelChartRef = useRef<HTMLCanvasElement>(null);
    const leadSourceChartRef = useRef<HTMLCanvasElement>(null);
    const chartInstances = useRef<{ revenue?: any; signups?: any; leadFunnel?: any; leadSource?: any }>({});

    // Effect for initializing and destroying charts
    useEffect(() => {
        // More robust cleanup function to prevent errors
        const cleanup = () => {
            const charts = chartInstances.current;
            if (charts.revenue) {
                charts.revenue.destroy();
                charts.revenue = undefined;
            }
            if (charts.signups) {
                charts.signups.destroy();
                charts.signups = undefined;
            }
            if (charts.leadFunnel) {
                charts.leadFunnel.destroy();
                charts.leadFunnel = undefined;
            }
            if (charts.leadSource) {
                charts.leadSource.destroy();
                charts.leadSource = undefined;
            }
            chartInstances.current = {}; // Ensure it's fully cleared
        };
        cleanup(); // Destroy previous charts before creating new ones

        if (activeTab === 'overview' && revenueChartRef.current && signupsChartRef.current) {
            const revenueCtx = revenueChartRef.current.getContext('2d');
            const signupsCtx = signupsChartRef.current.getContext('2d');

            // Process data for charts
            const sortedTransactions = [...initialTransactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            const monthlyRevenue: { [key: string]: number } = {};
            sortedTransactions.forEach(t => {
                const month = t.date.substring(0, 7); // YYYY-MM
                const amount = parseFloat(t.amount.replace('$', ''));
                if (!monthlyRevenue[month]) monthlyRevenue[month] = 0;
                monthlyRevenue[month] += amount;
            });
            const revenueLabels = Object.keys(monthlyRevenue).sort();
            let cumulativeRevenue = 0;
            const revenueData = revenueLabels.map(month => {
                cumulativeRevenue += monthlyRevenue[month];
                return cumulativeRevenue;
            });
            const formattedRevenueLabels = revenueLabels.map(m => new Date(m + '-02').toLocaleString('default', { month: 'short', year: 'numeric' }));

            const monthlySignups: { [key: string]: number } = {};
            initialUsers.forEach(u => {
                const month = u.joined.substring(0, 7);
                if (!monthlySignups[month]) monthlySignups[month] = 0;
                monthlySignups[month]++;
            });
            const signupLabels = Object.keys(monthlySignups).sort();
            const signupData = signupLabels.map(month => monthlySignups[month]);
            const formattedSignupLabels = signupLabels.map(m => new Date(m + '-02').toLocaleString('default', { month: 'short', year: 'numeric' }));


            if (revenueCtx) {
                chartInstances.current.revenue = new Chart(revenueCtx, {
                    type: 'line', data: { labels: formattedRevenueLabels, datasets: [{ label: 'Cumulative Revenue', data: revenueData, borderColor: '#0070D2', backgroundColor: 'rgba(0, 112, 210, 0.1)', fill: true, tension: 0.4 }] }, options: { responsive: true, maintainAspectRatio: false }
                });
            }
            if (signupsCtx) {
                chartInstances.current.signups = new Chart(signupsCtx, {
                    type: 'bar', data: { labels: formattedSignupLabels, datasets: [{ label: 'New Users', data: signupData, backgroundColor: '#00A1E0' }] }, options: { responsive: true, maintainAspectRatio: false }
                });
            }
        }
        
        if (activeTab === 'lead-funnel' && leadFunnelChartRef.current && leadSourceChartRef.current) {
            const funnelCtx = leadFunnelChartRef.current.getContext('2d');
            const sourceCtx = leadSourceChartRef.current.getContext('2d');

            if(funnelCtx) {
                chartInstances.current.leadFunnel = new Chart(funnelCtx, {
                    type: 'bar',
                    data: {
                        labels: ['Leads Captured', 'Qualified', 'Demo Booked', 'New Clients'],
                        datasets: [{
                            label: 'Lead Funnel',
                            data: [1240, 820, 310, 77],
                            backgroundColor: ['#00A1E0', '#0070D2', '#005fb2', '#003e72'],
                        }]
                    },
                    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
                });
            }
            if(sourceCtx) {
                chartInstances.current.leadSource = new Chart(sourceCtx, {
                    type: 'pie',
                    data: {
                        labels: ['Website', 'Partner Referrals', 'Demo Tool', 'Direct'],
                        datasets: [{
                            data: [45, 35, 15, 5],
                            backgroundColor: ['#0070D2', '#00A1E0', '#54a0d8', '#89c3eb'],
                        }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
                });
            }
        }

        return cleanup;
    }, [activeTab]);

    const TabButton: React.FC<{ id: string, label: string, icon: React.ReactNode }> = ({ id, label, icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${ activeTab === id ? 'bg-salesforce-blue text-white' : 'text-slate-600 hover:bg-slate-200' }`}
        >
            {icon} {label}
        </button>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                           <StatCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} change="+12.5%" isPositive={true} />
                           <StatCard title="Total Users" value={totalUsers.toLocaleString()} change="+52" isPositive={true} />
                           <StatCard title="Active Subscriptions" value={activeSubscriptions.toLocaleString()} change="-2" isPositive={false} />
                           <StatCard title="Plans Generated" value={plansGenerated.toLocaleString()} change="+1,103" isPositive={true} />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm"><h4 className="font-semibold text-slate-800">Revenue Over Time</h4><div className="h-64 mt-2"><canvas ref={revenueChartRef}></canvas></div></div>
                            <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm"><h4 className="font-semibold text-slate-800">New Sign-ups</h4><div className="h-64 mt-2"><canvas ref={signupsChartRef}></canvas></div></div>
                        </div>
                    </div>
                );
            case 'users':
                return (
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm animate-fade-in">
                        <h3 className="text-xl font-bold text-slate-800 mb-4">User Management</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Name</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Role</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Plan</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Status</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Actions</th></tr></thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {users.map(user => {
                                        const canChangeRole = !(
                                            user.id === currentUserId || // Can't change your own role
                                            (currentUserRole === 'Standard User' && user.role === 'Admin') // Standard user can't demote an admin
                                        );
                                        return (<tr key={user.id}><td className="px-4 py-3 whitespace-nowrap"><p className="text-sm font-medium text-slate-900">{user.name}</p><p className="text-xs text-slate-500">{user.email}</p></td><td className="px-4 py-3 text-sm text-slate-600"><select value={user.role} onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)} disabled={!canChangeRole} className="text-sm rounded-md border-slate-300 shadow-sm focus:border-salesforce-blue focus:ring-salesforce-blue disabled:bg-slate-100 disabled:cursor-not-allowed"><option value="Admin">Admin</option><option value="Standard User">Standard User</option></select></td><td className="px-4 py-3 text-sm text-slate-600">{user.plan}</td><td className="px-4 py-3"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{user.status}</span></td><td className="px-4 py-3 text-sm font-medium space-x-2"><button className="text-slate-500 hover:text-salesforce-blue p-1" title="Edit User"><PencilIcon className="h-4 w-4" /></button>{user.status === 'Active' ? (<button onClick={() => openConfirmationModal(user, 'suspend')} className="text-slate-500 hover:text-yellow-600 p-1" title="Suspend User"><NoSymbolIcon className="h-4 w-4" /></button>) : (<button onClick={() => openConfirmationModal(user, 'reactivate')} className="text-slate-500 hover:text-green-600 p-1" title="Reactivate User"><CheckCircleIcon className="h-4 w-4" /></button>)}<button className="text-slate-500 hover:text-red-600 p-1" title="Delete User"><TrashIcon className="h-4 w-4" /></button></td></tr>)
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            case 'lead-funnel':
                const statusColorMap: { [key: string]: string } = { 'High': 'bg-green-100 text-green-800', 'Medium': 'bg-yellow-100 text-yellow-800', 'Low': 'bg-red-100 text-red-800' };
                return (
                    <div className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                           <StatCard title="New Leads (30d)" value="1,240" change="+15%" isPositive={true} />
                           <StatCard title="Conversion Rate" value="6.2%" change="-0.5%" isPositive={false} />
                           <StatCard title="Cost Per Lead" value="$45.10" change="+2.1%" isPositive={false} />
                           <StatCard title="Partner Sourced Leads" value="35%" />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                           <div className="lg:col-span-3 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                                <h4 className="font-semibold text-slate-800">Lead Funnel</h4>
                                <div className="h-80 mt-2"><canvas ref={leadFunnelChartRef}></canvas></div>
                           </div>
                           <div className="lg:col-span-2 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                                <h4 className="font-semibold text-slate-800">Lead Sources</h4>
                                <div className="h-80 mt-2"><canvas ref={leadSourceChartRef}></canvas></div>
                           </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-800 mb-4">Industry Conversion Heatmap</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-slate-200">
                                    <thead className="bg-slate-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Industry</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Leads (30d)</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Conversion Rate</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Status</th></tr></thead>
                                    <tbody className="bg-white divide-y divide-slate-200">
                                        {industryConversionData.map(item => (
                                            <tr key={item.industry}>
                                                <td className="px-4 py-3 text-sm font-medium text-slate-900">{item.industry}</td>
                                                <td className="px-4 py-3 text-sm text-slate-600">{item.leads}</td>
                                                <td className="px-4 py-3 text-sm text-slate-600">{item.conversionRate}%</td>
                                                <td className="px-4 py-3"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColorMap[item.status]}`}>{item.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case 'billing':
                return (
                     <div className="space-y-6 animate-fade-in">
                        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-3"><StripeIcon className="h-8 w-8" />Stripe Integration</h3>
                            <div className="flex items-center gap-4">
                                <p className={`font-semibold ${stripeConnected ? 'text-green-600' : 'text-red-600'}`}>
                                    Status: {stripeConnected ? 'Connected' : 'Disconnected'}
                                </p>
                                {stripeConnected ? (
                                    <>
                                        <a href="https://dashboard.stripe.com" target="_blank" rel="noopener noreferrer" className="bg-slate-800 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-slate-700">Go to Stripe Dashboard</a>
                                        <button onClick={() => setStripeConnected(false)} className="bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-md text-sm hover:bg-red-200">Disconnect</button>
                                    </>
                                ) : (
                                    <button onClick={() => setStripeConnected(true)} className="bg-salesforce-blue text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-blue-700">Connect with Stripe</button>
                                )}
                            </div>
                             {stripeConnected && (
                                <div className="mt-4 pt-4 border-t border-slate-200">
                                    <p className="text-sm font-medium text-slate-700">Public Key:</p>
                                    <p className="text-sm font-mono bg-slate-100 p-2 rounded mt-1">{settings.stripePublicKey}</p>
                                </div>
                             )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6"><div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center"><p className="text-sm text-slate-500">MRR</p><p className="text-3xl font-bold text-slate-800 mt-1">$11,500</p></div><div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center"><p className="text-sm text-slate-500">ARR</p><p className="text-3xl font-bold text-slate-800 mt-1">$138,000</p></div><div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm text-center"><p className="text-sm text-slate-500">Churn Rate</p><p className="text-3xl font-bold text-slate-800 mt-1">2.5%</p></div></div>
                         <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm"><h3 className="text-xl font-bold text-slate-800 mb-4">Recent Transactions</h3><table className="min-w-full divide-y divide-slate-200"><thead className="bg-slate-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">User Email</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Amount</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Date</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Status</th></tr></thead><tbody className="bg-white divide-y divide-slate-200">{initialTransactions.map(t => (<tr key={t.id}><td className="px-4 py-3 text-sm text-slate-600">{t.email}</td><td className="px-4 py-3 text-sm text-slate-600">{t.amount}</td><td className="px-4 py-3 text-sm text-slate-600">{t.date}</td><td className="px-4 py-3"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{t.status}</span></td></tr>))}</tbody></table></div>
                    </div>
                );
            case 'audit':
                return (
                    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm animate-fade-in"><h3 className="text-xl font-bold text-slate-800 mb-4">System Audit Log</h3><div className="overflow-x-auto"><table className="min-w-full divide-y divide-slate-200"><thead className="bg-slate-50"><tr><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Timestamp</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Admin/System</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Action</th><th className="px-4 py-2 text-left text-xs font-medium text-slate-500 uppercase">Details</th></tr></thead><tbody className="bg-white divide-y divide-slate-200">{auditLogs.map(log => (<tr key={log.id}><td className="px-4 py-3 text-sm text-slate-600 font-mono whitespace-nowrap">{log.timestamp}</td><td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{log.admin}</td><td className="px-4 py-3 text-sm font-medium"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${log.action.includes('CHANGE') ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{log.action}</span></td><td className="px-4 py-3 text-sm text-slate-600">{log.details}</td></tr>))}</tbody></table></div></div>
                );
            case 'settings':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <SettingsCard title="General Settings" description="Manage basic application settings and branding.">
                            <TextInput id="app-name" label="Application Name" value={dirtySettings.appName} onChange={(v) => handleSettingChange('appName', v)} />
                            <TextInput id="logo-url" label="Logo URL" value={dirtySettings.logoUrl} onChange={(v) => handleSettingChange('logoUrl', v)} />
                            <ToggleSwitch id="maintenance-mode" label="Enable Maintenance Mode" checked={dirtySettings.maintenanceMode} onChange={(v) => handleSettingChange('maintenanceMode', v)} />
                        </SettingsCard>
                        
                        <SettingsCard title="Payment Gateway (Stripe)" description="Manage your Stripe integration and API keys.">
                            <ToggleSwitch id="enable-stripe" label="Enable Stripe Payments" checked={dirtySettings.enableStripePayments} onChange={(v) => handleSettingChange('enableStripePayments', v)} />
                            <TextInput id="stripe-public-key" label="Stripe Public Key" value={dirtySettings.stripePublicKey} onChange={(v) => handleSettingChange('stripePublicKey', v)} />
                            <TextInput id="stripe-secret-key" label="Stripe Secret Key" type="password" value={dirtySettings.stripeSecretKey} onChange={(v) => handleSettingChange('stripeSecretKey', v)} />
                        </SettingsCard>

                        <SettingsCard title="Feature Flags" description="Enable or disable specific features across the application.">
                            <ToggleSwitch id="enable-lead-gen" label="Enable AI Lead Generator" checked={dirtySettings.enableLeadGen} onChange={(v) => handleSettingChange('enableLeadGen', v)} />
                            <ToggleSwitch id="enable-plan-sharing" label="Enable Plan Sharing" checked={dirtySettings.enablePlanSharing} onChange={(v) => handleSettingChange('enablePlanSharing', v)} />
                            <ToggleSwitch id="enable-marketplace" label="Enable Blueprint Marketplace" checked={dirtySettings.enableMarketplace} onChange={(v) => handleSettingChange('enableMarketplace', v)} />
                        </SettingsCard>

                        <SettingsCard title="AI & API Configuration" description="Control how the application interacts with the generative AI model.">
                            <TextInput id="gemini-model" label="Gemini Model Name" value={dirtySettings.geminiModel} onChange={(v) => handleSettingChange('geminiModel', v)} />
                            <TextInput id="generation-timeout" label="Generation Timeout (seconds)" type="number" value={dirtySettings.generationTimeout} onChange={(v) => handleSettingChange('generationTimeout', parseInt(v) || 0)} />
                        </SettingsCard>

                        <SettingsCard title="User Management" description="Settings related to user registration and plan limits.">
                            <ToggleSwitch id="allow-signups" label="Allow New User Signups" checked={dirtySettings.allowSignups} onChange={(v) => handleSettingChange('allowSignups', v)} />
                            <TextInput id="default-token-limit" label="Default Monthly Token Limit (Pro Plan)" type="number" value={dirtySettings.defaultTokenLimit} onChange={(v) => handleSettingChange('defaultTokenLimit', parseInt(v) || 0)} />
                        </SettingsCard>

                         <div className="p-6 rounded-lg border-2 border-dashed border-red-400 bg-red-50">
                            <h3 className="text-xl font-bold text-red-800">Danger Zone</h3>
                            <p className="text-sm text-red-600 mt-1">These actions are irreversible. Please proceed with caution.</p>
                            <div className="mt-6 flex flex-col sm:flex-row gap-4">
                                <button className="flex-1 text-center bg-red-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-red-700">Clear Application Cache</button>
                                <button className="flex-1 text-center bg-red-600 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-red-700">Reset All Settings</button>
                            </div>
                        </div>
                    </div>
                );
            default: return null;
        }
    }

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
            <ConfirmationModal
                isOpen={confirmation.isOpen}
                onClose={() => setConfirmation({ isOpen: false, user: null, action: null })}
                onConfirm={handleConfirmStatusChange}
                title={`${confirmation.action === 'suspend' ? 'Suspend' : 'Reactivate'} User`}
                message={`Are you sure you want to ${confirmation.action} the user "${confirmation.user?.name}"?`}
                confirmText={confirmation.action === 'suspend' ? 'Suspend' : 'Reactivate'}
                variant={confirmation.action === 'suspend' ? 'danger' : 'default'}
            />
            <ConfirmationModal
                isOpen={isDiscardConfirmationOpen}
                onClose={() => setIsDiscardConfirmationOpen(false)}
                onConfirm={handleConfirmDiscard}
                title="Discard Unsaved Changes"
                message="Are you sure you want to discard all your unsaved changes? This action cannot be undone."
                confirmText="Discard Changes"
                variant="danger"
            />
            {/* Save/Discard Floating Bar */}
            {activeTab === 'settings' && isDirty && (
                 <div className="fixed bottom-6 right-6 z-20 bg-slate-800 text-white p-3 rounded-lg shadow-2xl flex items-center gap-4 animate-fade-in">
                    <p className="text-sm font-medium">You have unsaved changes.</p>
                    <button onClick={handleDiscardChanges} className="text-sm font-semibold hover:bg-slate-700 px-3 py-1.5 rounded-md">Discard</button>
                    <button onClick={handleSaveChanges} className="text-sm font-semibold bg-salesforce-blue hover:bg-blue-600 px-3 py-1.5 rounded-md">Save Changes</button>
                </div>
            )}
            {/* Save Confirmation Toast */}
             {showSaveToast && (
                <div className="fixed top-20 right-6 z-20 bg-green-100 text-green-800 p-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in border border-green-200">
                    <CheckCircleIcon className="h-5 w-5"/>
                    <p className="text-sm font-medium">Settings saved successfully!</p>
                </div>
             )}


            <header className="bg-white p-4 border-b border-slate-200 flex justify-between items-center shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <img src="https://carhostinggurus.com/wp-content/uploads/2025/09/6756-1.png" alt="Application Logo" className="h-10 w-auto" />
                    <h1 className="text-xl font-bold text-slate-800">Admin Dashboard</h1>
                </div>
                 <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <label htmlFor="role-switcher" className="text-sm font-medium text-slate-600">Viewing as:</label>
                        <select id="role-switcher" value={currentUserRole} onChange={(e) => setCurrentUserRole(e.target.value as UserRole)} className="bg-white border-slate-300 rounded-md text-sm font-medium text-slate-700 focus:ring-salesforce-blue focus:border-salesforce-blue shadow-sm">
                            <option value="Admin">Admin</option>
                            <option value="Standard User">Standard User</option>
                        </select>
                    </div>
                     {activeTab === 'overview' && (
                        <div className="flex items-center gap-2 text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span>Live</span>
                        </div>
                    )}
                </div>
            </header>
            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col flex-shrink-0">
                    <div className="flex-grow">
                        <h2 className="text-base font-semibold text-slate-800 px-2 mb-4">Navigation</h2>
                        <nav className="space-y-1">
                            <TabButton id="overview" label="Overview" icon={<ChartPieIcon className="h-5 w-5"/>} />
                            <TabButton id="lead-funnel" label="Lead Funnel" icon={<TrendingUpIcon className="h-5 w-5"/>} />
                            <TabButton id="users" label="Users" icon={<UsersIcon className="h-5 w-5"/>} />
                            {currentUserRole === 'Admin' && (
                                <>
                                    <TabButton id="billing" label="Billing" icon={<CreditCardIcon className="h-5 w-5"/>} />
                                    <TabButton id="audit" label="Audit Log" icon={<ClipboardDocumentListIcon className="h-5 w-5"/>} />
                                    <TabButton id="settings" label="Settings" icon={<Cog6ToothIcon className="h-5 w-5"/>} />
                                </>
                            )}
                        </nav>
                    </div>
                    <div className="mt-auto">
                        <button
                            onClick={onExit}
                            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-slate-600 hover:bg-slate-200"
                        >
                            <ArrowPathIcon className="h-5 w-5 transform -scale-x-100" />
                            <span>Back to App</span>
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6 overflow-y-auto">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};
