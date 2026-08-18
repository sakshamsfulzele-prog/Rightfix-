import React from 'react';
import { useAppState } from '../../context/AppContext';
import {
  Compass,
  X,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  ShieldCheck,
  CreditCard,
  Star,
  Users,
  Building2,
} from 'lucide-react';

export const DemoWalkthroughModal: React.FC = () => {
  const { state, toggleDemoGuide, switchRole, navigate, acceptJob, simulateArrival, submitDiagnosisAndQuote, approveQuote, processDemoPayment, submitReview } = useAppState();

  if (!state.ui.showDemoGuide) return null;

  const activeJob = state.activeJobId ? state.jobs[state.activeJobId] : undefined;
  const activeStatus = activeJob?.status;

  const steps = [
    {
      id: 1,
      title: 'Step 1: Customer creates Laptop Request',
      role: 'customer',
      desc: 'Priya Desai requests Laptop Repair (Laptop not starting in Dharampeth, Nagpur).',
      actionLabel: 'Go to Request Wizard',
      action: () => {
        switchRole('customer');
        navigate('/customer/request');
        toggleDemoGuide();
      },
      isDone: !!state.activeRequestId || !!state.activeJobId,
    },
    {
      id: 2,
      title: 'Step 2: Hyperlocal Matching Engine',
      role: 'customer',
      desc: 'Local scoring algorithm evaluates Skill (40%), Distance (25%), Availability, Rating, and History.',
      actionLabel: 'View Matched Technicians',
      action: () => {
        switchRole('customer');
        navigate('/customer/matches');
        toggleDemoGuide();
      },
      isDone: !!state.activeJobId,
    },
    {
      id: 3,
      title: 'Step 3: Skill Person Accepts Job',
      role: 'skillperson',
      desc: 'Switch to Ravi Kumar (4.8★ Expert). View incoming request and click Accept.',
      actionLabel: 'Switch & Open Technician Job',
      action: () => {
        switchRole('skillperson');
        if (state.activeJobId) {
          acceptJob(state.activeJobId);
          navigate(`/skillperson/job/${state.activeJobId}`);
        } else {
          navigate('/skillperson/dashboard');
        }
        toggleDemoGuide();
      },
      isDone: activeStatus === 'accepted' || activeStatus === 'in_progress' || activeStatus === 'quote_received' || activeStatus === 'quote_approved' || activeStatus === 'completed' || activeStatus === 'rated',
    },
    {
      id: 4,
      title: 'Step 4: Arrival & Diagnosis + Quote Submission',
      role: 'skillperson',
      desc: 'Ravi arrives, inspects battery/motherboard, and submits itemized quote (₹2,500).',
      actionLabel: 'Simulate Diagnosis & Quote',
      action: () => {
        if (state.activeJobId) {
          simulateArrival(state.activeJobId);
          submitDiagnosisAndQuote(state.activeJobId, 'Battery degraded and swelling. Motherboard circuit tested healthy. New OEM battery replacement needed.', {
            serviceCharge: 500,
            parts: 2000,
            tax: 0,
          });
          switchRole('customer');
          navigate(`/customer/job/${state.activeJobId}`);
        } else {
          switchRole('skillperson');
          navigate('/skillperson/dashboard');
        }
        toggleDemoGuide();
      },
      isDone: activeStatus === 'quote_received' || activeStatus === 'quote_approved' || activeStatus === 'completed' || activeStatus === 'rated',
    },
    {
      id: 5,
      title: 'Step 5: Customer Approves & Demo Payment',
      role: 'customer',
      desc: 'Customer approves ₹2,500 quote, completes zero-cost demo payment, gets instant invoice & 6-month warranty.',
      actionLabel: 'Proceed to Payment & Invoice',
      action: () => {
        switchRole('customer');
        if (state.activeJobId) {
          approveQuote(state.activeJobId);
          processDemoPayment(state.activeJobId, '4242');
          navigate(`/customer/job/${state.activeJobId}`);
        }
        toggleDemoGuide();
      },
      isDone: activeStatus === 'completed' || activeStatus === 'rated',
    },
    {
      id: 6,
      title: 'Step 6: Customer 5-Star Rating & Review',
      role: 'customer',
      desc: 'Customer rates service and writes review. Score instantly updates Ravi Kumar’s profile.',
      actionLabel: 'Submit 5★ Rating',
      action: () => {
        if (state.activeJobId) {
          submitReview(state.activeJobId, 5, 'Super prompt service! Fixed the battery on site and verified everything in front of me.');
          navigate(`/customer/job/${state.activeJobId}`);
        }
        toggleDemoGuide();
      },
      isDone: activeStatus === 'rated',
    },
    {
      id: 7,
      title: 'Step 7: Organization Workforce Assignment',
      role: 'organization',
      desc: 'ABC Computer Services manages 5 technicians, tracks performance analytics, and assigns jobs.',
      actionLabel: 'Open Organization Dashboard',
      action: () => {
        switchRole('organization');
        navigate('/organization/workforce');
        toggleDemoGuide();
      },
      isDone: false,
    },
  ];

  return (
    <div
      id="walkthrough-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
    >
      <div
        id="walkthrough-modal"
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden text-slate-900"
      >
        {/* Header */}
        <div className="bg-[#102A43] text-white p-5 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Fix Right Interactive Walkthrough</h3>
              <p className="text-xs text-slate-300">
                Test the complete end-to-end service lifecycle in Nagpur demo mode.
              </p>
            </div>
          </div>
          <button
            onClick={toggleDemoGuide}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close walkthrough"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Steps */}
        <div className="p-6 overflow-y-auto space-y-3.5 divide-y divide-slate-100 flex-1">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`pt-3.5 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl border transition-all ${
                step.isDone
                  ? 'bg-emerald-50/60 border-emerald-200'
                  : 'bg-white border-slate-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {step.isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-500">
                      {step.id}
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase">
                      {step.role}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>

              <button
                onClick={step.action}
                className={`shrink-0 self-end sm:self-center px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  step.isDone
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm'
                }`}
              >
                <span>{step.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between text-xs text-slate-500">
          <span>State is synchronized in real time via localStorage.</span>
          <button
            onClick={toggleDemoGuide}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
