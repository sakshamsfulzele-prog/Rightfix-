import React, { useState } from 'react';
import { useAppState } from '../context/AppContext';
import {
  Wrench,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Award,
  ArrowRight,
  Sparkles,
  DollarSign,
  UserCheck,
} from 'lucide-react';

export const BecomeSkillPersonPage: React.FC = () => {
  const { switchRole, navigate, addToast } = useAppState();
  const [techName, setTechName] = useState('');
  const [skill, setSkill] = useState('Laptop & Motherboard Repair');
  const [experience, setExperience] = useState('5');
  const [pincode, setPincode] = useState('440012');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Demo application registered! Switching to Technician Portal.', 'success');
    switchRole('skillperson');
    navigate('/skillperson/dashboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left pitch */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join the Nagpur Technician Network</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102A43] tracking-tight">
            Turn Your Hardware & Repair Skills Into a Thriving Local Business
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Fix Right connects skilled technicians directly with neighborhood customers in Dharampeth, Ramdaspeth, and throughout Nagpur. Get verified, set your availability, and earn transparently.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs text-slate-500 font-medium">Payout Model</span>
              <h4 className="text-lg font-bold text-slate-900">90% Direct</h4>
              <p className="text-[11px] text-slate-500">Only 10% platform fee</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs text-slate-500 font-medium">Matching Radius</span>
              <h4 className="text-lg font-bold text-slate-900">Within 5 km</h4>
              <p className="text-[11px] text-slate-500">Zero cross-town travel</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <span className="text-xs text-slate-500 font-medium">Credibility</span>
              <h4 className="text-lg font-bold text-slate-900">Verified KYC</h4>
              <p className="text-[11px] text-slate-500">Official digital badge</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Requirements to join:
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Valid Government ID (Aadhaar / Voter ID / PAN)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Trade certificate or minimum 2 years verified technical experience</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Own repair toolkit & smartphone for Fix Right app</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Demo Signup Card */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                Quick Pilot Onboarding
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1">Register as a Skill Person</h3>
              <p className="text-xs text-slate-500 mt-0.5">Test the technician dashboard directly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ravi Kumar"
                  value={techName}
                  onChange={(e) => setTechName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:bg-white focus:outline-none focus:border-emerald-600 text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Primary Skill Domain</label>
                <select
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:bg-white focus:outline-none focus:border-emerald-600 text-sm"
                >
                  <option value="Laptop & Motherboard Repair">Laptop & Motherboard Repair (Chip Level)</option>
                  <option value="Hardware Troubleshooting">Hardware Troubleshooting & Screen Replacement</option>
                  <option value="OS & Software Support">OS, Software & Data Recovery</option>
                  <option value="Desktop & Networking">Desktop Assembly & Networking</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Years Experience</label>
                  <input
                    type="number"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:bg-white focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nagpur Pincode</label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:bg-white focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
              </div>

              <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-100 text-slate-700 space-y-1">
                <span className="font-semibold text-emerald-900 block">Simulated Demo Signup</span>
                <p className="text-[11px] text-slate-500">
                  Submitting will instantly load Ravi Kumar’s demo profile with mock earnings and incoming requests.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Launch Technician Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
