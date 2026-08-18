import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import {
  getStatusBadgeConfig,
  formatCurrency,
  formatDateTime,
  formatDate,
} from '../../utils/formatters';
import {
  Wrench,
  CheckCircle2,
  Clock,
  MapPin,
  FileCheck2,
  DollarSign,
  Star,
  Receipt,
  ArrowLeft,
  Sparkles,
  Phone,
  ShieldCheck,
  Send,
} from 'lucide-react';

interface SkillPersonJobDetailsPageProps {
  jobId?: string;
}

export const SkillPersonJobDetailsPage: React.FC<SkillPersonJobDetailsPageProps> = ({ jobId }) => {
  const {
    state,
    getJobById,
    acceptJob,
    simulateArrival,
    submitDiagnosisAndQuote,
    processDemoPayment,
    switchRole,
    navigate,
  } = useAppState();

  const currentJobId = jobId || state.activeJobId || Object.keys(state.jobs)[0] || 'job-default';
  const job = getJobById(currentJobId) || state.jobs[currentJobId];

  // Diagnosis and Quote Form state
  const [diagnosis, setDiagnosis] = useState(
    'Battery is degraded and fails to hold charge. Motherboard circuit and charging IC tested normal. OEM replacement battery required.'
  );
  const [serviceCharge, setServiceCharge] = useState(500);
  const [partsCharge, setPartsCharge] = useState(2000);
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  if (!job) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Job Not Found</h2>
        <p className="text-xs text-slate-500">The requested job does not exist or has expired.</p>
        <button
          onClick={() => navigate('/skillperson/dashboard')}
          className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const badge = getStatusBadgeConfig(job.status);
  const customer = state.needPersons[job.customerId];
  const totalQuote = serviceCharge + partsCharge;

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitDiagnosisAndQuote(job.id, diagnosis, {
      serviceCharge,
      parts: partsCharge,
      tax: 0,
    });
    setShowQuoteModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top navigation */}
      <button
        onClick={() => navigate('/skillperson/dashboard')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Skill Person Dashboard</span>
      </button>

      {/* Header Banner */}
      <div className="bg-[#102A43] text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-900/60 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
              Technician Workspace
            </span>
            <span className="text-xs text-slate-300 font-mono">Job #{job.id}</span>
          </div>
          <h1 className="text-2xl font-extrabold">{job.requestDetails.problemType}</h1>
          <p className="text-xs text-slate-300">
            Category: {job.requestDetails.categoryName} • Customer: {customer?.name || 'Priya Desai'}
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border ${badge.bg} ${badge.text} ${badge.border}`}
          >
            {badge.label}
          </span>
          <button
            onClick={() => {
              switchRole('customer');
              navigate(`/customer/job/${job.id}`);
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700"
          >
            Switch to Customer View
          </button>
        </div>
      </div>

      {/* Main Grid: Details + Technician Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols: Request Details, Diagnosis, Financials */}
        <div className="md:col-span-2 space-y-6">
          {/* Customer & Issue Summary */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
              Customer & Location Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-slate-400 text-[10px] block">Customer Name:</span>
                <span className="font-bold text-slate-900">{customer?.name || 'Priya Desai'}</span>
                <p className="text-slate-500">{customer?.phone || '+91 98765 43210'}</p>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 text-[10px] block">Doorstep Address:</span>
                <span className="font-semibold text-slate-800 leading-relaxed block">
                  {job.requestDetails.locationAddress.street}
                </span>
                <span className="text-blue-600 font-medium">📍 Nagpur (Dharampeth ~1.8 km)</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-1">
              <span className="text-slate-400 text-[10px] block">Problem Description Reported:</span>
              <p className="text-slate-700 font-medium bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                “{job.requestDetails.problemDescription}”
              </p>
            </div>
          </div>

          {/* DIAGNOSIS & QUOTE SUBMITTED STATUS */}
          {job.diagnosis ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm">Diagnosis & Quote Record</h3>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                  Submitted to Customer
                </span>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] block mb-1">Your Diagnosis Note:</span>
                <p className="p-3 bg-slate-50 rounded-xl border border-slate-100 font-medium text-slate-800">
                  “{job.diagnosis}”
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Labour / Diagnosis Fee:</span>
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(job.quotedAmountBreakdown?.serviceCharge || 500)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Parts Cost (OEM Battery):</span>
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(job.quotedAmountBreakdown?.parts || 2000)}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>Total Quoted Amount:</span>
                  <span className="text-emerald-700 text-base">
                    {formatCurrency(job.quotedAmount || 2500)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-blue-50/70 rounded-3xl border border-blue-200 p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Diagnosis & Quote Not Yet Submitted</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Once you arrive at the customer address in Dharampeth, run hardware tests and submit the itemized quote below.
              </p>
              <button
                id="tech-open-diagnosis-btn"
                onClick={() => setShowQuoteModal(true)}
                className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-md"
              >
                Open Diagnosis & Quote Form
              </button>
            </div>
          )}

          {/* NET PAYOUT BREAKDOWN (When completed) */}
          {(job.status === 'completed' || job.status === 'rated') && (
            <div className="bg-emerald-900 text-white rounded-3xl p-6 shadow-md space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-white text-sm">Technician Earnings Breakdown</h3>
                </div>
                <span className="text-emerald-300 font-semibold text-[11px]">Paid via Demo Card</span>
              </div>

              <div className="space-y-2 text-emerald-100">
                <div className="flex justify-between">
                  <span>Gross Job Amount:</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(job.quotedAmount || 2500)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Fix Right Platform Fee (10%):</span>
                  <span className="text-emerald-300 font-semibold">
                    - {formatCurrency(Math.round((job.quotedAmount || 2500) * 0.1))}
                  </span>
                </div>
                <div className="border-t border-emerald-800 pt-2 flex justify-between text-base font-black text-white">
                  <span>Net Payout to Ravi Kumar (90%):</span>
                  <span className="text-emerald-300 text-lg">
                    {formatCurrency(Math.round((job.quotedAmount || 2500) * 0.9))}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Customer Review Display */}
          {job.review && (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900">Customer Rating Received</h4>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: job.review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-slate-600 italic leading-relaxed">“{job.review.comment}”</p>
              <p className="text-[10px] text-slate-400 pt-1">
                — {job.review.authorName} on {formatDate(job.review.createdAt)}
              </p>
            </div>
          )}
        </div>

        {/* Right 1 Col: Stage Control Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 text-xs">
            <h3 className="font-bold uppercase tracking-wider text-slate-800 text-xs">
              Technician Workflow Action
            </h3>

            {job.status === 'awaiting_response' && (
              <div className="space-y-3">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed">
                  Incoming job request from {customer?.name || 'Priya Desai'} in Dharampeth.
                </div>
                <button
                  id="tech-accept-job-btn"
                  onClick={() => acceptJob(job.id)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Accept Job Offer</span>
                </button>
              </div>
            )}

            {job.status === 'accepted' && (
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 leading-relaxed">
                  You accepted the job. When you reach the customer's address in Dharampeth, mark as arrived.
                </div>
                <button
                  id="tech-mark-arrived-btn"
                  onClick={() => simulateArrival(job.id)}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Mark Arrived at Location</span>
                </button>
              </div>
            )}

            {job.status === 'in_progress' && (
              <div className="space-y-3">
                <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-xl text-cyan-900 leading-relaxed">
                  Inspection in progress. Inspect hardware and submit quote.
                </div>
                <button
                  onClick={() => setShowQuoteModal(true)}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Diagnosis & Quote</span>
                </button>
              </div>
            )}

            {job.status === 'quote_received' && (
              <div className="space-y-2">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-medium">
                  Quote for ₹{job.quotedAmount} submitted. Waiting for customer approval in-app.
                </div>
                <button
                  onClick={() => {
                    switchRole('customer');
                    navigate(`/customer/job/${job.id}`);
                  }}
                  className="w-full py-2 rounded-xl bg-slate-100 text-slate-800 font-semibold text-xs"
                >
                  Switch to Customer & Approve
                </button>
              </div>
            )}

            {job.status === 'quote_approved' && (
              <div className="space-y-3">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 leading-relaxed">
                  ✓ Customer approved the ₹{job.quotedAmount} quote. Repair is ready for completion.
                </div>
                <button
                  id="tech-complete-service-btn"
                  onClick={() => processDemoPayment(job.id, '4242')}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Complete Service & Collect Payment</span>
                </button>
              </div>
            )}

            {(job.status === 'completed' || job.status === 'rated') && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-semibold">
                ✓ Service concluded. ₹{Math.round((job.quotedAmount || 2500) * 0.9)} credited to wallet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DIAGNOSIS & QUOTE SUBMISSION MODAL */}
      {showQuoteModal && (
        <div
          id="diagnosis-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 text-slate-900">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold">Submit Doorstep Diagnosis & Quote</h3>
                <p className="text-[11px] text-slate-500">Customer must approve before repair</p>
              </div>
            </div>

            <form onSubmit={handleQuoteSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Physical Diagnosis Findings
                </label>
                <textarea
                  rows={3}
                  required
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-xs focus:bg-white focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Labour & Diagnosis (₹)
                  </label>
                  <input
                    type="number"
                    value={serviceCharge}
                    onChange={(e) => setServiceCharge(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 text-sm font-bold focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Parts Cost (₹)
                  </label>
                  <input
                    type="number"
                    value={partsCharge}
                    onChange={(e) => setPartsCharge(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 text-sm font-bold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-purple-50 rounded-2xl border border-purple-100 flex items-center justify-between text-xs font-bold text-purple-900">
                <span>Total Customer Quote:</span>
                <span className="text-base text-purple-950 font-black">
                  {formatCurrency(totalQuote)}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowQuoteModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  id="submit-quote-btn"
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Quote (₹{totalQuote})</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
