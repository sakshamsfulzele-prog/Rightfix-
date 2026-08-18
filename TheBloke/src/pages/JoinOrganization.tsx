import React, { useState } from 'react';
import { useAppState } from '../context/AppContext';
import {
  Building2,
  Users,
  ShieldCheck,
  CheckCircle2,
  BarChart3,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const JoinOrganizationPage: React.FC = () => {
  const { switchRole, navigate, addToast } = useAppState();
  const [orgName, setOrgName] = useState('ABC Computer Services');
  const [regNum, setRegNum] = useState('MSME-MH-NGP-2024-98421');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Organization session active! Navigating to Workforce Dashboard.', 'success');
    switchRole('organization');
    navigate('/organization/dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Pitch */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>For Repair Centers & Workshops</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] tracking-tight">
            Scale Your Service Center With Integrated Workforce & Job Routing
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Empower your technicians with real-time job dispatching, track team performance across Nagpur, and eliminate idle technician hours.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs text-slate-500 font-medium">Workforce Directory</span>
              <h4 className="text-lg font-bold text-slate-900">Tiered Skills</h4>
              <p className="text-[11px] text-slate-500">Expert, Advanced & Trainees</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs text-slate-500 font-medium">Job Dispatch</span>
              <h4 className="text-lg font-bold text-slate-900">1-Click Assign</h4>
              <p className="text-[11px] text-slate-500">Skill-matched routing</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs text-slate-500 font-medium">Customer Retention</span>
              <h4 className="text-lg font-bold text-slate-900">68% Repeat</h4>
              <p className="text-[11px] text-slate-500">Verified warranty records</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Platform Features for Organizations:
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Centralized dashboard for tracking 5–50 technicians</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Bulk job queue management & priority dispatch</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Detailed completion time, earnings, and customer rating analytics</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider">
                Organization Portal
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1">Open Service Center Portal</h3>
              <p className="text-xs text-slate-500 mt-0.5">Explore ABC Computer Services pilot state.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Organization / Shop Name</label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:bg-white focus:outline-none focus:border-purple-600 text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">MSME / Shop Act Reg No.</label>
                <input
                  type="text"
                  required
                  value={regNum}
                  onChange={(e) => setRegNum(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:bg-white focus:outline-none focus:border-purple-600 text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Center Location</label>
                <input
                  type="text"
                  disabled
                  value="123 Tech Park, Central Avenue, Nagpur"
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-600 text-sm"
                />
              </div>

              <div className="bg-purple-50/70 p-3 rounded-xl border border-purple-100 text-slate-700 space-y-1">
                <span className="font-semibold text-purple-900 block">Pre-Configured Demo Org</span>
                <p className="text-[11px] text-slate-500">
                  Loads ABC Computer Services with 5 staff members (Rahul, Aman, Rohan, Sameer, Trainee Amit) and active queue metrics.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Launch Organization Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
