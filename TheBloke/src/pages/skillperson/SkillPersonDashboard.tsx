import React from 'react';
import { useAppState } from '../../context/AppContext';
import { formatCurrency, getStatusBadgeConfig, formatDate } from '../../utils/formatters';
import {
  Wrench,
  DollarSign,
  Star,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Bell,
  MapPin,
  Sparkles,
  Layers,
  TrendingUp,
} from 'lucide-react';

export const SkillPersonDashboard: React.FC = () => {
  const { state, navigate, switchRole, acceptJob, toggleWorkerAvailability } = useAppState();

  const tech = state.skillPersons[state.currentUserId] || state.skillPersons['sp-1'];
  const allJobs = Object.values(state.jobs);

  // Incoming or active jobs assigned to this technician
  const technicianJobs = allJobs.filter((j) => j.skillPersonId === tech.id);
  const pendingRequests = allJobs.filter(
    (j) => j.skillPersonId === tech.id && j.status === 'awaiting_response'
  );
  const activeJobs = allJobs.filter(
    (j) =>
      j.skillPersonId === tech.id &&
      (j.status === 'accepted' || j.status === 'in_progress' || j.status === 'quote_received' || j.status === 'quote_approved')
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Welcome & Availability Status Bar */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-[#102A43] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-900/60 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              Skill Person Portal
            </span>
            <span className="text-xs text-slate-300">Dharampeth Radius (5 km)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{tech.name}</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            {tech.skills[0]?.name || 'Laptop Repair'} • CompTIA A+ Certified • 90% Direct Payout
          </p>
        </div>

        {/* Availability Toggle button */}
        <div className="flex items-center gap-3 self-start md:self-center bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-bold block">Status:</span>
            <span className="text-xs font-bold text-emerald-400">
              {tech.availability.isAvailable ? 'ONLINE (Accepting Jobs)' : 'OFFLINE'}
            </span>
          </div>
          <button
            onClick={() => toggleWorkerAvailability(tech.id)}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
              tech.availability.isAvailable
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            Toggle
          </button>
        </div>
      </div>

      {/* 4 Metric Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Total Earnings</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatCurrency(tech.totalEarnings)}
          </p>
          <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +₹2,250 this week (90% net)
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Average Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{tech.averageRating} ★</p>
          <span className="text-[11px] text-slate-500">{tech.totalReviews} customer reviews</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Completed Jobs</span>
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{tech.completedJobs}</p>
          <span className="text-[11px] text-slate-500">100% verified Nagpur repairs</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Verification</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-base font-extrabold text-emerald-700 mt-1">Verified Expert</p>
          <span className="text-[11px] text-slate-500">Aadhaar + CompTIA KYC</span>
        </div>
      </div>

      {/* Pending Incoming Requests (Needs Acceptance) */}
      {pendingRequests.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500 animate-ping" />
            <h2 className="text-lg font-bold text-slate-900">
              Incoming Job Request ({pendingRequests.length})
            </h2>
          </div>

          <div className="space-y-3">
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                className="bg-amber-50/70 rounded-3xl border-2 border-amber-300 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 text-xs font-extrabold">
                      URGENT ({req.requestDetails.urgency.toUpperCase()})
                    </span>
                    <span className="text-xs text-slate-500 font-mono">Job #{req.id}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {req.requestDetails.problemType}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    “{req.requestDetails.problemDescription}”
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-medium pt-1">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>{req.requestDetails.locationAddress.street} (Nagpur)</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <button
                    onClick={() => navigate(`/skillperson/job/${req.id}`)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs text-center"
                  >
                    Inspect Details
                  </button>
                  <button
                    id={`accept-request-btn-${req.id}`}
                    onClick={() => {
                      acceptJob(req.id);
                      navigate(`/skillperson/job/${req.id}`);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept Job Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Ongoing Jobs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Active Ongoing Jobs ({activeJobs.length})</h2>
          <button
            onClick={() => navigate('/skillperson/jobs')}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            View All Job Queue
          </button>
        </div>

        {activeJobs.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            No jobs currently in progress. Incoming requests in your 5 km Nagpur radius will appear here.
          </div>
        ) : (
          <div className="space-y-3">
            {activeJobs.map((job) => {
              const badge = getStatusBadgeConfig(job.status);
              return (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">#{job.id}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {job.requestDetails.problemType}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Location: {job.requestDetails.locationAddress.street}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {job.quotedAmount && (
                      <span className="font-extrabold text-sm text-emerald-700">
                        {formatCurrency(job.quotedAmount)}
                      </span>
                    )}
                    <button
                      onClick={() => navigate(`/skillperson/job/${job.id}`)}
                      className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center gap-1"
                    >
                      <span>Manage Job</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
