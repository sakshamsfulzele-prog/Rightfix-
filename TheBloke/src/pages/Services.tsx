import React from 'react';
import { useAppState } from '../context/AppContext';
import { SERVICES_LIST } from '../utils/mockData';
import {
  Laptop,
  Zap,
  Droplet,
  Wind,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { navigate, switchRole } = useAppState();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return <Laptop className="w-7 h-7 text-blue-600" />;
      case 'Zap':
        return <Zap className="w-7 h-7 text-amber-500" />;
      case 'Droplet':
        return <Droplet className="w-7 h-7 text-sky-500" />;
      case 'Wind':
        return <Wind className="w-7 h-7 text-teal-500" />;
      case 'Wrench':
        return <Wrench className="w-7 h-7 text-purple-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-emerald-500" />;
      default:
        return <Wrench className="w-7 h-7 text-blue-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
          Nagpur Services Directory
        </span>
        <h1 className="text-3xl font-extrabold text-[#102A43]">Hyperlocal Services</h1>
        <p className="text-sm text-slate-600">
          Explore specialized services. Computer and laptop repair is currently live for pilot in Nagpur.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_LIST.map((service) => {
          const isActive = service.status === 'active';
          return (
            <div
              key={service.id}
              className={`bg-white rounded-2xl border p-6 flex flex-col justify-between space-y-5 transition-all ${
                isActive
                  ? 'border-blue-300 shadow-md ring-2 ring-blue-600/10'
                  : 'border-slate-200 opacity-85 hover:opacity-100'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                    {getIcon(service.icon)}
                  </div>
                  {isActive ? (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Live in Nagpur
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                      Coming Soon
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">{service.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{service.description}</p>
                </div>

                {service.categoryProblems && (
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block">
                      Common Issues Handled:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.categoryProblems.slice(0, 5).map((prob, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                        >
                          {prob}
                        </span>
                      ))}
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium">
                        +{service.categoryProblems.length - 5} more
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {isActive ? (
                <button
                  onClick={() => {
                    switchRole('customer');
                    navigate('/customer/request');
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <span>Book Technician Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  disabled
                  className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 font-medium text-xs cursor-not-allowed text-center"
                >
                  Notify When Available in Nagpur
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
