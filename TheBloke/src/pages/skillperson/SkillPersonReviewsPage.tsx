import React from 'react';
import { useAppState } from '../../context/AppContext';
import { formatDate } from '../../utils/formatters';
import { Star, ShieldCheck, ThumbsUp, MessageSquare } from 'lucide-react';

export const SkillPersonReviewsPage: React.FC = () => {
  const { state } = useAppState();
  const tech = state.skillPersons[state.currentUserId] || state.skillPersons['sp-1'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
          Reputation & Trust
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
          Customer Ratings & Reviews
        </h1>
        <p className="text-xs text-slate-500">
          Public feedback verified after completed repairs in Nagpur.
        </p>
      </div>

      {/* Top Rating Summary Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center gap-8">
        <div className="text-center sm:text-left space-y-1">
          <span className="text-5xl font-black text-slate-900">{tech.averageRating}</span>
          <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-500" />
            ))}
          </div>
          <span className="text-xs text-slate-500 block">Based on {tech.totalReviews} verified ratings</span>
        </div>

        <div className="flex-1 w-full space-y-2 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-12 text-slate-500 font-semibold">5 Stars</span>
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '92%' }} />
            </div>
            <span className="w-8 text-right font-bold text-slate-700">92%</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-12 text-slate-500 font-semibold">4 Stars</span>
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '8%' }} />
            </div>
            <span className="w-8 text-right font-bold text-slate-700">8%</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-12 text-slate-500 font-semibold">3 Stars</span>
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '0%' }} />
            </div>
            <span className="w-8 text-right font-bold text-slate-700">0%</span>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
          All Customer Feedback ({tech.reviews.length})
        </h3>

        <div className="space-y-3">
          {tech.reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{rev.authorName}</span>
                  <span className="text-slate-400">• {formatDate(rev.createdAt)}</span>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed">“{rev.comment}”</p>
              <div className="flex items-center gap-1.5 text-emerald-700 text-[10px] font-semibold pt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Repair Completed</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
