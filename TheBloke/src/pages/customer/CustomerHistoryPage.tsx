import React from 'react';
import { useAppState } from '../../context/AppContext';
import { getStatusBadgeConfig, formatCurrency, formatDate } from '../../utils/formatters';
import { History, Laptop, ArrowRight, ShieldCheck, Download, Star } from 'lucide-react';

export const CustomerHistoryPage: React.FC = () => {
  const { state, navigate } = useAppState();

  const allJobs = Object.values(state.jobs);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            Service Records
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
            My Request & Repair History
          </h1>
          <p className="text-xs text-slate-500">
            View completed jobs, warranties, and receipts for your devices.
          </p>
        </div>

        <button
          onClick={() => navigate('/customer/request')}
          className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs self-start sm:self-center shadow-sm"
        >
          Book New Repair
        </button>
      </div>

      {allJobs.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <History className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Service History Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When you complete laptop or device repairs, your invoices and 6-month warranties will appear here.
          </p>
          <button
            onClick={() => navigate('/customer/request')}
            className="px-6 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-xs"
          >
            Create First Request
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {allJobs.map((job) => {
            const badge = getStatusBadgeConfig(job.status);
            const tech = job.skillPersonId ? state.skillPersons[job.skillPersonId] : undefined;

            return (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
                      {badge.label}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Job #{job.id}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{job.requestDetails.problemType}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span>Tech: <strong className="text-slate-700">{tech?.name || 'Ravi Kumar'}</strong></span>
                    <span>•</span>
                    <span>Location: {job.requestDetails.locationAddress.street}</span>
                    <span>•</span>
                    <span>Date: {formatDate(job.requestDetails.createdAt)}</span>
                  </div>

                  {job.warrantyPeriod && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded text-[11px] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{job.warrantyPeriod}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Cost</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {job.quotedAmount ? formatCurrency(job.quotedAmount) : 'Pending Quote'}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(`/customer/job/${job.id}`)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
