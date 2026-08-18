import React from 'react';
import { useAppState } from '../../context/AppContext';
import { getSkillLevelBadge } from '../../utils/formatters';
import {
  ShieldCheck,
  Award,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  FileBadge,
} from 'lucide-react';

export const SkillPersonProfilePage: React.FC = () => {
  const { state, toggleWorkerAvailability } = useAppState();
  const tech = state.skillPersons[state.currentUserId] || state.skillPersons['sp-1'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
          Technician Profile & KYC
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
          Professional Credentials
        </h1>
        <p className="text-xs text-slate-500">
          Your public trade identity verified by Fix Right & NSDC.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
        {/* Top summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white text-xl font-bold flex items-center justify-center">
              {tech.avatar || 'RK'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900">{tech.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Computer Hardware & Chip Level Diagnostic Specialist
              </p>
            </div>
          </div>

          <button
            onClick={() => toggleWorkerAvailability(tech.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tech.availability.isAvailable
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {tech.availability.isAvailable ? '✓ Accepting Dispatches' : 'Offline'}
          </button>
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <Phone className="w-4 h-4 text-emerald-600" />
            <span>{tech.phone}</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <Mail className="w-4 h-4 text-emerald-600" />
            <span>{tech.email}</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Dharampeth, Nagpur</span>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Registered Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tech.skills.map((s) => {
              const badge = getSkillLevelBadge(s.level);
              return (
                <div
                  key={s.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <h4 className="font-bold text-slate-900">{s.name}</h4>
                    <span className="text-[11px] text-slate-500">{s.yearsOfExperience} yrs field experience</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${badge.bg} ${badge.text}`}>
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Verified Certifications
          </h3>
          <div className="space-y-2">
            {tech.certifications.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-amber-600" />
                  <div>
                    <h4 className="font-bold text-slate-900">{c.name}</h4>
                    <p className="text-[11px] text-slate-500">Issuer: {c.issuer}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
