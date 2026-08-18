import { JobStatus, VerificationStatus, SkillLevel } from '../types';

export function formatCurrency(amount: number = 0): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString?: string): string {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString?: string): string {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    return d.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}

export function getStatusBadgeConfig(status: JobStatus): {
  label: string;
  bg: string;
  text: string;
  border: string;
  stepIndex: number;
} {
  switch (status) {
    case 'request_sent':
      return {
        label: 'Request Sent',
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
        stepIndex: 1,
      };
    case 'awaiting_response':
      return {
        label: 'Awaiting Response',
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-200',
        stepIndex: 1,
      };
    case 'accepted':
      return {
        label: 'Accepted by Technician',
        bg: 'bg-indigo-50',
        text: 'text-indigo-700',
        border: 'border-indigo-200',
        stepIndex: 2,
      };
    case 'in_progress':
      return {
        label: 'Technician Arrived / In Progress',
        bg: 'bg-cyan-50',
        text: 'text-cyan-800',
        border: 'border-cyan-200',
        stepIndex: 3,
      };
    case 'quote_pending':
      return {
        label: 'Diagnosis & Quote Pending',
        bg: 'bg-purple-50',
        text: 'text-purple-700',
        border: 'border-purple-200',
        stepIndex: 3,
      };
    case 'quote_received':
      return {
        label: 'Diagnosis & Quote Received',
        bg: 'bg-amber-100',
        text: 'text-amber-900',
        border: 'border-amber-300',
        stepIndex: 4,
      };
    case 'quote_approved':
      return {
        label: 'Quote Approved (Payment Pending)',
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        stepIndex: 5,
      };
    case 'payment_pending':
      return {
        label: 'Awaiting Demo Payment',
        bg: 'bg-yellow-50',
        text: 'text-yellow-800',
        border: 'border-yellow-200',
        stepIndex: 5,
      };
    case 'completed':
      return {
        label: 'Service Completed & Paid',
        bg: 'bg-emerald-100',
        text: 'text-emerald-900',
        border: 'border-emerald-300',
        stepIndex: 6,
      };
    case 'rated':
      return {
        label: 'Completed & Rated ★',
        bg: 'bg-slate-100',
        text: 'text-slate-800',
        border: 'border-slate-300',
        stepIndex: 7,
      };
    case 'cancelled':
      return {
        label: 'Cancelled',
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        border: 'border-rose-200',
        stepIndex: 0,
      };
    default:
      return {
        label: 'Active Job',
        bg: 'bg-gray-100',
        text: 'text-gray-700',
        border: 'border-gray-300',
        stepIndex: 1,
      };
  }
}

export function getVerificationBadge(status: VerificationStatus): {
  label: string;
  bg: string;
  text: string;
  dot: string;
} {
  switch (status) {
    case 'verified':
      return {
        label: 'Verified Skill & KYC',
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        dot: 'bg-emerald-500',
      };
    case 'pending':
      return {
        label: 'Verification Pending',
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        dot: 'bg-amber-500',
      };
    case 'rejected':
      return {
        label: 'Verification Rejected',
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        dot: 'bg-rose-500',
      };
  }
}

export function getSkillLevelBadge(level: SkillLevel): {
  label: string;
  bg: string;
  text: string;
} {
  switch (level) {
    case 'expert':
      return { label: 'Expert', bg: 'bg-indigo-100', text: 'text-indigo-800' };
    case 'advanced':
      return { label: 'Advanced', bg: 'bg-blue-100', text: 'text-blue-800' };
    case 'intermediate':
      return { label: 'Intermediate', bg: 'bg-teal-100', text: 'text-teal-800' };
    case 'basic':
      return { label: 'Basic / Trainee', bg: 'bg-gray-100', text: 'text-gray-700' };
  }
}
