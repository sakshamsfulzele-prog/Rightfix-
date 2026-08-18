export type UserRole = 'customer' | 'skillperson' | 'organization' | 'admin';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type SkillLevel = 'basic' | 'intermediate' | 'advanced' | 'expert';

export type JobStatus =
  | 'request_sent'
  | 'awaiting_response'
  | 'accepted'
  | 'in_progress'
  | 'quote_pending'
  | 'quote_received'
  | 'quote_approved'
  | 'payment_pending'
  | 'completed'
  | 'rated'
  | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  district: string;
  state: string;
  zipcode: string;
  latitude: number;
  longitude: number;
  isDefault?: boolean;
}

export interface NeedPerson extends User {
  role: 'customer';
  savedAddresses: Address[];
  activeJobId?: string;
  requestHistory: string[];
  reviews: Review[];
  totalSpent: number;
}

export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
  verificationStatus: VerificationStatus;
  yearsOfExperience: number;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  documentUrl?: string;
  verificationStatus: VerificationStatus;
}

export interface SkillPerson extends User {
  role: 'skillperson';
  skills: Skill[];
  certifications: Certification[];
  serviceArea: {
    latitude: number;
    longitude: number;
    radiusKm: number;
  };
  availability: {
    isAvailable: boolean;
    workingHours: { start: string; end: string };
    workingDays: string[];
  };
  averageRating: number;
  totalReviews: number;
  totalEarnings: number;
  completedJobs: number;
  acceptedJobs: string[];
  verificationStatus: VerificationStatus;
  organizationId?: string;
  reviews: Review[];
}

export interface Organization {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationNumber: string;
  licenseVerificationStatus: VerificationStatus;
  address: Address;
  workers: string[];
  totalEarnings: number;
  completedJobs: number;
  averageRating: number;
  createdAt: string;
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  categoryId: string;
  categoryName: string;
  problemType: string;
  problemDescription: string;
  evidenceFiles?: string[];
  locationAddress: Address;
  urgency: 'asap' | '24h' | 'thisweek';
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  acceptedBy?: string;
  assignedToWorker?: string;
}

export interface JobOffer {
  id: string;
  requestId: string;
  skillPersonId: string;
  status: 'sent' | 'accepted' | 'rejected' | 'cancelled';
  createdAt: string;
}

export interface QuoteBreakdown {
  serviceCharge: number;
  parts: number;
  tax: number;
}

export interface Job {
  id: string;
  customerId: string;
  skillPersonId?: string;
  organizationId?: string;
  workerId?: string;
  requestDetails: ServiceRequest;
  status: JobStatus;
  diagnosis?: string;
  quotedAmount?: number;
  quotedAmountBreakdown?: QuoteBreakdown;
  quotedAt?: string;
  approvedAt?: string;
  startedAt?: string;
  arrivedAt?: string;
  completedAt?: string;
  invoiceNumber?: string;
  warrantyPeriod?: string;
  paymentDetails?: {
    method: string;
    transactionId: string;
    paidAt: string;
    amount: number;
  };
  review?: Review;
}

export interface Review {
  id: string;
  jobId: string;
  authorId: string;
  authorName: string;
  authorRole: 'customer' | 'skillperson';
  rating: number;
  comment: string;
  createdAt: string;
  isEditable: boolean;
}

export interface VerificationRecord {
  id: string;
  entityId: string;
  entityName: string;
  entityType: 'skillperson' | 'skill' | 'certification' | 'organization';
  status: VerificationStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  notes?: string;
  documentTitle?: string;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  description: string;
  status: 'active' | 'coming_soon';
  categoryProblems?: string[];
}

export interface MatchingScore {
  skillPersonId: string;
  technician: SkillPerson;
  score: number;
  skillMatch: number;
  distanceScore: number;
  availabilityScore: number;
  ratingScore: number;
  jobHistoryScore: number;
  matchReason: string;
  distanceKm: number;
}

export interface ToastNotification {
  id: string;
  title?: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface AppState {
  currentRole: UserRole;
  currentUserId: string;
  users: Record<string, User>;
  needPersons: Record<string, NeedPerson>;
  skillPersons: Record<string, SkillPerson>;
  organizations: Record<string, Organization>;
  services: Service[];
  serviceRequests: Record<string, ServiceRequest>;
  jobs: Record<string, Job>;
  jobOffers: Record<string, JobOffer>;
  reviews: Record<string, Review>;
  verifications: Record<string, VerificationRecord>;
  activeRequestId?: string;
  activeJobId?: string;
  ui: {
    toasts: ToastNotification[];
    loading: boolean;
    sidebarOpen: boolean;
    showDemoGuide: boolean;
  };
}
