import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { formatCurrency, formatDate, getStatusBadgeConfig } from '../../utils/formatters';
import {
  Building2,
  Users,
  Wrench,
  CheckCircle2,
  TrendingUp,
  Star,
  Clock,
  Plus,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Sparkles,
  DollarSign,
  Briefcase,
  AlertCircle,
  Radio,
} from 'lucide-react';

export const OrganizationDashboard: React.FC = () => {
  const { state, assignWorkerToJob, toggleWorkerAvailability, navigate, addToast } = useAppState();

  const org = state.organizations['org-1'] || {
    id: 'org-1',
    name: 'ABC Computer Services & Repair Center',
    email: 'contact@abccomputers.in',
    phone: '+91 98230 11223',
    registrationNumber: 'MSME-MH-NGP-2024-98421',
    licenseVerificationStatus: 'verified',
    address: {
      id: 'addr-org-1',
      label: 'Main Service Hub',
      street: 'Shop 14-16, Commerce Complex, West High Court Rd',
      city: 'Nagpur',
      district: 'Nagpur',
      state: 'Maharashtra',
      zipcode: '440012',
      latitude: 21.1458,
      longitude: 79.0882,
    },
    workers: ['sp-1', 'sp-2', 'sp-3'],
    totalEarnings: 84500,
    completedJobs: 38,
    averageRating: 4.8,
    createdAt: '2024-01-10T00:00:00Z',
  };

  // Get all technicians under this organization
  const workers = org.workers.map((id) => state.skillPersons[id]).filter(Boolean);
  const allJobs = Object.values(state.jobs);
  const unassignedJobs = allJobs.filter((j) => j.status === 'awaiting_response' || !j.skillPersonId);

  // New worker modal state
  const [showAddWorkerModal, setShowAddWorkerModal] = useState(false);
  const [newWorkerName, setNewWorkerName] = useState('');
  const [newWorkerSkill, setNewWorkerSkill] = useState('Laptop Chip-Level Technician');
  const [newWorkerPhone, setNewWorkerPhone] = useState('+91 98555 12345');

  const handleAddWorker = (e: React.FormEvent) => {
    e.preventDefault();
    addToast(`Technician ${newWorkerName} onboarded to ABC Computer Services fleet!`, 'success');
    setShowAddWorkerModal(false);
    setNewWorkerName('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Welcome Header */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-[#102A43] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-300 bg-purple-900/60 px-2.5 py-0.5 rounded-full border border-purple-500/30">
              Service Center & Workshop Hub
            </span>
            <span className="text-xs text-slate-300">Reg: {org.registrationNumber}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{org.name}</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Centralized job routing, team availability management, and collective performance monitoring for Nagpur workshops.
          </p>
        </div>

        <button
          onClick={() => setShowAddWorkerModal(true)}
          className="shrink-0 px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md hover:shadow-lg flex items-center gap-2 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard New Technician</span>
        </button>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Workshop Revenue</span>
            <DollarSign className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">
            {formatCurrency(org.totalEarnings)}
          </p>
          <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14% vs last month
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Active Fleet</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{workers.length} Technicians</p>
          <span className="text-[11px] text-slate-500">
            {workers.filter((w) => w.availability.isAvailable).length} available for dispatch
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Total Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{org.completedJobs} Repairs</p>
          <span className="text-[11px] text-slate-500">100% with 6-month warranty</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Workshop Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{org.averageRating} ★</p>
          <span className="text-[11px] text-slate-500">Across verified reviews</span>
        </div>
      </div>

      {/* Workforce Roster & Dispatch Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Technicians Fleet List */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600">
                Workforce Roster
              </span>
              <h3 className="text-lg font-bold text-slate-900">Registered Technicians ({workers.length})</h3>
            </div>
            <span className="text-xs text-slate-500">Nagpur Central Hub</span>
          </div>

          <div className="space-y-4">
            {workers.map((worker) => (
              <div
                key={worker.id}
                className="p-4 rounded-2xl border border-slate-200 hover:border-purple-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#102A43] text-white flex items-center justify-center font-extrabold text-sm">
                    {worker.avatar || 'SP'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm">{worker.name}</h4>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        {worker.skills[0]?.level || 'Expert'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {worker.skills[0]?.name || 'Laptop Repair'} • {worker.averageRating} ★ ({worker.completedJobs} completed)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => toggleWorkerAvailability(worker.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                      worker.availability.isAvailable
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {worker.availability.isAvailable ? '● ONLINE' : '○ OFFLINE'}
                  </button>

                  <button
                    onClick={() => navigate(`/customer/technician/${worker.id}`)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs"
                    title="View Profile"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Job Dispatch & Incoming Requests */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Dispatch Queue
              </span>
              <h3 className="text-lg font-bold text-slate-900">Incoming Requests ({allJobs.length})</h3>
            </div>
            <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
          </div>

          <div className="space-y-3">
            {allJobs.slice(0, 4).map((job) => {
              const badge = getStatusBadgeConfig(job.status);
              const assignedWorker = job.skillPersonId ? state.skillPersons[job.skillPersonId] : undefined;

              return (
                <div
                  key={job.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
                      {badge.label}
                    </span>
                    <span className="text-xs font-mono text-slate-400">Job #{job.id}</span>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">{job.requestDetails.problemType}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      📍 {job.requestDetails.locationAddress.street}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500">
                      Assigned: <strong>{assignedWorker?.name || 'Unassigned'}</strong>
                    </span>

                    {workers.length > 0 && (
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            assignWorkerToJob(job.id, e.target.value);
                          }
                        }}
                        defaultValue={job.skillPersonId || ''}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-semibold text-slate-800 focus:outline-none"
                      >
                        <option value="" disabled>
                          Reassign Worker
                        </option>
                        {workers.map((w) => (
                          <option key={w.id} value={w.id}>
                            Assign to {w.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Worker Modal */}
      {showAddWorkerModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-5 animate-slideUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Onboard Technician to Fleet</h3>
              <button
                onClick={() => setShowAddWorkerModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddWorker} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Technician Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Deshmukh"
                  value={newWorkerName}
                  onChange={(e) => setNewWorkerName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Primary Skill Specialization</label>
                <input
                  type="text"
                  required
                  value={newWorkerSkill}
                  onChange={(e) => setNewWorkerSkill(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mobile Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={newWorkerPhone}
                  onChange={(e) => setNewWorkerPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddWorkerModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold shadow-sm"
                >
                  Confirm Onboarding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
