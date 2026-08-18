import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { getSkillLevelBadge, formatDate, formatCurrency } from '../../utils/formatters';
import {
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  Calendar,
  Award,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Wrench,
  Sparkles,
  Phone,
  Mail,
  UserCheck,
} from 'lucide-react';

interface TechnicianProfilePageProps {
  technicianId?: string;
}

export const TechnicianProfilePage: React.FC<TechnicianProfilePageProps> = ({
  technicianId = 'sp-1',
}) => {
  const { state, sendJobOffer, navigate, switchRole } = useAppState();

  const tech = state.skillPersons[technicianId] || state.skillPersons['sp-1'];

  const activeRequest = state.activeRequestId
    ? state.serviceRequests[state.activeRequestId]
    : Object.values(state.serviceRequests)[0] || {
        id: `req-${Date.now()}`,
        customerId: 'cust-1',
        categoryId: 'laptop-repair',
        categoryName: 'Computer/Laptop Repair',
        problemType: 'Laptop not starting',
        problemDescription: 'Laptop does not turn on. Charger lights do not illuminate.',
        locationAddress: {
          id: 'addr-1',
          label: 'Home',
          street: 'Flat 302, Sunrise Apartments, Dharampeth',
          city: 'Nagpur',
          district: 'Nagpur',
          state: 'Maharashtra',
          zipcode: '440012',
          latitude: 21.1458,
          longitude: 79.0882,
        },
        urgency: 'asap' as const,
        status: 'request_sent' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

  const [confirmModal, setConfirmModal] = useState(false);

  const handleConfirmRequest = () => {
    const jobId = sendJobOffer(activeRequest.id, tech.id);
    setConfirmModal(false);
    navigate(`/customer/job/${jobId}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Back button */}
      <button
        onClick={() => navigate('/customer/matches')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Matched Technicians</span>
      </button>

      {/* Main Profile Dossier Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-10 space-y-8">
        {/* Header Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-[#102A43] text-white text-2xl font-black flex items-center justify-center shadow-md">
              {tech.avatar || 'RK'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900">{tech.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Technician
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Computer & Chip-Level Hardware Specialist • Dharampeth & Nagpur Central
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-600">
                <span className="flex items-center gap-1 font-bold text-slate-900">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  {tech.averageRating} ({tech.totalReviews} verified reviews)
                </span>
                <span>•</span>
                <span className="text-emerald-700 font-semibold">{tech.completedJobs} Jobs Completed</span>
              </div>
            </div>
          </div>

          <button
            id="profile-request-service-btn"
            onClick={() => setConfirmModal(true)}
            className="px-6 py-3 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
          >
            <span>Request Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Metric Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span className="text-[10px] uppercase font-bold text-slate-400">Experience</span>
            <p className="text-sm font-extrabold text-slate-900">
              {tech.skills[0]?.yearsOfExperience || 8} Years
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span className="text-[10px] uppercase font-bold text-slate-400">Estimated Rate</span>
            <p className="text-sm font-extrabold text-slate-900">₹500 – ₹1,000</p>
            <span className="text-[10px] text-slate-500 block">(Diagnosis & Labour)</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span className="text-[10px] uppercase font-bold text-slate-400">Coverage Radius</span>
            <p className="text-sm font-extrabold text-slate-900">5.0 km</p>
            <span className="text-[10px] text-slate-500 block">Nagpur Central</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span className="text-[10px] uppercase font-bold text-slate-400">Response Speed</span>
            <p className="text-sm font-extrabold text-emerald-700">~15 Minutes</p>
          </div>
        </div>

        {/* Skills & Experience */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Verified Technical Skills & Competencies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tech.skills.map((s) => {
              const badge = getSkillLevelBadge(s.level);
              return (
                <div
                  key={s.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{s.name}</h4>
                    <span className="text-[11px] text-slate-500">{s.yearsOfExperience} yrs direct field practice</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${badge.bg} ${badge.text}`}>
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications & Trade Proof */}
        {tech.certifications.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Government & Industry Certifications
            </h3>
            <div className="space-y-2">
              {tech.certifications.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900">{c.name}</h4>
                      <p className="text-[11px] text-slate-500">Issued by: {c.issuer}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    Verified ID
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Availability Schedule */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            Working Hours & Availability
          </h3>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Working Days: {tech.availability.workingDays.join(', ')}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Clock className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                Hours: {tech.availability.workingHours.start} — {tech.availability.workingHours.end} IST
              </span>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Customer Reviews ({tech.reviews.length})
            </h3>
            <span className="text-xs text-slate-500">100% verified Nagpur repairs</span>
          </div>

          <div className="space-y-3">
            {tech.reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{rev.authorName}</span>
                    <span className="text-[10px] text-slate-400">• {formatDate(rev.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModal && (
        <div
          id="confirm-request-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-5 text-slate-900">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Wrench className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold">Send Service Request to {tech.name}?</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                A job offer will be dispatched immediately for{' '}
                <strong className="text-slate-800">{activeRequest.problemType}</strong> at{' '}
                <strong className="text-slate-800">{activeRequest.locationAddress.street}</strong>.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-1 text-slate-600">
              <p className="font-semibold text-slate-800">Doorstep Inspection Guarantee:</p>
              <p className="text-[11px] text-slate-500">
                You will review the exact diagnosis and approve the final quote in-app before parts are replaced.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setConfirmModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                id="modal-confirm-request-btn"
                onClick={handleConfirmRequest}
                className="flex-1 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-md"
              >
                Confirm Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
