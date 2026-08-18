import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppContext';
import { SkillPerson } from '../../types';
import {
  useLiveLocation,
  calculateHaversineDistance,
  estimateTravelTimeMinutes,
} from '../../utils/geolocation';
import {
  MapPin,
  Navigation,
  ShieldCheck,
  Star,
  Clock,
  Radio,
  Sparkles,
  Zap,
  ArrowRight,
  Crosshair,
  LocateFixed,
  Layers,
  ChevronRight,
} from 'lucide-react';

interface LiveRadarMapProps {
  interactive?: boolean;
  filterRadiusKm?: number;
  highlightTechId?: string;
  isSimulatingEnRoute?: boolean;
  className?: string;
}

export const LiveRadarMap: React.FC<LiveRadarMapProps> = ({
  interactive = true,
  filterRadiusKm: initialRadius = 5,
  highlightTechId,
  isSimulatingEnRoute = false,
  className = '',
}) => {
  const { state, navigate, sendJobOffer, switchRole } = useAppState();
  const { location, detectLiveLocation } = useLiveLocation();

  const [radiusKm, setRadiusKm] = useState<number>(initialRadius);
  const [selectedTech, setSelectedTech] = useState<SkillPerson | null>(null);
  const [enRouteProgress, setEnRouteProgress] = useState(0.2); // 0 to 1

  const allTechnicians = Object.values(state.skillPersons);

  // Compute distance from user's current GPS coordinates
  const techniciansWithDistance = allTechnicians.map((tech) => {
    const dist = calculateHaversineDistance(
      location.latitude,
      location.longitude,
      tech.serviceArea.latitude,
      tech.serviceArea.longitude
    );
    const eta = estimateTravelTimeMinutes(dist);
    return {
      ...tech,
      calculatedDistanceKm: dist,
      etaMinutes: eta,
    };
  });

  const withinRadius = techniciansWithDistance.filter(
    (t) => t.calculatedDistanceKm <= radiusKm
  );

  // En route animation simulation
  useEffect(() => {
    if (!isSimulatingEnRoute) return;
    const interval = setInterval(() => {
      setEnRouteProgress((prev) => {
        if (prev >= 0.95) return 0.95;
        return prev + 0.05;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [isSimulatingEnRoute]);

  // Center coordinate mapping (User at center 50%, 50%)
  const getCoordinatesPercentage = (techLat: number, techLng: number) => {
    // Scaling based on active radius in degrees (~0.01 deg per km approx)
    const degRange = (radiusKm * 1.4) / 111; // 1 deg ~= 111 km
    const dLat = techLat - location.latitude;
    const dLng = techLng - location.longitude;

    const x = 50 + (dLng / degRange) * 40;
    const y = 50 - (dLat / degRange) * 40; // Invert Y for screen coords

    // Clamp inside viewport
    return {
      x: Math.max(8, Math.min(92, x)),
      y: Math.max(8, Math.min(92, y)),
    };
  };

  const activeHighlight = highlightTechId
    ? techniciansWithDistance.find((t) => t.id === highlightTechId)
    : selectedTech || techniciansWithDistance[0];

  return (
    <div
      className={`relative bg-[#0B132B] text-white rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden ${className}`}
    >
      {/* Top Header Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-600/30 border border-blue-500/50 flex items-center justify-center text-blue-400">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-sm sm:text-base text-white tracking-wide">
                Live Hyperlocal GPS Radar
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                {withinRadius.length} Online Nearby
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate max-w-xs sm:max-w-md">
              📍 {location.addressName}
            </p>
          </div>
        </div>

        {/* GPS Action & Radius Pill Selector */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Radius selector */}
          <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700 text-xs">
            <span className="text-slate-400 text-[10px] uppercase font-bold px-2">Radius:</span>
            {[1, 3, 5, 10].map((r) => (
              <button
                key={r}
                onClick={() => setRadiusKm(r)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  radiusKm === r
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {r} km
              </button>
            ))}
          </div>

          {/* Detect Live GPS Button */}
          <button
            onClick={detectLiveLocation}
            disabled={location.isDetecting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            <LocateFixed className={`w-3.5 h-3.5 ${location.isDetecting ? 'animate-spin' : ''}`} />
            <span>{location.isDetecting ? 'Detecting...' : 'Detect GPS'}</span>
          </button>
        </div>
      </div>

      {/* Radar Map Canvas Area */}
      <div className="relative w-full h-80 sm:h-96 radar-dark-grid overflow-hidden select-none">
        {/* Animated 360 Conic Radar Sweep */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40 animate-radarSweep"
          style={{
            background:
              'conic-gradient(from 0deg at 50% 50%, rgba(37, 99, 235, 0) 0deg, rgba(37, 99, 235, 0.4) 60deg, transparent 60.1deg)',
          }}
        />

        {/* Concentric Distance Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-24 h-24 rounded-full border border-blue-500/20" />
          <div className="absolute w-48 h-48 rounded-full border border-blue-500/20" />
          <div className="absolute w-72 h-72 rounded-full border border-blue-500/15 border-dashed" />
          <div className="absolute w-96 h-96 rounded-full border border-blue-500/10" />

          {/* Coordinate Crosshairs */}
          <div className="absolute w-full h-[1px] bg-slate-800/80" />
          <div className="absolute h-full w-[1px] bg-slate-800/80" />
        </div>

        {/* User Central Doorstep Position (50%, 50%) */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center group cursor-pointer"
          title={`You: ${location.addressName}`}
        >
          <div className="relative">
            <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white shadow-lg animate-pulseBeacon flex items-center justify-center text-white text-[10px] font-black">
              🏠
            </div>
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-blue-900/90 border border-blue-400/40 text-[9px] font-bold text-blue-200 shadow-md">
              You (Doorstep)
            </span>
          </div>
        </div>

        {/* Plot Nearby Technicians */}
        {withinRadius.map((tech) => {
          const coords = getCoordinatesPercentage(
            tech.serviceArea.latitude,
            tech.serviceArea.longitude
          );
          const isSelected = activeHighlight?.id === tech.id;

          return (
            <div
              key={tech.id}
              onClick={() => setSelectedTech(tech)}
              style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-300 cursor-pointer group`}
            >
              <div className="relative flex flex-col items-center">
                {/* Ping aura if selected */}
                {isSelected && (
                  <span className="absolute -inset-2 rounded-full bg-emerald-400/30 animate-ping" />
                )}

                {/* Marker Dot */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs shadow-xl transition-transform ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 scale-110 ring-4 ring-emerald-400/50'
                      : 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-600 hover:scale-105'
                  }`}
                >
                  <span className="text-[11px] font-black">{tech.avatar || 'SP'}</span>
                </div>

                {/* Tech Label Tooltip */}
                <div
                  className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap shadow-md transition-opacity ${
                    isSelected
                      ? 'bg-emerald-950 text-emerald-200 border border-emerald-500/40'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-700'
                  }`}
                >
                  {tech.name.split(' ')[0]} • {tech.calculatedDistanceKm.toFixed(1)} km
                </div>
              </div>
            </div>
          );
        })}

        {/* En-Route Live Travel Indicator if Simulating */}
        {isSimulatingEnRoute && activeHighlight && (
          (() => {
            const startCoords = getCoordinatesPercentage(
              activeHighlight.serviceArea.latitude,
              activeHighlight.serviceArea.longitude
            );
            const currentX = startCoords.x + (50 - startCoords.x) * enRouteProgress;
            const currentY = startCoords.y + (50 - startCoords.y) * enRouteProgress;

            return (
              <>
                {/* Path line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                  <line
                    x1={`${startCoords.x}%`}
                    y1={`${startCoords.y}%`}
                    x2="50%"
                    y2="50%"
                    stroke="#10B981"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="opacity-70"
                  />
                </svg>

                {/* Moving Bike/Technician Icon */}
                <div
                  style={{ left: `${currentX}%`, top: `${currentY}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-1000 ease-linear"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white shadow-xl flex items-center justify-center text-slate-950 text-xs animate-bounce">
                    🛵
                  </div>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 text-[9px] font-bold border border-emerald-500/40">
                    En Route ({Math.round((1 - enRouteProgress) * activeHighlight.etaMinutes)} min)
                  </span>
                </div>
              </>
            );
          })()
        )}
      </div>

      {/* Bottom Selected Technician Quick Info Dock */}
      {interactive && activeHighlight && (
        <div className="p-4 sm:p-5 bg-slate-900/95 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-lg font-black text-white">
              {activeHighlight.avatar || 'SP'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-white text-sm sm:text-base">
                  {activeHighlight.name}
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {activeHighlight.skills[0]?.name || 'Computer & Laptop Repair'} • {activeHighlight.averageRating} ★ ({activeHighlight.totalReviews} reviews)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 self-stretch sm:self-auto justify-between sm:justify-end">
            <div className="text-left sm:text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Proximity / ETA</span>
              <span className="text-sm font-extrabold text-emerald-400">
                {activeHighlight.calculatedDistanceKm.toFixed(1)} km (~{activeHighlight.etaMinutes} mins)
              </span>
            </div>

            <button
              onClick={() => {
                switchRole('customer');
                navigate(`/customer/technician/${activeHighlight.id}`);
              }}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-all"
            >
              <span>View Profile</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
