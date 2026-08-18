import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { getStatusBadgeConfig, formatCurrency, formatDate } from '../../utils/formatters';
import { Wrench, ArrowRight, CheckCircle2, Clock, Filter } from 'lucide-react';

export const SkillPersonJobsPage: React.FC = () => {
  const { state, navigate } = useAppState();
  const tech = state.skillPersons[state.currentUserId] || state.skillPersons['sp-1'];

  const [tab, setTab] = useState<'all' | 'pending' | 'active' | 'completed'>('all');

  const myJobs = Object.values(state.jobs).filter((j) => j.skillPersonId === tech.id);

  const filteredJobs = myJobs.filter((j) => {
    if (tab === 'pending') return j.status === 'awaiting_response';
    if (tab === 'active')
      return (
        j.status === 'accepted' ||
        j.status === 'in_progress' ||
        j.status === 'quote_received' ||
        j.status === 'quote_approved'
      );
    if (tab === 'completed') return j.status === 'completed' || j.status === 'rated';
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            Technician Queue
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
            Job Queue & History
          </h1>
          <p className="text-xs text-slate-500">
            Manage dispatch requests, ongoing diagnostics, and completed customer settlements.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-semibold">
          {[
            { id: 'all', label: 'All Jobs' },
            { id: 'pending', label: 'New Requests' },
            { id: 'active', label: 'In Progress' },
            { id: 'completed', label: 'Completed' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                tab === t.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-xs text-slate-500 space-y-3">
          <Wrench className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="font-semibold text-slate-700">No jobs found under "{tab}" category.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((job) => {
            const badge = getStatusBadgeConfig(job.status);
            const customer = state.needPersons[job.customerId];

            return (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      {badge.label}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Job #{job.id}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{job.requestDetails.problemType}</h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>Customer: <strong className="text-slate-800">{customer?.name || 'Priya Desai'}</strong></span>
                    <span>•</span>
                    <span>Location: {job.requestDetails.locationAddress.street}</span>
                    <span>•</span>
                    <span>Date: {formatDate(job.requestDetails.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {job.quotedAmount && (
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Total</span>
                      <span className="text-base font-extrabold text-emerald-700">
                        {formatCurrency(job.quotedAmount)}
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => navigate(`/skillperson/job/${job.id}`)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center gap-1"
                  >
                    <span>Manage</span>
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
