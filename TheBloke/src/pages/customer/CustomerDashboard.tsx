import React from 'react';
import { useAppState } from '../../context/AppContext';
import { getStatusBadgeConfig, formatCurrency, formatDate } from '../../utils/formatters';
import {
  PlusCircle,
  Clock,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
  ChevronRight,
  Sparkles,
  Laptop,
  ArrowRight,
  FileText,
  User,
  History,
} from 'lucide-react';

export const CustomerDashboard: React.FC = () => {
  const { state, navigate, switchRole } = useAppState();
  const customer = state.needPersons['cust-1'];
  const activeJob = state.activeJobId ? state.jobs[state.activeJobId] : undefined;

  const handleCreateRequest = () => {
    navigate('/customer/request');
  };

  const topTechnicians = Object.values(state.skillPersons).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Greeting & Quick Request Action */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-[#102A43] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200 bg-blue-700/50 px-2.5 py-0.5 rounded-full border border-blue-400/30">
              Need Person Portal
            </span>
            <span className="text-xs text-blue-200">Dharampeth, Nagpur</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Welcome back, {customer?.name || 'Priya Desai'}!
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
            Need hardware repair, motherboard diagnostics, or software fixes? Connect with verified Nagpur technicians in minutes.
          </p>
        </div>

        <button
          id="dashboard-new-request-btn"
          onClick={handleCreateRequest}
          className="shrink-0 px-6 py-3 rounded-2xl bg-white text-[#2563EB] hover:bg-blue-50 font-bold text-sm shadow-md hover:shadow-lg flex items-center gap-2 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          <span>New Service Request</span>
        </button>
      </div>

      {/* Active Job Hero Card if exists */}
      {activeJob && (
        <div className="bg-white rounded-3xl border-2 border-blue-200 shadow-md p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold">
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Active Service Lifecycle
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {activeJob.requestDetails.problemType}
                </h3>
              </div>
            </div>

            {(() => {
              const badge = getStatusBadgeConfig(activeJob.status);
              return (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${badge.bg} ${badge.text} ${badge.border} flex items-center gap-1.5 self-start sm:self-center`}
                >
                  <span className="w-2 h-2 rounded-full bg-current animate-ping" />
                  {badge.label}
                </span>
              );
            })()}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-500 block mb-0.5">Assigned Technician</span>
              <span className="font-bold text-slate-900 text-sm">
                {activeJob.skillPersonId
                  ? state.skillPersons[activeJob.skillPersonId]?.name || 'Ravi Kumar'
                  : 'Matching nearby...'}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-500 block mb-0.5">Service Location</span>
              <span className="font-semibold text-slate-800">
                {activeJob.requestDetails.locationAddress.street}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-slate-500 block mb-0.5">Quoted Total</span>
              <span className="font-bold text-emerald-700 text-sm">
                {activeJob.quotedAmount ? formatCurrency(activeJob.quotedAmount) : 'Pending Diagnosis'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <p className="text-xs text-slate-500">
              Job ID: <span className="font-mono font-medium text-slate-700">{activeJob.id}</span>
            </p>

            <button
              id="view-active-job-btn"
              onClick={() => navigate(`/customer/job/${activeJob.id}`)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span>Track Full Job Status & Actions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Quick Navigation Cards & Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <button
          onClick={() => navigate('/customer/request')}
          className="text-left bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Start Laptop Repair</h4>
            <p className="text-xs text-slate-500 mt-0.5">4-step wizard with local match</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/customer/history')}
          className="text-left bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Service History</h4>
            <p className="text-xs text-slate-500 mt-0.5">View invoices & warranty certificates</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/customer/profile')}
          className="text-left bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">My Saved Addresses</h4>
            <p className="text-xs text-slate-500 mt-0.5">Dharampeth, Nagpur (Default)</p>
          </div>
        </button>
      </div>

      {/* Featured Verified Technicians in Nagpur */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Verified Technicians Near Dharampeth</h3>
            <p className="text-xs text-slate-500">Ranked by local skill verification & reviews</p>
          </div>
          <button
            onClick={() => navigate('/customer/matches')}
            className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topTechnicians.map((tech) => (
            <div
              key={tech.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                    {tech.avatar || 'TK'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{tech.name}</h4>
                    <span className="text-xs text-slate-500">
                      {tech.skills[0]?.name || 'Technician'}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Rating:</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    {tech.averageRating} ({tech.totalReviews} reviews)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Experience:</span>
                  <span className="font-semibold text-slate-800">
                    {tech.skills[0]?.yearsOfExperience || 5} Years (
                    {tech.skills[0]?.level || 'Expert'})
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate(`/customer/technician/${tech.id}`)}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View Profile & Reviews</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
