import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TransactionAudit } from './components/TransactionAudit';
import { AssetVerification } from './components/AssetVerification';
import { AlertManager } from './components/AlertManager';
import { MOCK_TRANSACTIONS, MOCK_ASSETS, INITIAL_ALERTS } from './constants';
import { Alert } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);

  const handleResolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === id ? { ...a, isResolved: true } : a
    ));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard transactions={MOCK_TRANSACTIONS} alerts={alerts} />;
      case 'transactions':
        return <TransactionAudit transactions={MOCK_TRANSACTIONS} />;
      case 'assets':
        return <AssetVerification assets={MOCK_ASSETS} />;
      case 'alerts':
        return <AlertManager alerts={alerts} onResolve={handleResolveAlert} />;
      default:
        return <Dashboard transactions={MOCK_TRANSACTIONS} alerts={alerts} />;
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen font-sans text-slate-900">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="ml-64 flex-1 p-8">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-xl font-semibold text-slate-800">
              {currentView === 'dashboard' && 'Dashboard'}
              {currentView === 'transactions' && 'Data Audit'}
              {currentView === 'assets' && 'Assets'}
              {currentView === 'alerts' && 'Alerts'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right">
               <p className="text-sm font-bold text-slate-800">Lead Auditor</p>
               <p className="text-xs text-slate-500">Internal Audit Dept</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
               LA
             </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;