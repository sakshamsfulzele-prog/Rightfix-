import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AppState,
  UserRole,
  ServiceRequest,
  Job,
  JobOffer,
  QuoteBreakdown,
  Review,
  ToastNotification,
  VerificationStatus,
} from '../types';
import { getInitialAppState } from '../utils/mockData';
import { matchSkillPersons } from '../utils/matchingEngine';

const STORAGE_KEY = 'fix-right-app-state-v1';

interface AppContextType {
  state: AppState;
  currentRoute: string;
  navigate: (route: string) => void;
  switchRole: (role: UserRole, userId?: string) => void;
  createServiceRequest: (requestData: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => string;
  sendJobOffer: (requestId: string, skillPersonId: string) => string;
  acceptJob: (jobId: string) => void;
  simulateArrival: (jobId: string) => void;
  submitDiagnosisAndQuote: (jobId: string, diagnosis: string, breakdown: QuoteBreakdown) => void;
  approveQuote: (jobId: string) => void;
  processDemoPayment: (jobId: string, cardNumberLast4: string) => void;
  submitReview: (jobId: string, rating: number, comment: string) => void;
  assignWorkerToJob: (jobId: string, workerId: string) => void;
  toggleWorkerAvailability: (workerId: string) => void;
  verifyEntity: (entityId: string, status: VerificationStatus, notes?: string) => void;
  addToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning', title?: string) => void;
  removeToast: (id: string) => void;
  resetDemoData: () => void;
  toggleDemoGuide: () => void;
  getJobById: (id: string) => Job | undefined;
  getRequestById: (id: string) => ServiceRequest | undefined;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error restoring state from localStorage', e);
    }
    return getInitialAppState();
  });

  // Track client route (defaults to '/' or hash)
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash.replace('#', '') || '/';
    }
    return '/';
  });

  // Sync state to localStorage on every update
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving state to localStorage', e);
    }
  }, [state]);

  // Sync hash URL
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      setCurrentRoute(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (route: string) => {
    window.location.hash = route;
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToast = (
    message: string,
    type: 'success' | 'error' | 'info' | 'warning' = 'info',
    title?: string
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newToast: ToastNotification = { id, message, type, title };
    setState((prev) => ({
      ...prev,
      ui: {
        ...prev.ui,
        toasts: [...prev.ui.toasts, newToast],
      },
    }));

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setState((prev) => ({
      ...prev,
      ui: {
        ...prev.ui,
        toasts: prev.ui.toasts.filter((t) => t.id !== id),
      },
    }));
  };

  const switchRole = (role: UserRole, userId?: string) => {
    let targetUserId = userId;
    if (!targetUserId) {
      if (role === 'customer') targetUserId = 'cust-1';
      else if (role === 'skillperson') targetUserId = 'sp-1';
      else if (role === 'organization') targetUserId = 'org-1';
      else if (role === 'admin') targetUserId = 'admin-1';
    }

    setState((prev) => ({
      ...prev,
      currentRole: role,
      currentUserId: targetUserId || prev.currentUserId,
    }));

    addToast(`Switched view to ${role.toUpperCase()}`, 'info');

    // Contextual routing when switching
    if (role === 'customer') {
      if (state.activeJobId && state.jobs[state.activeJobId]) {
        navigate(`/customer/job/${state.activeJobId}`);
      } else {
        navigate('/customer/dashboard');
      }
    } else if (role === 'skillperson') {
      if (state.activeJobId && state.jobs[state.activeJobId]) {
        navigate(`/skillperson/job/${state.activeJobId}`);
      } else {
        navigate('/skillperson/dashboard');
      }
    } else if (role === 'organization') {
      navigate('/organization/dashboard');
    } else if (role === 'admin') {
      navigate('/admin/verification');
    }
  };

  const createServiceRequest = (
    requestData: Omit<ServiceRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ): string => {
    const id = `req-${Date.now()}`;
    const now = new Date().toISOString();

    const newRequest: ServiceRequest = {
      ...requestData,
      id,
      status: 'request_sent',
      createdAt: now,
      updatedAt: now,
    };

    setState((prev) => {
      const updatedRequests = { ...prev.serviceRequests, [id]: newRequest };
      const customer = prev.needPersons[requestData.customerId];
      const updatedCustomer = customer
        ? {
            ...customer,
            requestHistory: [id, ...customer.requestHistory],
          }
        : customer;

      return {
        ...prev,
        serviceRequests: updatedRequests,
        needPersons: customer
          ? { ...prev.needPersons, [requestData.customerId]: updatedCustomer }
          : prev.needPersons,
        activeRequestId: id,
      };
    });

    addToast('Service request created! Finding matched technicians in Nagpur...', 'success');
    return id;
  };

  const sendJobOffer = (requestId: string, skillPersonId: string): string => {
    const request = state.serviceRequests[requestId];
    if (!request) return '';

    const offerId = `offer-${Date.now()}`;
    const jobId = requestId; // 1-to-1 mapping for straightforward tracking
    const now = new Date().toISOString();

    const updatedRequest: ServiceRequest = {
      ...request,
      acceptedBy: skillPersonId,
      status: 'awaiting_response',
      updatedAt: now,
    };

    const newOffer: JobOffer = {
      id: offerId,
      requestId,
      skillPersonId,
      status: 'sent',
      createdAt: now,
    };

    const newJob: Job = {
      id: jobId,
      customerId: request.customerId,
      skillPersonId,
      requestDetails: updatedRequest,
      status: 'awaiting_response',
    };

    const technician = state.skillPersons[skillPersonId];

    setState((prev) => ({
      ...prev,
      serviceRequests: { ...prev.serviceRequests, [requestId]: updatedRequest },
      jobOffers: { ...prev.jobOffers, [offerId]: newOffer },
      jobs: { ...prev.jobs, [jobId]: newJob },
      activeJobId: jobId,
      needPersons: {
        ...prev.needPersons,
        [request.customerId]: {
          ...prev.needPersons[request.customerId],
          activeJobId: jobId,
        },
      },
    }));

    addToast(`Request dispatched to ${technician?.name || 'Technician'}!`, 'success');
    return jobId;
  };

  const acceptJob = (jobId: string) => {
    const job = state.jobs[jobId];
    if (!job) return;

    const now = new Date().toISOString();
    const updatedJob: Job = {
      ...job,
      status: 'accepted',
      startedAt: now,
    };

    const updatedRequest: ServiceRequest = {
      ...job.requestDetails,
      status: 'accepted',
      updatedAt: now,
    };

    const techId = job.skillPersonId;
    const currentTech = techId ? state.skillPersons[techId] : undefined;

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      serviceRequests: { ...prev.serviceRequests, [job.requestDetails.id]: updatedRequest },
      skillPersons: currentTech
        ? {
            ...prev.skillPersons,
            [techId!]: {
              ...currentTech,
              acceptedJobs: [...currentTech.acceptedJobs, jobId],
            },
          }
        : prev.skillPersons,
    }));

    addToast('Job accepted! Customer notified of scheduled visit.', 'success');
  };

  const simulateArrival = (jobId: string) => {
    const job = state.jobs[jobId];
    if (!job) return;

    const now = new Date().toISOString();
    const updatedJob: Job = {
      ...job,
      status: 'in_progress',
      arrivedAt: now,
    };

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      serviceRequests: {
        ...prev.serviceRequests,
        [job.requestDetails.id]: {
          ...job.requestDetails,
          status: 'in_progress',
          updatedAt: now,
        },
      },
    }));

    addToast('Technician arrived on site. Diagnosis and inspection started.', 'info');
  };

  const submitDiagnosisAndQuote = (
    jobId: string,
    diagnosis: string,
    breakdown: QuoteBreakdown
  ) => {
    const job = state.jobs[jobId];
    if (!job) return;

    const total = breakdown.serviceCharge + breakdown.parts + breakdown.tax;
    const now = new Date().toISOString();

    const updatedJob: Job = {
      ...job,
      status: 'quote_received',
      diagnosis,
      quotedAmount: total,
      quotedAmountBreakdown: breakdown,
      quotedAt: now,
    };

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      serviceRequests: {
        ...prev.serviceRequests,
        [job.requestDetails.id]: {
          ...job.requestDetails,
          status: 'quote_received',
          updatedAt: now,
        },
      },
    }));

    addToast(`Diagnosis & quote for ₹${total} submitted. Awaiting customer approval.`, 'success');
  };

  const approveQuote = (jobId: string) => {
    const job = state.jobs[jobId];
    if (!job) return;

    const now = new Date().toISOString();
    const updatedJob: Job = {
      ...job,
      status: 'quote_approved',
      approvedAt: now,
    };

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      serviceRequests: {
        ...prev.serviceRequests,
        [job.requestDetails.id]: {
          ...job.requestDetails,
          status: 'quote_approved',
          updatedAt: now,
        },
      },
    }));

    addToast('Quote approved! Repair work is underway.', 'success');
  };

  const processDemoPayment = (jobId: string, cardNumberLast4: string) => {
    const job = state.jobs[jobId];
    if (!job) return;

    const now = new Date().toISOString();
    const invoiceNumber = `KS-NGP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const amount = job.quotedAmount || 2500;

    const updatedJob: Job = {
      ...job,
      status: 'completed',
      completedAt: now,
      invoiceNumber,
      warrantyPeriod: '6 Months Official Fix Right Hardware Warranty',
      paymentDetails: {
        method: `Demo Card Ending ${cardNumberLast4 || '4242'}`,
        transactionId: `TXN-DEMO-${Date.now().toString(36).toUpperCase()}`,
        paidAt: now,
        amount,
      },
    };

    const techId = job.skillPersonId;
    const currentTech = techId ? state.skillPersons[techId] : undefined;
    const custId = job.customerId;
    const currentCustomer = state.needPersons[custId];

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      serviceRequests: {
        ...prev.serviceRequests,
        [job.requestDetails.id]: {
          ...job.requestDetails,
          status: 'completed',
          updatedAt: now,
        },
      },
      skillPersons: currentTech
        ? {
            ...prev.skillPersons,
            [techId!]: {
              ...currentTech,
              totalEarnings: currentTech.totalEarnings + Math.round(amount * 0.9),
              completedJobs: currentTech.completedJobs + 1,
            },
          }
        : prev.skillPersons,
      needPersons: currentCustomer
        ? {
            ...prev.needPersons,
            [custId]: {
              ...currentCustomer,
              totalSpent: currentCustomer.totalSpent + amount,
            },
          }
        : prev.needPersons,
    }));

    addToast('Demo Payment Successful! Invoice & 6-Month Warranty Generated.', 'success');
  };

  const submitReview = (jobId: string, rating: number, comment: string) => {
    const job = state.jobs[jobId];
    if (!job) return;

    const reviewId = `rev-${Date.now()}`;
    const now = new Date().toISOString();
    const customer = state.needPersons[job.customerId];

    const newReview: Review = {
      id: reviewId,
      jobId,
      authorId: job.customerId,
      authorName: customer?.name || 'Priya Desai',
      authorRole: 'customer',
      rating,
      comment,
      createdAt: now,
      isEditable: false,
    };

    const updatedJob: Job = {
      ...job,
      status: 'rated',
      review: newReview,
    };

    const techId = job.skillPersonId;
    const currentTech = techId ? state.skillPersons[techId] : undefined;

    let updatedTech = currentTech;
    if (currentTech) {
      const newTotalReviews = currentTech.totalReviews + 1;
      const newAvgRating =
        Math.round(
          ((currentTech.averageRating * currentTech.totalReviews + rating) / newTotalReviews) * 10
        ) / 10;

      updatedTech = {
        ...currentTech,
        averageRating: newAvgRating,
        totalReviews: newTotalReviews,
        reviews: [newReview, ...currentTech.reviews],
      };
    }

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      reviews: { ...prev.reviews, [reviewId]: newReview },
      skillPersons: updatedTech
        ? { ...prev.skillPersons, [techId!]: updatedTech }
        : prev.skillPersons,
      needPersons: customer
        ? {
            ...prev.needPersons,
            [job.customerId]: {
              ...customer,
              reviews: [...customer.reviews, newReview],
              activeJobId: undefined, // Free up customer active job
            },
          }
        : prev.needPersons,
    }));

    addToast('Thank you! Your feedback has been verified and posted.', 'success');
  };

  const assignWorkerToJob = (jobId: string, workerId: string) => {
    const job = state.jobs[jobId];
    const worker = state.skillPersons[workerId];
    if (!job || !worker) return;

    const now = new Date().toISOString();
    const updatedJob: Job = {
      ...job,
      skillPersonId: workerId,
      workerId,
      organizationId: worker.organizationId || 'org-1',
      status: 'accepted',
    };

    setState((prev) => ({
      ...prev,
      jobs: { ...prev.jobs, [jobId]: updatedJob },
      serviceRequests: {
        ...prev.serviceRequests,
        [job.requestDetails.id]: {
          ...job.requestDetails,
          acceptedBy: workerId,
          assignedToWorker: workerId,
          status: 'accepted',
          updatedAt: now,
        },
      },
      skillPersons: {
        ...prev.skillPersons,
        [workerId]: {
          ...worker,
          acceptedJobs: [...worker.acceptedJobs, jobId],
        },
      },
    }));

    addToast(`Job assigned to ${worker.name}. Technician queue updated.`, 'success');
  };

  const toggleWorkerAvailability = (workerId: string) => {
    const worker = state.skillPersons[workerId];
    if (!worker) return;

    const updated = {
      ...worker,
      availability: {
        ...worker.availability,
        isAvailable: !worker.availability.isAvailable,
      },
    };

    setState((prev) => ({
      ...prev,
      skillPersons: {
        ...prev.skillPersons,
        [workerId]: updated,
      },
    }));

    addToast(
      `${worker.name} is now ${!worker.availability.isAvailable ? 'AVAILABLE' : 'UNAVAILABLE'}.`,
      'info'
    );
  };

  const verifyEntity = (entityId: string, status: VerificationStatus, notes?: string) => {
    const now = new Date().toISOString();
    const existingVer = Object.values(state.verifications).find((v) => v.entityId === entityId);
    const verId = existingVer ? existingVer.id : `ver-${Date.now()}`;

    const updatedVer: VerificationRecord = {
      id: verId,
      entityId,
      entityName: existingVer?.entityName || entityId,
      entityType: existingVer?.entityType || 'skillperson',
      status,
      reviewedBy: 'Admin Verification Desk',
      reviewedAt: now,
      notes: notes || 'Verified with official credentials & skill benchmark.',
    };

    setState((prev) => {
      const updatedSkillPersons = { ...prev.skillPersons };
      if (updatedSkillPersons[entityId]) {
        updatedSkillPersons[entityId] = {
          ...updatedSkillPersons[entityId],
          verificationStatus: status,
        };
      }

      return {
        ...prev,
        verifications: {
          ...prev.verifications,
          [verId]: updatedVer,
        },
        skillPersons: updatedSkillPersons,
      };
    });

    addToast(`Verification status updated to ${status.toUpperCase()}.`, 'success');
  };

  const resetDemoData = () => {
    const fresh = getInitialAppState();
    setState(fresh);
    localStorage.removeItem(STORAGE_KEY);
    addToast('Demo database reset to initial seed state.', 'info');
    navigate('/');
  };

  const toggleDemoGuide = () => {
    setState((prev) => ({
      ...prev,
      ui: {
        ...prev.ui,
        showDemoGuide: !prev.ui.showDemoGuide,
      },
    }));
  };

  const getJobById = (id: string) => state.jobs[id];
  const getRequestById = (id: string) => state.serviceRequests[id];

  return (
    <AppContext.Provider
      value={{
        state,
        currentRoute,
        navigate,
        switchRole,
        createServiceRequest,
        sendJobOffer,
        acceptJob,
        simulateArrival,
        submitDiagnosisAndQuote,
        approveQuote,
        processDemoPayment,
        submitReview,
        assignWorkerToJob,
        toggleWorkerAvailability,
        verifyEntity,
        addToast,
        removeToast,
        resetDemoData,
        toggleDemoGuide,
        getJobById,
        getRequestById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
};
