import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { useLiveLocation } from '../../utils/geolocation';
import { Logo } from './Logo';
import {
  Menu,
  X,
  PlusCircle,
  Briefcase,
  Layers,
  HelpCircle,
  Building,
  UserCheck,
  MapPin,
  Clock,
  Sparkles,
  Radio,
  LocateFixed,
} from 'lucide-react';

export const Header: React.FC = () => {
  const { currentRoute, navigate, switchRole, state } = useAppState();
  const { location, detectLiveLocation } = useLiveLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Services', route: '/services' },
    { label: 'How It Works', route: '/how-it-works' },
    { label: 'Live GPS Radar', route: '/live-radar' },
    { label: 'For Technicians', route: '/become-a-skill-person' },
    { label: 'For Organizations', route: '/join-organization' },
  ];

  const handleNav = (route: string) => {
    navigate(route);
    setMobileOpen(false);
  };

  const activeJob = state.activeJobId ? state.jobs[state.activeJobId] : undefined;

  return (
    <header
      id="main-header"
      className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Live GPS Location Tag */}
          <div className="flex items-center gap-3">
            <button
              id="header-logo-btn"
              onClick={() => handleNav('/')}
              className="text-left focus:outline-none"
            >
              <Logo size="md" />
            </button>

            {/* Live GPS Pill */}
            <button
              onClick={detectLiveLocation}
              title="Click to detect your live GPS location"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                location.isRealGPS
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              <LocateFixed
                className={`w-3.5 h-3.5 ${
                  location.isDetecting
                    ? 'animate-spin text-blue-600'
                    : location.isRealGPS
                    ? 'text-emerald-600'
                    : 'text-blue-600'
                }`}
              />
              <span className="truncate max-w-[130px] md:max-w-[180px]">
                {location.isDetecting
                  ? 'Detecting GPS...'
                  : location.isRealGPS
                  ? `Live: ${location.city}`
                  : 'Nagpur, MH'}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <button
                  key={link.route}
                  id={`nav-link-${link.route.replace(/\//g, '')}`}
                  onClick={() => handleNav(link.route)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#2563EB] bg-blue-50/80 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* Quick role dashboard link */}
            <button
              onClick={() => {
                if (state.currentRole === 'customer') handleNav('/customer/dashboard');
                else if (state.currentRole === 'skillperson') handleNav('/skillperson/dashboard');
                else if (state.currentRole === 'organization') handleNav('/organization/dashboard');
                else handleNav('/admin/verification');
              }}
              className="ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>My Portal</span>
            </button>
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            {activeJob && activeJob.status !== 'rated' && (
              <button
                id="active-job-indicator"
                onClick={() => {
                  switchRole('customer');
                  handleNav(`/customer/job/${activeJob.id}`);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium hover:bg-amber-100 transition-colors animate-pulse"
              >
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Active Job ({activeJob.status.replace(/_/g, ' ')})</span>
              </button>
            )}

            <button
              id="header-request-btn"
              onClick={() => {
                switchRole('customer');
                handleNav('/customer/request');
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-sm hover:shadow transition-all duration-150 active:scale-[0.98]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Request a Service</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-request-btn"
              onClick={() => {
                switchRole('customer');
                handleNav('/customer/request');
              }}
              className="px-3 py-1.5 rounded-lg bg-[#2563EB] text-white font-medium text-xs"
            >
              Request
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn"
        >
          <div className="flex items-center justify-between py-2 border-b border-slate-100 text-xs text-slate-500 font-medium">
            <span>Location: {location.addressName}</span>
            <button
              onClick={detectLiveLocation}
              className="text-blue-600 font-bold flex items-center gap-1"
            >
              <LocateFixed className="w-3.5 h-3.5" /> Detect
            </button>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.route}
              onClick={() => handleNav(link.route)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {link.label}
            </button>
          ))}

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                switchRole('customer');
                handleNav('/customer/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-lg text-left text-sm font-medium bg-blue-50 text-blue-700"
            >
              Customer Dashboard (Priya)
            </button>
            <button
              onClick={() => {
                switchRole('skillperson');
                handleNav('/skillperson/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-lg text-left text-sm font-medium bg-emerald-50 text-emerald-700"
            >
              Skill Person Hub (Ravi Kumar)
            </button>
            <button
              onClick={() => {
                switchRole('organization');
                handleNav('/organization/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-lg text-left text-sm font-medium bg-purple-50 text-purple-700"
            >
              Organization Desk (ABC Services)
            </button>
            <button
              onClick={() => {
                switchRole('admin');
                handleNav('/admin/verification');
              }}
              className="w-full py-2.5 px-3 rounded-lg text-left text-sm font-medium bg-amber-50 text-amber-800"
            >
              Admin KYC Desk (Verification)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
