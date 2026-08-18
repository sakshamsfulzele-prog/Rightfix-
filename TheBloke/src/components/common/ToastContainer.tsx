import React from 'react';
import { useAppState } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { state, removeToast } = useAppState();

  if (!state.ui.toasts.length) return null;

  return (
    <div
      id="toast-container"
      className="fixed bottom-20 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      {state.ui.toasts.map((toast) => {
        let Icon = Info;
        let bgClass = 'bg-white border-blue-200 text-slate-900';
        let iconClass = 'text-blue-600';

        if (toast.type === 'success') {
          Icon = CheckCircle2;
          bgClass = 'bg-emerald-900 text-white border-emerald-700 shadow-xl shadow-emerald-950/20';
          iconClass = 'text-emerald-400';
        } else if (toast.type === 'error') {
          Icon = XCircle;
          bgClass = 'bg-rose-900 text-white border-rose-700 shadow-xl shadow-rose-950/20';
          iconClass = 'text-rose-400';
        } else if (toast.type === 'warning') {
          Icon = AlertCircle;
          bgClass = 'bg-amber-900 text-white border-amber-700 shadow-xl shadow-amber-950/20';
          iconClass = 'text-amber-400';
        } else {
          Icon = Info;
          bgClass = 'bg-[#102A43] text-white border-slate-700 shadow-xl shadow-slate-950/30';
          iconClass = 'text-sky-400';
        }

        return (
          <div
            key={toast.id}
            id={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border text-sm shadow-lg transition-all duration-300 transform translate-y-0 opacity-100 ${bgClass}`}
            role="status"
            aria-live="polite"
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconClass}`} />
            <div className="flex-1">
              {toast.title && <h4 className="font-semibold text-xs mb-0.5">{toast.title}</h4>}
              <p className="text-xs leading-relaxed opacity-95">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="opacity-70 hover:opacity-100 p-0.5 rounded transition-opacity"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
