import React, { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { VerificationStatus } from '../../types';
import { formatDate } from '../../utils/formatters';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileCheck2,
  Award,
  UserCheck,
  Search,
  Filter,
  ArrowRight,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

export const AdminVerificationPage: React.FC = () => {
  const { state, verifyEntity, addToast } = useAppState();

  const verifications = Object.values(state.verifications);
  const [filter, setFilter] = useState<'all' | 'pending' | 'verified' | 'rejected'>('all');
  const [search, setSearch] = useState('');

  const filtered = verifications.filter((v) => {
    if (filter !== 'all' && v.status !== filter) return false;
    if (search && !v.entityName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const verifiedCount = verifications.filter((v) => v.status === 'verified').length;
  const pendingCount = verifications.filter((v) => v.status === 'pending').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-[#102A43] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-900/60 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              Official Administration Desk
            </span>
            <span className="text-xs text-slate-300">NSDC & Govt ID Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">KYC & Skill Verification Portal</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Audit Aadhaar IDs, technical certifications (CompTIA, NSDC), and trade licenses before awarding official verified badges to technicians.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-slate-800/90 rounded-2xl border border-slate-700 text-center">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Pending Review</span>
            <span className="text-xl font-extrabold text-amber-400">{pendingCount}</span>
          </div>
          <div className="px-4 py-2 bg-slate-800/90 rounded-2xl border border-slate-700 text-center">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Verified Total</span>
            <span className="text-xl font-extrabold text-emerald-400">{verifiedCount}</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search technician or cert name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs focus:bg-white focus:outline-none focus:border-amber-600"
          />
        </div>

        <div className="flex items-center gap-1.5 self-start sm:self-auto text-xs font-semibold">
          {[
            { id: 'all', label: 'All Records' },
            { id: 'pending', label: 'Pending Only' },
            { id: 'verified', label: 'Verified' },
            { id: 'rejected', label: 'Rejected' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id as any)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                filter === t.id
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Verification Records Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200">
              <tr>
                <th className="p-4">Applicant / Entity</th>
                <th className="p-4">Document / Certification</th>
                <th className="p-4">Type</th>
                <th className="p-4">Current Status</th>
                <th className="p-4">Audit Notes</th>
                <th className="p-4 text-right">Verification Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-slate-900 text-white font-black flex items-center justify-center text-xs">
                      {item.entityName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <span>{item.entityName}</span>
                      <span className="text-[10px] text-slate-400 font-mono block">
                        ID: {item.entityId}
                      </span>
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-slate-900 font-semibold">
                      <FileCheck2 className="w-4 h-4 text-blue-600" />
                      <span>{item.documentTitle || 'Aadhaar ID & NSDC Hardware Certificate'}</span>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="capitalize px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                      {item.entityType}
                    </span>
                  </td>

                  <td className="p-4">
                    {item.status === 'verified' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1 w-max">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified
                      </span>
                    )}
                    {item.status === 'pending' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200 flex items-center gap-1 w-max">
                        <AlertCircle className="w-3 h-3 text-amber-600" /> Pending Review
                      </span>
                    )}
                    {item.status === 'rejected' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold border border-rose-200 flex items-center gap-1 w-max">
                        <XCircle className="w-3 h-3 text-rose-600" /> Rejected
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-slate-500 text-[11px] max-w-xs truncate">
                    {item.notes || 'Credentials matched with national skill registry.'}
                  </td>

                  <td className="p-4 text-right space-x-2">
                    {item.status !== 'verified' && (
                      <button
                        onClick={() => verifyEntity(item.entityId, 'verified', 'Approved by Admin')}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-xs"
                      >
                        Approve & Issue Seal
                      </button>
                    )}
                    {item.status !== 'rejected' && (
                      <button
                        onClick={() => verifyEntity(item.entityId, 'rejected', 'Document mismatch or blurred scan')}
                        className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] border border-rose-200"
                      >
                        Reject
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
