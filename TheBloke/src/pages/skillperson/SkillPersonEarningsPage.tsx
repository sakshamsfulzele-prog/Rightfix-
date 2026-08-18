import React from 'react';
import { useAppState } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';
import { DollarSign, TrendingUp, Download, PieChart, ShieldCheck, ArrowRight } from 'lucide-react';

export const SkillPersonEarningsPage: React.FC = () => {
  const { state } = useAppState();
  const tech = state.skillPersons[state.currentUserId] || state.skillPersons['sp-1'];

  const grossEarnings = Math.round(tech.totalEarnings / 0.9);
  const platformFee = grossEarnings - tech.totalEarnings;

  const monthlyHistory = [
    { month: 'August 2026', jobs: 18, gross: 42000, net: 37800, status: 'Active Cycle' },
    { month: 'July 2026', jobs: 24, gross: 55000, net: 49500, status: 'Paid to Bank' },
    { month: 'June 2026', jobs: 22, gross: 48000, net: 43200, status: 'Paid to Bank' },
    { month: 'May 2026', jobs: 19, gross: 39000, net: 35100, status: 'Paid to Bank' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
          Finance & Settlements
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
          Earnings Dashboard
        </h1>
        <p className="text-xs text-slate-500">
          Transparent 90% direct payout model with zero hidden deductions.
        </p>
      </div>

      {/* Main Totals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-950 text-white rounded-3xl p-6 shadow-md space-y-2">
          <span className="text-xs text-emerald-300 font-bold uppercase tracking-wider">
            Net Take-Home Earnings (90%)
          </span>
          <p className="text-3xl font-black text-emerald-300">{formatCurrency(tech.totalEarnings)}</p>
          <span className="text-[11px] text-emerald-200 block">
            Directly credited to verified UPI / Bank
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
            Gross Billed Volume
          </span>
          <p className="text-3xl font-black text-slate-900">{formatCurrency(grossEarnings)}</p>
          <span className="text-[11px] text-slate-500 block">Across {tech.completedJobs} completed repairs</span>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
            Platform Maintenance Fee (10%)
          </span>
          <p className="text-3xl font-black text-slate-900">{formatCurrency(platformFee)}</p>
          <span className="text-[11px] text-slate-500 block">Covers matching & customer warranty</span>
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
            Monthly Payout History
          </h3>
          <button
            onClick={() => alert('Demo financial statement downloaded.')}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Statement</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="p-3">Month</th>
                <th className="p-3">Completed Jobs</th>
                <th className="p-3">Gross Billed</th>
                <th className="p-3">Net 90% Payout</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {monthlyHistory.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/70">
                  <td className="p-3 font-bold text-slate-900">{row.month}</td>
                  <td className="p-3">{row.jobs} repairs</td>
                  <td className="p-3">{formatCurrency(row.gross)}</td>
                  <td className="p-3 font-bold text-emerald-700">{formatCurrency(row.net)}</td>
                  <td className="p-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
