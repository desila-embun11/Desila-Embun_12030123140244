import React from 'react';
import { LayoutDashboard, FileSpreadsheet, Box, AlertTriangle, ShieldCheck } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onChangeView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Audit Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transaction Audit', icon: FileSpreadsheet },
    { id: 'assets', label: 'Asset Verification', icon: Box },
    { id: 'alerts', label: 'Alert Management', icon: AlertTriangle },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 overflow-y-auto z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-700">
        <ShieldCheck className="w-8 h-8 text-emerald-400" />
        <div>
          <h1 className="font-bold text-lg tracking-wide">AuditGuard</h1>
          <p className="text-xs text-slate-400">Continuous Auditing</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-3 text-xs text-slate-400">
          <p className="font-semibold text-slate-200 mb-1">System Status</p>
          <div className="flex justify-between mb-1">
            <span>ERP Sync:</span>
            <span className="text-emerald-400">Live</span>
          </div>
          <div className="flex justify-between">
            <span>AI Model:</span>
            <span className="text-emerald-400">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};