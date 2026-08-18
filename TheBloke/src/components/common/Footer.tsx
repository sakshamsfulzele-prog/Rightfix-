import React from 'react';
import { useAppState } from '../../context/AppContext';
import { Logo } from './Logo';
import { ShieldCheck, MapPin, CheckCircle, Info, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate, switchRole, resetDemoData } = useAppState();

  return (
    <footer id="main-footer" className="bg-[#102A43] text-slate-300 pt-12 pb-24 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800 text-sm">
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="bg-white/10 p-2 rounded-xl inline-block">
              <Logo size="md" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Where Every Need Meets the Right Skill. A hyperlocal skill-to-need marketplace connecting verified technicians and customers in Nagpur.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span>Dharampeth • Ramdaspeth • Sadar • Nagpur</span>
            </div>
          </div>

          {/* Col 2: Customer Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">For Customers</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    switchRole('customer');
                    navigate('/customer/request');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Request Laptop Repair
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    switchRole('customer');
                    navigate('/customer/dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Customer Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    switchRole('customer');
                    navigate('/customer/history');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Service History & Invoices
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/how-it-works')} className="hover:text-white transition-colors">
                  How Matching Works
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Technicians & Organizations */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">For Workers & Orgs</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    switchRole('skillperson');
                    navigate('/skillperson/dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Skill Person Portal (Ravi)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    switchRole('organization');
                    navigate('/organization/dashboard');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Organization Hub (ABC Services)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/become-a-skill-person')} className="hover:text-white transition-colors">
                  Become a Verified Technician
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/join-organization')} className="hover:text-white transition-colors">
                  Join as Service Center
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Prototype Note */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Trust & Verification</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every technician profile on Fix Right is vetted for skill competency, government identity, and trade background.
            </p>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1.5 text-[11px] text-slate-300">
              <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Interactive Prototype Notice</span>
              </div>
              <p className="text-slate-400">
                Payment is simulated (₹0 charged). Distance and verification status are local mock models.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright & reset trigger */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Fix Right. All rights reserved. Made for Nagpur Hyperlocal Services.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                switchRole('admin');
                navigate('/admin/verification');
              }}
              className="text-slate-400 hover:text-slate-200 underline"
            >
              Admin KYC Desk
            </button>
            <span>•</span>
            <button
              onClick={() => {
                if (window.confirm('Reset all demo state to initial seed?')) {
                  resetDemoData();
                }
              }}
              className="text-slate-400 hover:text-amber-300 transition-colors"
            >
              Reset Demo Seed Data
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
