import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Users,
  Wrench,
  Building2,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Compass,
} from 'lucide-react';

export const DemoControlBar: React.FC = () => {
  const { state, switchRole, resetDemoData, toggleDemoGuide, navigate } = useAppState();
  const [minimized, setMinimized] = useState(false);

  const roles: {
    id: UserRole;
    label: string;
    sub: string;
    icon: React.ElementType;
    color: string;
  }[] = [
    {
      id: 'customer',
      label: 'Customer (Need)',
      sub: 'Priya Desai',
      icon: Users,
      color: 'hover:bg-blue-50 text-blue-700',
    },
    {
      id: 'skillperson',
      label: 'Skill Person',
      sub: 'Ravi Kumar',
      icon: Wrench,
      color: 'hover:bg-emerald-50 text-emerald-700',
    },
    {
      id: 'organization',
      label: 'Organization',
      sub: 'ABC Computer Services',
      icon: Building2,
      color: 'hover:bg-purple-50 text-purple-700',
    },
    {
      id: 'admin',
      label: 'Admin Desk',
      sub: 'Verification & KYC',
      icon: ShieldCheck,
      color: 'hover:bg-amber-50 text-amber-700',
    },
  ];

  return (
    <div
      id="demo-control-bar"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#102A43]/95 backdrop-blur-md border-t border-slate-700 text-white shadow-2xl transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left: Role indicator & toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded-full border border-blue-400/30 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold uppercase tracking-wider text-[10px]">Active Role:</span>
            <span className="text-white capitalize">{state.currentRole}</span>
          </div>

          <button
            onClick={() => setMinimized(!minimized)}
            className="sm:hidden text-slate-300 hover:text-white p-1"
            title={minimized ? 'Expand Controls' : 'Minimize Controls'}
          >
            {minimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Center: Switch buttons */}
        {!minimized && (
          <div className="flex items-center flex-wrap gap-1.5">
            <span className="text-slate-400 text-[11px] hidden md:inline mr-1">Switch View:</span>
            {roles.map((r) => {
              const Icon = r.icon;
              const isActive = state.currentRole === r.id;
              return (
                <button
                  key={r.id}
                  id={`role-switch-${r.id}`}
                  onClick={() => switchRole(r.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/50 scale-[1.02]'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Right: Walkthrough Helper & Reset */}
        <div className="flex items-center gap-2">
          <button
            id="demo-walkthrough-btn"
            onClick={toggleDemoGuide}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-semibold hover:from-amber-400 hover:to-amber-500 shadow-md shadow-amber-950/20 transition-all text-xs"
          >
            <Compass className="w-3.5 h-3.5 text-slate-950" />
            <span>Interactive Walkthrough</span>
          </button>

          <button
            id="reset-demo-btn"
            onClick={() => {
              if (window.confirm('Reset all demo jobs, reviews, and test state to original seed?')) {
                resetDemoData();
              }
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/60 hover:text-rose-200 text-slate-400 border border-slate-700 transition-colors"
            title="Reset Mock Data"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden lg:inline">Reset State</span>
          </button>
        </div>
      </div>
    </div>
  );
};
