import React from 'react';
import { Transaction } from '../types';
import { AlertTriangle, CheckCircle, Search } from 'lucide-react';

interface TransactionAuditProps {
  transactions: Transaction[];
}

export const TransactionAudit: React.FC<TransactionAuditProps> = ({ transactions }) => {
  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Transaction Audit</h2>
          <p className="text-slate-500">Phase 2.1 & 2.2: Anomaly Detection & Substantive Review</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full md:w-64"
          />
        </div>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium uppercase text-xs border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Date (PO / RR)</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Users (Appr / Recv)</th>
                <th className="px-6 py-4 text-right">Value (USD)</th>
                <th className="px-6 py-4 text-right">Anomaly Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((trx) => {
                const isAnomaly = trx.anomalyScore < -0.5;
                const isSoD = trx.approvingUser === trx.receivingUser;
                const isLate = new Date(trx.dateRR).getTime() - new Date(trx.datePO).getTime() > 30 * 24 * 60 * 60 * 1000;

                return (
                  <tr key={trx.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      {isAnomaly || isSoD || isLate ? (
                        <div className="flex items-center gap-2 text-red-600 bg-red-50 px-2 py-1 rounded-full w-fit">
                          <AlertTriangle className="w-4 h-4" />
                          <span className="text-xs font-bold">Flagged</span>
                        </div>
                      ) : (
                         <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full w-fit">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-xs font-bold">Clean</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800">{trx.id}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div><span className="text-xs text-slate-400">PO:</span> {trx.datePO}</div>
                      <div className={`${isLate ? 'text-red-500 font-bold' : ''}`}><span className="text-xs text-slate-400">RR:</span> {trx.dateRR}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{trx.description}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div><span className="text-xs text-slate-400">Apr:</span> {trx.approvingUser}</div>
                      <div className={`${isSoD ? 'text-red-600 font-bold' : ''}`}><span className="text-xs text-slate-400">Rcv:</span> {trx.receivingUser}</div>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-slate-800">
                      ${trx.realValueUSD.toLocaleString()}
                      <div className="text-xs text-slate-400">Budget: ${trx.budgetPaguUSD.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`${trx.anomalyScore < -0.5 ? 'text-red-600 font-bold' : 'text-slate-600'}`}>
                        {trx.anomalyScore}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};