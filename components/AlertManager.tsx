import React from 'react';
import { Alert } from '../types';
import { AlertTriangle, Check, XCircle, Filter } from 'lucide-react';

interface AlertManagerProps {
  alerts: Alert[];
  onResolve: (id: string) => void;
}

export const AlertManager: React.FC<AlertManagerProps> = ({ alerts, onResolve }) => {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Alert Management</h2>
          <p className="text-slate-500">Phase 5: Audit by Exception Workflow</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
          <Filter className="w-4 h-4" /> Filter Priority
        </button>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-6 flex flex-col md:flex-row gap-4 ${alert.isResolved ? 'opacity-50 bg-slate-50' : 'bg-white'}`}>
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  alert.severity === 'HIGH' ? 'bg-red-100 text-red-600' :
                  alert.severity === 'MEDIUM' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <AlertTriangle className="w-5 h-5" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-slate-800">{alert.type.replace(/_/g, ' ')}</h3>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded w-fit ${
                    alert.severity === 'HIGH' ? 'bg-red-100 text-red-700' :
                    alert.severity === 'MEDIUM' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {alert.severity} PRIORITY
                  </span>
                  <span className="text-xs text-slate-400 ml-auto md:ml-0 md:border-l md:border-slate-300 md:pl-2">
                    {new Date(alert.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-3">{alert.message}</p>
                <div className="text-xs text-slate-400 font-mono bg-slate-100 px-2 py-1 rounded w-fit">
                  Ref ID: {alert.relatedEntityId}
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4 md:mt-0 md:ml-4">
                {!alert.isResolved ? (
                  <>
                    <button className="px-4 py-2 border border-slate-300 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50">
                      Investigate
                    </button>
                    <button 
                      onClick={() => onResolve(alert.id)}
                      className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" /> Resolve
                    </button>
                  </>
                ) : (
                  <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                    <Check className="w-4 h-4" /> Resolved
                  </span>
                )}
              </div>
            </div>
          ))}

          {alerts.length === 0 && (
            <div className="p-10 text-center text-slate-500">
              No alerts found. Good job!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};