import React, { useState, useMemo } from 'react';
import { useAppState } from '../../context/AppContext';
import { matchSkillPersons } from '../../utils/matchingEngine';
import { getSkillLevelBadge } from '../../utils/formatters';
import {
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Award,
  ChevronRight,
  CheckCircle2,
  Users,
} from 'lucide-react';

export const MatchedTechnicians: React.FC = () => {
  const { state, navigate, sendJobOffer } = useAppState();

  const activeRequest = state.activeRequestId
    ? state.serviceRequests[state.activeRequestId]
    : Object.values(state.serviceRequests)[0] || {
        id: 'req-default',
        customerId: 'cust-1',
        categoryId: 'laptop-repair',
        categoryName: 'Computer/Laptop Repair',
        problemType: 'Laptop not starting',
        problemDescription: 'Laptop does not turn on. Connected to charger but no lights.',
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

  const [sortBy, setSortBy] = useState<'score' | 'rating' | 'distance'>('score');

  const matches = useMemo(() => {
    const raw = matchSkillPersons(
      activeRequest,
      Object.values(state.skillPersons),
      Object.values(state.jobs)
    );

    if (sortBy === 'rating') {
      return [...raw].sort((a, b) => b.technician.averageRating - a.technician.averageRating);
    }
    if (sortBy === 'distance') {
      return [...raw].sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return raw;
  }, [activeRequest, state.skillPersons, state.jobs, sortBy]);

  const handleSelectTechnician = (techId: string) => {
    navigate(`/customer/technician/${techId}`);
  };

  const handleQuickRequest = (techId: string) => {
    const jobId = sendJobOffer(activeRequest.id, techId);
    navigate(`/customer/job/${jobId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header with Problem Summary Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Matching Engine Result
            </span>
            <span className="text-xs text-slate-500 font-mono">ID: {activeRequest.id}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
            {matches.length} Verified Technicians Found Nearby
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            For: <strong className="text-slate-900">{activeRequest.problemType}</strong> in{' '}
            {activeRequest.locationAddress.street} (Nagpur).
          </p>
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 self-start md:self-center bg-slate-50 p-1.5 rounded-2xl border border-slate-200 text-xs">
          <span className="text-slate-500 font-semibold px-2">Sort:</span>
          <button
            onClick={() => setSortBy('score')}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              sortBy === 'score' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            Best Match
          </button>
          <button
            onClick={() => setSortBy('rating')}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              sortBy === 'rating' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            Highest Rated
          </button>
          <button
            onClick={() => setSortBy('distance')}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              sortBy === 'distance' ? 'bg-[#2563EB] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
            }`}
          >
            Nearest (km)
          </button>
        </div>
      </div>

      {/* Grid of Matched Technician Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((item, index) => {
          const tech = item.technician;
          const isTopRanked = index === 0 && sortBy === 'score';
          const primarySkill = tech.skills[0];
          const levelBadge = getSkillLevelBadge(primarySkill?.level || 'expert');

          return (
            <div
              key={tech.id}
              id={`tech-match-card-${tech.id}`}
              className={`bg-white rounded-3xl border p-6 flex flex-col justify-between space-y-5 transition-all duration-200 hover:shadow-lg relative ${
                isTopRanked
                  ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                  : 'border-slate-200 shadow-xs'
              }`}
            >
              {isTopRanked && (
                <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Top Match (Rank #1)
                </div>
              )}

              <div className="space-y-4">
                {/* Avatar & Verification header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#102A43] text-white font-bold flex items-center justify-center text-base shadow-sm">
                      {tech.avatar || 'TK'}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{tech.name}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${levelBadge.bg} ${levelBadge.text}`}>
                          {levelBadge.label}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {primarySkill?.yearsOfExperience || 5}+ yrs exp
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1 shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>

                {/* Score and Distance Metric Strip */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Rating</span>
                    <span className="font-extrabold text-slate-900 flex items-center justify-center gap-0.5 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {tech.averageRating}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 block">Proximity</span>
                    <span className="font-extrabold text-slate-900 flex items-center justify-center gap-0.5 mt-0.5">
                      <MapPin className="w-3 h-3 text-blue-600" />
                      {item.distanceKm} km
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 block">Response</span>
                    <span className="font-extrabold text-emerald-700 flex items-center justify-center gap-0.5 mt-0.5">
                      <Clock className="w-3 h-3 text-emerald-600" />
                      ~15 min
                    </span>
                  </div>
                </div>

                {/* Match Reasoning & Certifications */}
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-slate-700">
                    <p className="text-[11px] leading-relaxed font-medium">
                      🎯 <span className="font-bold text-blue-900">Why matched:</span> {item.matchReason}
                    </p>
                  </div>

                  {tech.certifications.length > 0 && (
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">{tech.certifications[0].name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  id={`view-profile-btn-${tech.id}`}
                  onClick={() => handleSelectTechnician(tech.id)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1"
                >
                  <span>View Profile</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  id={`quick-request-btn-${tech.id}`}
                  onClick={() => handleQuickRequest(tech.id)}
                  className="flex-1 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-sm hover:shadow transition-all flex items-center justify-center gap-1"
                >
                  <span>Request Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
