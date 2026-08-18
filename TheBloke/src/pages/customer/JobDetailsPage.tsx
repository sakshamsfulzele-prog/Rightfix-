import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useAppState } from '../../context/AppContext';
import {
  getStatusBadgeConfig,
  formatCurrency,
  formatDateTime,
  formatDate,
} from '../../utils/formatters';
import { LiveRadarMap } from '../../components/common/LiveRadarMap';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  CreditCard,
  Star,
  Download,
  Receipt,
  FileCheck2,
  Laptop,
  MapPin,
  Phone,
  ArrowRight,
  Sparkles,
  RotateCcw,
  Layers,
  Wrench,
  Lock,
  Radio,
} from 'lucide-react';

interface JobDetailsPageProps {
  jobId?: string;
}

export const JobDetailsPage: React.FC<JobDetailsPageProps> = ({ jobId }) => {
  const {
    state,
    getJobById,
    switchRole,
    navigate,
    approveQuote,
    processDemoPayment,
    submitReview,
    acceptJob,
    simulateArrival,
    submitDiagnosisAndQuote,
  } = useAppState();

  const currentJobId = jobId || state.activeJobId || Object.keys(state.jobs)[0] || 'job-default';
  const job = getJobById(currentJobId) || state.jobs[currentJobId];

  // Demo Payment Modal state
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Review Form state
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(5);
  const [reviewComment, setReviewComment] = useState(
    'Ravi Kumar did a fantastic job! Replaced the laptop battery on the spot and verified battery health percentage. Highly professional.'
  );

  if (!job) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">No Active Service Job Found</h2>
        <p className="text-xs text-slate-500">
          You have not dispatched a service request yet.
        </p>
        <button
          onClick={() => {
            switchRole('customer');
            navigate('/customer/request');
          }}
          className="px-6 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-xs"
        >
          Create New Request
        </button>
      </div>
    );
  }

  const tech = job.skillPersonId ? state.skillPersons[job.skillPersonId] : undefined;
  const statusConfig = getStatusBadgeConfig(job.status);

  // 6 Main Lifecycle Milestone Steps
  const timelineMilestones = [
    { label: 'Request Sent', key: 'request_sent', step: 1 },
    { label: 'Technician Accepted', key: 'accepted', step: 2 },
    { label: 'Doorstep Diagnosis', key: 'in_progress', step: 3 },
    { label: 'Quote Approved', key: 'quote_approved', step: 4 },
    { label: 'Service Completed', key: 'completed', step: 5 },
    { label: 'Rated & Closed', key: 'rated', step: 6 },
  ];

  const currentStep = statusConfig.stepIndex;

  const handleConfirmDemoPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    setTimeout(() => {
      processDemoPayment(job.id, '4242');
      setIsProcessingPayment(false);
      setShowPaymentModal(false);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}
    }, 600);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReview(job.id, rating, reviewComment);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {}
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top Banner with Role Switch Helper */}
      <div className="bg-[#102A43] text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 px-2.5 py-0.5 rounded-full border border-blue-400/30">
              Live Job Lifecycle Tracker
            </span>
            <span className="text-xs text-slate-300 font-mono">Job ID: {job.id}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{job.requestDetails.problemType}</h1>
          <p className="text-xs text-slate-300">
            Category: {job.requestDetails.categoryName} • Nagpur ({job.requestDetails.locationAddress.street})
          </p>
        </div>

        {/* Hackathon Role Quick Shortcut */}
        <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700 space-y-2 text-xs w-full md:w-auto">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            Demo State Action Buttons:
          </span>
          <div className="flex flex-wrap gap-2">
            {job.status === 'awaiting_response' && (
              <button
                id="job-accept-as-tech-btn"
                onClick={() => {
                  acceptJob(job.id);
                  switchRole('skillperson');
                  navigate(`/skillperson/job/${job.id}`);
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Accept as Technician</span>
              </button>
            )}

            {(job.status === 'accepted' || job.status === 'in_progress') && (
              <button
                id="job-quote-as-tech-btn"
                onClick={() => {
                  simulateArrival(job.id);
                  submitDiagnosisAndQuote(
                    job.id,
                    'Battery degraded & not holding charge. Motherboard circuits intact. OEM battery replacement recommended.',
                    { serviceCharge: 500, parts: 2000, tax: 0 }
                  );
                }}
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Submit Diagnosis (₹2,500 Quote)</span>
              </button>
            )}

            <button
              onClick={() => switchRole('skillperson')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium text-xs"
            >
              Switch to Skill Person
            </button>
          </div>
        </div>
      </div>

      {/* 6-Milestone Lifecycle Progress Strip */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Lifecycle Progress
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
            {statusConfig.label}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
          {timelineMilestones.map((m) => {
            const isCompleted = m.step <= currentStep;
            return (
              <div
                key={m.key}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-bold'
                    : 'bg-slate-50 border-slate-100 text-slate-400 font-medium'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full mx-auto mb-1.5 flex items-center justify-center text-[10px] font-bold ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : m.step}
                </div>
                <span className="text-[11px] block leading-tight">{m.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live GPS Radar En-Route Tracker (When technician is accepted or in progress) */}
      {(job.status === 'accepted' || job.status === 'in_progress') && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
              <h3 className="text-sm font-bold text-slate-900">Live GPS Doorstep Tracking</h3>
            </div>
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Technician En Route (~1.8 km)
            </span>
          </div>
          <LiveRadarMap
            interactive={false}
            highlightTechId={job.skillPersonId}
            isSimulatingEnRoute={true}
          />
        </div>
      )}

      {/* Main Details and Contextual Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols: Details, Diagnosis, Invoice */}
        <div className="md:col-span-2 space-y-6">
          {/* Technician Details Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                  {tech?.avatar || 'RK'}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{tech?.name || 'Ravi Kumar'}</h3>
                  <span className="text-xs text-slate-500">
                    {tech?.skills[0]?.name || 'Laptop Repair Specialist'} (
                    {tech?.skills[0]?.level || 'Expert'})
                  </span>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>{tech?.phone || '+91 91234 56789'}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>Nagpur Central (~1.8 km)</span>
              </div>
            </div>

            {/* Safety notice banner */}
            <div className="bg-blue-50/70 p-3 rounded-2xl border border-blue-100 flex items-start gap-2.5 text-xs text-slate-700">
              <Lock className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <p className="text-[11px] leading-relaxed">
                <strong>Safety Notice:</strong> Never share your Windows or system passwords. Review the physical diagnosis and approve the quote before authorizing hardware work.
              </p>
            </div>
          </div>

          {/* DIAGNOSIS & QUOTE CARD (When quote is received or approved) */}
          {job.diagnosis && (
            <div
              id="diagnosis-quote-card"
              className={`rounded-3xl border p-6 shadow-sm space-y-5 transition-all ${
                job.status === 'quote_received'
                  ? 'bg-amber-50/70 border-amber-300 ring-2 ring-amber-400/20'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-amber-700" />
                  <h3 className="font-bold text-slate-900 text-sm">
                    Technician Physical Diagnosis & Itemized Quote
                  </h3>
                </div>
                {job.status === 'quote_received' && (
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 bg-amber-200 text-amber-900 rounded">
                    Action Required
                  </span>
                )}
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">
                    Inspection Findings:
                  </span>
                  <div className="p-3 bg-white rounded-xl border border-slate-200 font-medium text-slate-800 leading-relaxed">
                    “{job.diagnosis}”
                  </div>
                </div>

                {/* Quote Breakdown Table */}
                <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
                  <div className="flex justify-between text-slate-600">
                    <span>Doorstep Diagnosis & Labour:</span>
                    <span className="font-semibold text-slate-900">
                      {formatCurrency(job.quotedAmountBreakdown?.serviceCharge || 500)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Replacement Parts (OEM Battery):</span>
                    <span className="font-semibold text-slate-900">
                      {formatCurrency(job.quotedAmountBreakdown?.parts || 2000)}
                    </span>
                  </div>
                  <div className="border-t border-slate-100 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                    <span>Total Quoted Cost:</span>
                    <span className="text-emerald-700 text-base">
                      {formatCurrency(job.quotedAmount || 2500)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Approve Quote Button */}
              {job.status === 'quote_received' && (
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Review and authorize parts replacement.
                  </span>
                  <button
                    id="approve-quote-btn"
                    onClick={() => approveQuote(job.id)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve Quote (₹{job.quotedAmount || 2500})</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* INVOICE & 6-MONTH WARRANTY CARD (When completed or rated) */}
          {(job.status === 'completed' || job.status === 'rated') && (
            <div
              id="invoice-card"
              className="bg-white rounded-3xl border-2 border-emerald-200 shadow-md p-6 sm:p-8 space-y-6 animate-fadeIn"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Official Tax Invoice & Receipt
                    </span>
                    <h3 className="font-mono font-bold text-slate-900 text-base">
                      {job.invoiceNumber || 'KS-NGP-2026-8941'}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() =>
                    alert('Demo Invoice downloaded: ' + (job.invoiceNumber || 'KS-NGP-2026-8941'))
                  }
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs flex items-center gap-1.5 self-start sm:self-center"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Receipt</span>
                </button>
              </div>

              {/* Warranty Badge Strip */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-emerald-900">
                <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold block">
                    {job.warrantyPeriod || '6 Months Official Fix Right Hardware Warranty'}
                  </span>
                  <p className="text-[11px] text-emerald-800 opacity-90 mt-0.5">
                    Covers replacement battery failure, short circuits, and workmanship across all Nagpur partner centers.
                  </p>
                </div>
              </div>

              {/* Invoice Breakdown */}
              <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                <div className="flex justify-between text-slate-600">
                  <span>Customer:</span>
                  <span className="font-semibold text-slate-900">Priya Desai (Nagpur)</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Certified Technician:</span>
                  <span className="font-semibold text-slate-900">{tech?.name || 'Ravi Kumar'}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Completed & Paid At:</span>
                  <span className="font-semibold text-slate-900">{formatDateTime(job.completedAt)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Payment Method:</span>
                  <span className="font-semibold text-slate-900">
                    {job.paymentDetails?.method || 'Demo Card Ending 4242'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                  <span>Total Amount Paid:</span>
                  <span className="text-emerald-700 text-base">
                    {formatCurrency(job.paymentDetails?.amount || 2500)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* RATING & REVIEW FORM */}
          {job.status === 'completed' && (
            <div id="review-form-card" className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm">
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                  Verified Customer Feedback
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">How was your service with {tech?.name}?</h3>
                <p className="text-xs text-slate-500">Your review helps maintain transparency in the Nagpur technician directory.</p>
              </div>

              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">Rating (1 to 5 Stars)</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(rating)}
                        className="p-1 text-slate-300 hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= (hoverRating || rating)
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 font-bold text-slate-800 text-sm">{rating} / 5 Stars</span>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">Write Review Comments</label>
                  <textarea
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-slate-800 text-xs focus:bg-white focus:outline-none focus:border-blue-600"
                  />
                </div>

                <button
                  id="submit-review-btn"
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-md"
                >
                  Submit Verified Review
                </button>
              </form>
            </div>
          )}

          {/* LOCKED REVIEW (When rated) */}
          {job.status === 'rated' && job.review && (
            <div id="locked-review-card" className="bg-slate-50 rounded-3xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-xs">Your Public Verified Review</span>
                  <span className="text-[10px] text-slate-400">• Locked</span>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: job.review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-700 italic">“{job.review.comment}”</p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/customer/request')}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  Request Similar Service
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right 1 Col: Status Action Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Current Stage Action
            </h3>

            {job.status === 'awaiting_response' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed">
                  ⏳ Request dispatched to {tech?.name || 'technician'}. Awaiting confirmation.
                </div>
                <button
                  onClick={() => {
                    acceptJob(job.id);
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Simulate Technician Acceptance</span>
                </button>
              </div>
            )}

            {job.status === 'accepted' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 leading-relaxed">
                  ✓ {tech?.name} has accepted your request and is heading to your address.
                </div>
                <button
                  id="simulate-arrival-btn"
                  onClick={() => simulateArrival(job.id)}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Mark Technician Arrived</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {job.status === 'in_progress' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-xl text-cyan-900 leading-relaxed">
                  🔍 Technician is inspecting motherboard and power circuitry.
                </div>
                <button
                  onClick={() =>
                    submitDiagnosisAndQuote(
                      job.id,
                      'Battery swelling detected. Motherboard power IC OK. Replacement battery required.',
                      { serviceCharge: 500, parts: 2000, tax: 0 }
                    )
                  }
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Submit Diagnosis & Quote</span>
                </button>
              </div>
            )}

            {job.status === 'quote_received' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 leading-relaxed">
                  ⚠️ Review the physical diagnosis & parts quote in the center panel to proceed.
                </div>
                <button
                  onClick={() => approveQuote(job.id)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                >
                  Approve Quote (₹{job.quotedAmount || 2500})
                </button>
              </div>
            )}

            {job.status === 'quote_approved' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 leading-relaxed">
                  ✓ Quote approved. Repair work completed. Ready for demo settlement.
                </div>
                <button
                  id="proceed-payment-btn"
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-3 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-extrabold text-xs shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Proceed to Demo Payment (₹{job.quotedAmount || 2500})</span>
                </button>
              </div>
            )}

            {(job.status === 'completed' || job.status === 'rated') && (
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-medium">
                  ✓ Job fully completed, verified, and settled.
                </div>
              </div>
            )}
          </div>

          {/* Service Request Summary info */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Request Details
            </h4>
            <div className="space-y-2 text-slate-600">
              <div>
                <span className="text-slate-400 block text-[10px]">Location:</span>
                <span className="font-medium text-slate-800">
                  {job.requestDetails.locationAddress.street}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Urgency:</span>
                <span className="font-bold text-blue-700 uppercase">
                  {job.requestDetails.urgency}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Problem Notes:</span>
                <span className="text-slate-700">{job.requestDetails.problemDescription}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DEMO PAYMENT MODAL */}
      {showPaymentModal && (
        <div
          id="demo-payment-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-6 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold">Demo Payment Gateway</h3>
                  <p className="text-[11px] text-slate-500">Zero real money charged</p>
                </div>
              </div>
              <span className="text-lg font-black text-emerald-700">
                {formatCurrency(job.quotedAmount || 2500)}
              </span>
            </div>

            <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs text-amber-900">
              <span className="font-bold block">Prototype Notice:</span>
              <p className="text-[11px] mt-0.5">
                This is an interactive simulation for prototype review. Click "Confirm Demo Payment" to generate the invoice and 6-month warranty.
              </p>
            </div>

            <form onSubmit={handleConfirmDemoPayment} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Simulated Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-mono text-slate-800 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 font-mono text-slate-800 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">CVV (Mock)</label>
                  <input
                    type="password"
                    value="999"
                    disabled
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2.5 font-mono text-slate-500 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  id="confirm-demo-payment-btn"
                  type="submit"
                  disabled={isProcessingPayment}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                >
                  {isProcessingPayment ? 'Authorizing Demo...' : 'Confirm Demo Payment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
