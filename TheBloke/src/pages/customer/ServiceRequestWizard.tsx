import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { NAGPUR_LOCATIONS } from '../../utils/mockData';
import { useLiveLocation } from '../../utils/geolocation';
import {
  Laptop,
  Zap,
  Droplet,
  Wind,
  Wrench,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Clock,
  Upload,
  AlertCircle,
  FileImage,
  Sparkles,
  LocateFixed,
} from 'lucide-react';

export const ServiceRequestWizard: React.FC = () => {
  const { createServiceRequest, navigate } = useAppState();
  const { location, detectLiveLocation } = useLiveLocation();

  const [step, setStep] = useState(1);

  // Form State
  const [categoryId, setCategoryId] = useState('laptop-repair');
  const [categoryName, setCategoryName] = useState('Computer/Laptop Repair');
  const [problemType, setProblemType] = useState('Laptop not starting');
  const [problemDescription, setProblemDescription] = useState(
    "Laptop doesn't turn on. Was working fine, connected to charger but no lights. Suspect battery or motherboard issue."
  );
  const [hasEvidence, setHasEvidence] = useState(true);
  const [mockFiles] = useState<string[]>(['laptop-power-jack-photo.jpg']);
  const [locationArea, setLocationArea] = useState('dharampeth');
  const [streetAddress, setStreetAddress] = useState(
    'Flat 302, Sunrise Apartments, West High Court Rd, Dharampeth'
  );
  const [urgency, setUrgency] = useState<'asap' | '24h' | 'thisweek'>('asap');
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    { id: 'laptop-repair', name: 'Computer/Laptop Repair', icon: Laptop, active: true },
    { id: 'electrical', name: 'Electrical & Wiring', icon: Zap, active: false },
    { id: 'plumbing', name: 'Plumbing & Sanitary', icon: Droplet, active: false },
    { id: 'ac-repair', name: 'AC Repair & Cooling', icon: Wind, active: false },
    { id: 'appliance', name: 'Home Appliance Repair', icon: Wrench, active: false },
  ];

  const problemOptions = [
    { id: 'Laptop not starting', label: 'Laptop not starting', desc: 'No power, no lights, or turns off immediately' },
    { id: 'Slow laptop', label: 'Slow laptop & performance lag', desc: 'Freezing, high CPU, slow boot' },
    { id: 'Windows/software problem', label: 'Windows/software problem & BSOD', desc: 'Blue screen, bootloop, driver crashes' },
    { id: 'Virus/malware', label: 'Virus / malware infection', desc: 'Popups, hijacked browser, ransom threats' },
    { id: 'Screen issue', label: 'Screen flickering or broken display', desc: 'Lines, cracked panel, black screen' },
    { id: 'Keyboard issue', label: 'Keyboard or trackpad unresponsive', desc: 'Sticky keys, erratic cursor' },
    { id: 'Hardware issue', label: 'Hardware upgrade (SSD / RAM)', desc: 'Storage expansion, memory upgrade' },
    { id: 'Motherboard issue', label: 'Motherboard & power circuit repair', desc: 'Short circuit, burnt IC, liquid spill' },
    { id: 'Other', label: 'Other hardware/software problem', desc: 'Custom diagnostic required' },
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleAutofillGPS = async () => {
    await detectLiveLocation();
    if (location.addressName) {
      setStreetAddress(location.addressName);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const selectedLoc = NAGPUR_LOCATIONS.find((l) => l.id === locationArea) || NAGPUR_LOCATIONS[0];
    const lat = location.isRealGPS ? location.latitude : selectedLoc.lat;
    const lng = location.isRealGPS ? location.longitude : selectedLoc.lng;

    createServiceRequest({
      customerId: 'cust-1',
      categoryId,
      categoryName,
      problemType,
      problemDescription,
      evidenceFiles: hasEvidence ? mockFiles : [],
      locationAddress: {
        id: `addr-${Date.now()}`,
        label: 'Doorstep Service Address',
        street: streetAddress,
        city: location.city || 'Nagpur',
        district: 'Nagpur',
        state: location.state || 'Maharashtra',
        zipcode: location.pincode || '440012',
        latitude: lat,
        longitude: lng,
        isDefault: true,
      },
      urgency,
    });

    setTimeout(() => {
      setSubmitting(false);
      navigate('/customer/matches');
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Step Indicator Top Bar */}
      <div className="mb-8 space-y-4">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>Step {step} of 4</span>
          <span className="text-blue-600 font-bold">
            {step === 1 && '1. Choose Category'}
            {step === 2 && '2. Specific Problem'}
            {step === 3 && '3. Symptoms & Evidence'}
            {step === 4 && '4. Location & Urgency'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2563EB] transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Wizard Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10 space-y-8">
        {/* STEP 1: Category Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Step 1: Select Service Category</h2>
              <p className="text-xs text-slate-500 mt-1">
                Choose the domain of service you need in Nagpur.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      if (cat.active) {
                        setCategoryId(cat.id);
                        setCategoryName(cat.name);
                      }
                    }}
                    className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/10 shadow-xs'
                        : cat.active
                        ? 'border-slate-200 hover:border-slate-300 bg-white'
                        : 'border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{cat.name}</span>
                        {!cat.active && (
                          <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                            Coming Soon
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {cat.active ? 'Active & Ready for Dispatch' : 'Expanding to your area soon'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                id="wizard-step1-next"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
              >
                <span>Continue to Problem Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Problem Options */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Step 2: What is the primary issue?</h2>
              <p className="text-xs text-slate-500 mt-1">
                Select the option that closest matches what is happening with your laptop.
              </p>
            </div>

            <div className="space-y-2.5">
              {problemOptions.map((opt) => {
                const isSelected = problemType === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-600/10'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="problemOption"
                      value={opt.id}
                      checked={isSelected}
                      onChange={(e) => setProblemType(e.target.value)}
                      className="mt-1 text-blue-600 focus:ring-blue-500 w-4 h-4"
                    />
                    <div>
                      <span className="font-bold text-xs text-slate-900 block">{opt.label}</span>
                      <span className="text-[11px] text-slate-500">{opt.desc}</span>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                onClick={handlePrev}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-2 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                id="wizard-step2-next"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
              >
                <span>Continue to Description</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Problem Description & Evidence */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Step 3: Describe the Problem</h2>
              <p className="text-xs text-slate-500 mt-1">
                Provide any symptoms or history to help the technician prepare tools & parts.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Detailed Notes / Symptoms
                </label>
                <textarea
                  rows={4}
                  value={problemDescription}
                  onChange={(e) => setProblemDescription(e.target.value)}
                  placeholder="e.g. Laptop doesn't turn on when charger is connected..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-blue-600"
                />
              </div>

              {/* Evidence upload simulation */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={hasEvidence}
                    onChange={(e) => setHasEvidence(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span>Attach photo / evidence of the device issue (Recommended)</span>
                </label>

                {hasEvidence && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-800">
                          Photos or short video attached
                        </p>
                        <p className="text-[11px] text-slate-500">
                          (Simulated upload for prototype evaluation)
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {mockFiles.map((f, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-lg border border-slate-200 text-[11px] text-slate-700 font-mono shadow-xs"
                        >
                          <FileImage className="w-3.5 h-3.5 text-blue-500" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                onClick={handlePrev}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-2 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                id="wizard-step3-next"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
              >
                <span>Continue to Location & Urgency</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Location & Urgency with Live GPS */}
        {step === 4 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Step 4: Nagpur Location & Urgency</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Where and when should the technician arrive for physical inspection?
                </p>
              </div>

              <button
                type="button"
                onClick={handleAutofillGPS}
                className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold border border-blue-200 flex items-center gap-1.5 transition-colors"
              >
                <LocateFixed className="w-3.5 h-3.5" />
                <span>{location.isDetecting ? 'Detecting...' : 'Detect Live GPS'}</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  Select Nagpur Area (5 km matching radius)
                </label>
                <select
                  value={locationArea}
                  onChange={(e) => setLocationArea(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-xs font-semibold focus:bg-white focus:outline-none focus:border-blue-600"
                >
                  {location.isRealGPS && (
                    <option value="live-gps">
                      📍 Real-Time Detected: {location.addressName.slice(0, 36)}...
                    </option>
                  )}
                  {NAGPUR_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      📍 {loc.name} ({loc.landmark})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  Doorstep Street Address
                </label>
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 text-xs focus:bg-white focus:outline-none focus:border-blue-600"
                />
              </div>

              {/* Urgency selection */}
              <div>
                <label className="block font-semibold text-slate-700 mb-2">
                  Service Urgency
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'asap', label: 'ASAP / Immediate', sub: 'Within 15–45 min' },
                    { id: '24h', label: 'Within 24 Hours', sub: 'Flexible next-day visit' },
                    { id: 'thisweek', label: 'This Week', sub: 'Schedule for weekend' },
                  ].map((u) => {
                    const isSelected = urgency === u.id;
                    return (
                      <label
                        key={u.id}
                        className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold ring-2 ring-blue-600/10'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name="urgencyOption"
                          value={u.id}
                          checked={isSelected}
                          onChange={() => setUrgency(u.id as any)}
                          className="sr-only"
                        />
                        <span className="block text-xs font-bold">{u.label}</span>
                        <span className="block text-[10px] text-slate-500 mt-0.5">{u.sub}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-100 flex items-start gap-2.5 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <p className="text-[11px] leading-relaxed">
                  Technician will arrive with diagnostic gear. You will review and approve the exact parts & service quote before any physical work starts.
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={handlePrev}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-2 hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                id="wizard-submit-btn"
                type="submit"
                disabled={submitting}
                className="px-8 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                {submitting ? (
                  <span>Finding Matches...</span>
                ) : (
                  <>
                    <span>Submit & Match Technicians</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
