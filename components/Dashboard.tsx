import React, { useState, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { AlertTriangle, TrendingUp, Activity, Box, Sparkles } from 'lucide-react';
import { Transaction, Alert } from '../types';
import { generateAuditInsight } from '../services/geminiService';

interface DashboardProps {
  transactions: Transaction[];
  alerts: Alert[];
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, alerts }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  // Prepare data for Scatter Plot (Isolation Forest Visualization)
  // X: Transaction Index, Y: Real Value % of Budget
  const scatterData = transactions.map((t, index) => ({
    id: t.id,
    x: index + 1,
    y: (t.realValueUSD / t.budgetPaguUSD) * 100,
    z: t.anomalyScore,
    details: t
  }));

  const highRiskCount = alerts.filter(a => a.severity === 'HIGH' && !a.isResolved).length;
  const totalAlerts = alerts.filter(a => !a.isResolved).length;

  const handleGenerateInsight = async () => {
    setLoadingInsight(true);
    const result = await generateAuditInsight(transactions, alerts);
    setInsight(result);
    setLoadingInsight(false);
  };

  return (
    <div className="space-y-6">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Executive Audit Overview</h2>
        <p className="text-slate-500">Real-time monitoring of Account 521811 (Consumption Inventory)</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Active Alerts</p>
            <h3 className="text-3xl font-bold text-slate-800">{totalAlerts}</h3>
          </div>
          <div className="p-3 bg-red-50 rounded-full text-red-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">High Risk Items</p>
            <h3 className="text-3xl font-bold text-slate-800">{highRiskCount}</h3>
          </div>
          <div className="p-3 bg-orange-50 rounded-full text-orange-600">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Analyzed</p>
            <h3 className="text-3xl font-bold text-slate-800">${transactions.reduce((acc, t) => acc + t.realValueUSD, 0).toLocaleString()}</h3>
          </div>
          <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Asset Health</p>
            <h3 className="text-3xl font-bold text-slate-800">92%</h3>
          </div>
          <div className="p-3 bg-blue-50 rounded-full text-blue-600">
            <Box className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* AI Insight Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="p-2 bg-indigo-600 rounded-lg text-white h-fit">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-indigo-900">AI Audit Assistant</h3>
              <p className="text-sm text-indigo-700 mt-1">
                {insight ? insight : "Generate a smart summary of current risks and recommended actions using Gemini."}
              </p>
            </div>
          </div>
          <button 
            onClick={handleGenerateInsight}
            disabled={loadingInsight}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 whitespace-nowrap"
          >
            {loadingInsight ? 'Analyzing...' : 'Generate Insight'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Isolation Forest Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Anomaly Detection (Isolation Forest)</h3>
              <p className="text-sm text-slate-500">Realized Spend vs Budget Ratio (Outliers in Red)</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 rounded-full bg-slate-300"></span> Normal
              <span className="w-3 h-3 rounded-full bg-red-500 ml-2"></span> Anomaly
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis type="number" dataKey="x" name="Transaction Sequence" hide />
                <YAxis type="number" dataKey="y" name="% Budget" unit="%" />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-800 text-white text-xs p-3 rounded-lg shadow-xl">
                          <p className="font-bold mb-1">{data.details.id}</p>
                          <p>Value: ${data.details.realValueUSD.toLocaleString()}</p>
                          <p>User: {data.details.approvingUser}</p>
                          <p>Anomaly Score: {data.details.anomalyScore}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine y={100} stroke="#ef4444" strokeDasharray="3 3" label="Budget Cap" />
                <Scatter name="Transactions" data={scatterData} fill="#8884d8">
                  {scatterData.map((entry, index) => (
                    <cell key={`cell-${index}`} fill={entry.z < -0.5 ? '#ef4444' : '#cbd5e1'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Alerts Feed */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Latest Alerts</h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-3">
            {alerts.slice(0, 5).map(alert => (
              <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                alert.severity === 'HIGH' ? 'border-red-500 bg-red-50' : 
                alert.severity === 'MEDIUM' ? 'border-orange-500 bg-orange-50' : 'border-blue-500 bg-blue-50'
              }`}>
                <div className="flex justify-between items-start">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                     alert.severity === 'HIGH' ? 'bg-red-100 text-red-700' : 
                     alert.severity === 'MEDIUM' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {alert.type.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-400">{new Date(alert.timestamp).toLocaleDateString()}</span>
                </div>
                <p className="text-sm mt-2 text-slate-700 font-medium line-clamp-2">{alert.message}</p>
              </div>
            ))}
            {alerts.length === 0 && <p className="text-sm text-slate-400">No active alerts.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};