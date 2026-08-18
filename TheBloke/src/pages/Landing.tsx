import React, { useState } from 'react';
import { useAppState } from '../context/AppContext';
import { NAGPUR_LOCATIONS } from '../utils/mockData';
import { useLiveLocation, calculateHaversineDistance } from '../utils/geolocation';
import { LiveRadarMap } from '../components/common/LiveRadarMap';
import {
  Laptop,
  Zap,
  Droplet,
  Wind,
  Wrench,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Search,
  Star,
  Users,
  Building2,
  ChevronRight,
  Award,
  CreditCard,
  FileCheck2,
  LocateFixed,
  Radio,
} from 'lucide-react';

export const Landing: React.FC = () => {
  const { navigate, switchRole, state } = useAppState();
  const { location, detectLiveLocation } = useLiveLocation();

  const [selectedService, setSelectedService] = useState('laptop-repair');
  const [selectedArea, setSelectedArea] = useState('dharampeth');

  const handleStartRequest = () => {
    switchRole('customer');
    navigate('/customer/request');
  };

  // Count active technicians online nearby
  const techniciansCount = Object.values(state.skillPersons).filter(
    (sp) => sp.availability.isAvailable
  ).length;

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. Hero Section with Hyperlocal Service Search Widget & Live GPS */}
      <section
        id="hero-section"
        className="relative pt-8 pb-12 sm:pt-14 sm:pb-20 overflow-hidden bg-gradient-to-b from-blue-50/70 via-[#F7F9FC] to-[#F7F9FC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Hyperlocal Skill-to-Need Marketplace • Real-Time GPS Active</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#102A43] tracking-tight leading-[1.15]">
                Where Every Need Meets the{' '}
                <span className="text-[#2563EB] relative">
                  Right Skill.
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-2 text-blue-400/60"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path d="M0 5 Q 50 10, 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Connect with verified local technicians within 5 km. Transparent itemized quotes, doorstep diagnostics, and guaranteed 6-month warranty on repairs.
              </p>

              {/* Service Search Box */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-slate-200 text-left space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      1. Select Service Need
                    </label>
                    <div className="relative">
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                      >
                        <option value="laptop-repair">💻 Laptop & Computer Repair (Active)</option>
                        <option value="electrical">⚡ Electrical & Wiring (Coming Soon)</option>
                        <option value="plumbing">🚰 Plumbing & Fixtures (Coming Soon)</option>
                        <option value="ac-repair">❄️ AC Servicing & PCB (Coming Soon)</option>
                        <option value="appliance">🔧 Home Appliance Repair (Coming Soon)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700">
                        2. Doorstep Locality
                      </label>
                      <button
                        type="button"
                        onClick={detectLiveLocation}
                        className="text-[11px] text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1"
                      >
                        <LocateFixed className="w-3 h-3" />
                        <span>{location.isDetecting ? 'Detecting...' : 'Use Live GPS'}</span>
                      </button>
                    </div>

                    <div className="relative">
                      <select
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                      >
                        {location.isRealGPS && (
                          <option value="live-gps">
                            📍 Live GPS: {location.addressName.slice(0, 32)}...
                          </option>
                        )}
                        {NAGPUR_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            📍 {loc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{techniciansCount} verified technicians ready within 5 km</span>
                  </div>

                  <button
                    id="hero-find-skills-btn"
                    onClick={handleStartRequest}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <span>Match Technicians Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick trust metrics */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-800">100% Vetted Skills</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="font-semibold text-slate-800">Avg 15 Min Arrival</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="font-semibold text-slate-800">4.8 / 5 Rating</span>
                </div>
              </div>
            </div>

            {/* Right Hero Live Matched Card Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-5 relative z-10">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">
                      Featured Technician (Nagpur)
                    </span>
                    <h3 className="font-bold text-slate-900 text-base">Ravi Kumar</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Skill Level:</span>
                    <span className="font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      Expert • Laptop & Chip-Level
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Proximity:</span>
                    <span className="font-semibold text-slate-800">
                      1.8 km from {location.isRealGPS ? location.city : 'Dharampeth'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Track Record:</span>
                    <span className="font-semibold text-slate-800">156 reviews (4.8 ★)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Certifications:</span>
                    <span className="font-semibold text-slate-800">CompTIA A+, NSDC Certified</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-slate-900">“Will diagnose motherboard, battery, or software right at your doorstep.”</p>
                  <p className="text-[11px] text-slate-500">— Transparent quote before any repair begins.</p>
                </div>

                <button
                  onClick={handleStartRequest}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Request Ravi Kumar for Laptop Repair</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Decorative accent background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl opacity-10 blur-xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Live GPS Radar Section */}
      <section id="live-radar-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Live Real-Time Radar</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
                Instant Proximity Radar & Doorstep Tracking
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mt-1">
                See verified technicians online right now in your neighborhood. Click any technician pin to inspect their verified credentials and ETA.
              </p>
            </div>

            <button
              onClick={() => navigate('/live-radar')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 self-start md:self-auto shadow-sm"
            >
              <span>Open Fullscreen Radar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <LiveRadarMap interactive={true} filterRadiusKm={5} />
        </div>
      </section>

      {/* 3. Three Audience Portals (Customer, Skill Person, Organization) */}
      <section id="roles-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            Complete Ecosystem
          </span>
          <h2 className="text-3xl font-extrabold text-[#102A43]">Built For Everyone</h2>
          <p className="text-sm text-slate-600">
            A frictionless platform uniting customers, skilled technicians, and repair centers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Need Person */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6 hover:border-blue-300 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Need Person (Customer)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Looking for trusted, fast repair for your laptop, PC, or devices in Nagpur.
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Hyperlocal 5 km technician discovery</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Doorstep diagnosis & quote approval</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>6-month warranty on replaced parts</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => {
                switchRole('customer');
                navigate('/customer/request');
              }}
              className="w-full py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              <span>I Need a Service</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Skill Person */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6 hover:border-emerald-300 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Skill Person (Technician)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Independent hardware expert or technician looking to grow your local customer base.
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Direct job requests in your neighborhood</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Transparent 90% payout per completed repair</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Verified badge & certified portfolio</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => {
                switchRole('skillperson');
                navigate('/skillperson/dashboard');
              }}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              <span>Skill Person Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Organization */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6 hover:border-purple-300 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Organization / Center</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Computer repair shops and service centers managing multi-technician teams.
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Workforce directory & skill level badges</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Smart job assignment & queue routing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Team analytics & repeat customer rate</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => {
                switchRole('organization');
                navigate('/organization/dashboard');
              }}
              className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              <span>Organization Desk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section id="final-cta" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-gradient-to-r from-[#102A43] via-[#173859] to-[#102A43] rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
              Nagpur Pilot Demo
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to experience transparent hyperlocal service?
            </h2>
            <p className="text-sm text-slate-300">
              Submit your repair request in under 60 seconds and connect with verified experts near you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={handleStartRequest}
              className="px-8 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all"
            >
              Start Service Request
            </button>

            <button
              onClick={() => navigate('/how-it-works')}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
