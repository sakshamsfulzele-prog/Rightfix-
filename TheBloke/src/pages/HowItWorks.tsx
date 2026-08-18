import React from 'react';
import { useAppState } from '../context/AppContext';
import {
  ShieldCheck,
  MapPin,
  FileCheck2,
  Award,
  Users,
  Wrench,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Search,
  Receipt,
  Star,
} from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  const { navigate, switchRole } = useAppState();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
          Transparent Service Protocol
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43]">
          How Fix Right Connects Need & Skill
        </h1>
        <p className="text-sm text-slate-600">
          A predictable, transparent lifecycle designed to eliminate uncertainty for customers and empower local skilled technicians.
        </p>
      </div>

      {/* Customer Journey Detailed Timeline */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-8">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">1. The Customer Experience (Need Person)</h2>
            <p className="text-xs text-slate-500">From request submission to door warranty</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <span className="text-xs font-bold text-blue-600">Phase 1</span>
            <h4 className="text-sm font-bold text-slate-900">4-Step Request</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Specify your device issue (e.g. laptop not starting) and Nagpur locality.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <span className="text-xs font-bold text-blue-600">Phase 2</span>
            <h4 className="text-sm font-bold text-slate-900">Algorithm Matching</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Technicians within 5 km ranked by verified skill level, distance, and reviews.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <span className="text-xs font-bold text-blue-600">Phase 3</span>
            <h4 className="text-sm font-bold text-slate-900">Doorstep Diagnosis</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Technician performs physical checks and presents an itemized quote before work starts.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <span className="text-xs font-bold text-blue-600">Phase 4</span>
            <h4 className="text-sm font-bold text-slate-900">Invoice & Warranty</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Payment generates digital receipt and 6-month official hardware warranty.
            </p>
          </div>
        </div>
      </div>

      {/* Technician & Org Journey */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">2. The Skill Person Journey</h3>
              <p className="text-xs text-slate-500">For independent technicians</p>
            </div>
          </div>
          <ul className="space-y-3 text-xs text-slate-600">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>Get discovered by customers living within your 5 km working radius.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>Submit transparent diagnosis and parts pricing directly in the app.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>Receive 90% direct payout for every completed job without middlemen markups.</span>
            </li>
          </ul>
          <button
            onClick={() => {
              switchRole('skillperson');
              navigate('/skillperson/dashboard');
            }}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs flex items-center justify-center gap-2"
          >
            <span>Explore Skill Person Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">3. The Organization Journey</h3>
              <p className="text-xs text-slate-500">For workshops and service centers</p>
            </div>
          </div>
          <ul className="space-y-3 text-xs text-slate-600">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
              <span>Manage your entire staff and roster of technicians with skill tiers.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
              <span>Smart job queue assignment matching worker expertise with customer issues.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
              <span>Track completion rates, customer satisfaction, and revenue trends.</span>
            </li>
          </ul>
          <button
            onClick={() => {
              switchRole('organization');
              navigate('/organization/dashboard');
            }}
            className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold text-xs flex items-center justify-center gap-2"
          >
            <span>Explore Organization Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
