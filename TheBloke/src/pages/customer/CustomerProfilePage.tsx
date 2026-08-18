import React from 'react';
import { useAppState } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';
import { User, MapPin, Phone, Mail, ShieldCheck, Plus, CheckCircle2 } from 'lucide-react';

export const CustomerProfilePage: React.FC = () => {
  const { state } = useAppState();
  const customer = state.needPersons['cust-1'] || {
    id: 'cust-1',
    name: 'Priya Desai',
    email: 'priya.desai@email.com',
    phone: '+91 98765 43210',
    savedAddresses: [],
    totalSpent: 0,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
          Customer Account
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
          My Profile & Saved Locations
        </h1>
        <p className="text-xs text-slate-500">
          Manage your contact details and default Nagpur doorstep addresses.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
        {/* Personal Details */}
        <div className="flex items-center gap-5 border-b border-slate-100 pb-6">
          <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-700 text-xl font-black flex items-center justify-center">
            PD
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">{customer.name}</h3>
            <div className="flex flex-wrap gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                {customer.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                {customer.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Saved Addresses in Nagpur */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Saved Nagpur Addresses ({customer.savedAddresses.length})
            </h3>
            <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Address</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {customer.savedAddresses.map((addr) => (
              <div
                key={addr.id}
                className={`p-4 rounded-2xl border transition-all ${
                  addr.isDefault
                    ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/10'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span>{addr.label}</span>
                  </div>
                  {addr.isDefault && (
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{addr.street}</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {addr.city}, {addr.state} - {addr.zipcode}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Spend & Trust stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-500 block mb-0.5">Total Services Amount</span>
            <span className="text-lg font-extrabold text-slate-900">
              {formatCurrency(customer.totalSpent || 0)}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-slate-500 block mb-0.5">Account Status</span>
            <span className="text-sm font-bold text-emerald-700 flex items-center gap-1 mt-1">
              <ShieldCheck className="w-4 h-4" />
              Verified Mobile & Email OTP
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
