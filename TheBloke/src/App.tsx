import React from 'react';
import { useAppState } from './context/AppContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { DemoControlBar } from './components/common/DemoControlBar';
import { DemoWalkthroughModal } from './components/common/DemoWalkthroughModal';
import { LiveRadarMap } from './components/common/LiveRadarMap';

// Public Pages
import { Landing } from './pages/Landing';
import { ServicesPage } from './pages/Services';
import { HowItWorksPage } from './pages/HowItWorks';
import { BecomeSkillPersonPage } from './pages/BecomeSkillPerson';
import { JoinOrganizationPage } from './pages/JoinOrganization';

// Customer Pages
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { ServiceRequestWizard } from './pages/customer/ServiceRequestWizard';
import { MatchedTechnicians } from './pages/customer/MatchedTechnicians';
import { JobDetailsPage } from './pages/customer/JobDetailsPage';
import { CustomerHistoryPage } from './pages/customer/CustomerHistoryPage';
import { CustomerProfilePage } from './pages/customer/CustomerProfilePage';
import { TechnicianProfilePage } from './pages/customer/TechnicianProfilePage';

// Skill Person Pages
import { SkillPersonDashboard } from './pages/skillperson/SkillPersonDashboard';
import { SkillPersonJobsPage } from './pages/skillperson/SkillPersonJobsPage';
import { SkillPersonJobDetailsPage } from './pages/skillperson/SkillPersonJobDetailsPage';
import { SkillPersonEarningsPage } from './pages/skillperson/SkillPersonEarningsPage';
import { SkillPersonProfilePage } from './pages/skillperson/SkillPersonProfilePage';
import { SkillPersonReviewsPage } from './pages/skillperson/SkillPersonReviewsPage';

// Organization & Admin Portals
import { OrganizationDashboard } from './pages/organization/OrganizationDashboard';
import { AdminVerificationPage } from './pages/admin/AdminVerificationPage';

export const App: React.FC = () => {
  const { currentRoute } = useAppState();

  const renderRoute = () => {
    // 1. Full-screen Live GPS Radar Explorer
    if (currentRoute === '/live-radar') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Live Hyperlocal Dispatch Map
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
              Real-Time Nagpur Technician Radar
            </h1>
            <p className="text-xs text-slate-500">
              Interactive 360° radar sweep tracking online technicians, active jobs, and doorstep travel times.
            </p>
          </div>
          <LiveRadarMap interactive={true} filterRadiusKm={5} className="min-h-[500px]" />
        </div>
      );
    }

    // 2. Customer Sub-routes
    if (currentRoute === '/customer/dashboard') return <CustomerDashboard />;
    if (currentRoute === '/customer/request') return <ServiceRequestWizard />;
    if (currentRoute === '/customer/matches') return <MatchedTechnicians />;
    if (currentRoute.startsWith('/customer/job/')) {
      const jobId = currentRoute.replace('/customer/job/', '');
      return <JobDetailsPage jobId={jobId} />;
    }
    if (currentRoute === '/customer/history') return <CustomerHistoryPage />;
    if (currentRoute === '/customer/profile') return <CustomerProfilePage />;
    if (currentRoute.startsWith('/customer/technician/')) {
      const techId = currentRoute.replace('/customer/technician/', '');
      return <TechnicianProfilePage technicianId={techId} />;
    }

    // 3. Skill Person Sub-routes
    if (currentRoute === '/skillperson/dashboard') return <SkillPersonDashboard />;
    if (currentRoute === '/skillperson/jobs') return <SkillPersonJobsPage />;
    if (currentRoute.startsWith('/skillperson/job/')) {
      const jobId = currentRoute.replace('/skillperson/job/', '');
      return <SkillPersonJobDetailsPage jobId={jobId} />;
    }
    if (currentRoute === '/skillperson/earnings') return <SkillPersonEarningsPage />;
    if (currentRoute === '/skillperson/profile') return <SkillPersonProfilePage />;
    if (currentRoute === '/skillperson/reviews') return <SkillPersonReviewsPage />;

    // 4. Organization & Admin Portals
    if (currentRoute === '/organization/dashboard') return <OrganizationDashboard />;
    if (currentRoute === '/admin/verification') return <AdminVerificationPage />;

    // 5. Public Static Pages
    if (currentRoute === '/services') return <ServicesPage />;
    if (currentRoute === '/how-it-works') return <HowItWorksPage />;
    if (currentRoute === '/become-a-skill-person') return <BecomeSkillPersonPage />;
    if (currentRoute === '/join-organization') return <JoinOrganizationPage />;

    // Fallback: Landing Page
    return <Landing />;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] pb-16">
      <Header />
      <main className="flex-1">{renderRoute()}</main>
      <Footer />
      <ToastContainer />
      <DemoControlBar />
      <DemoWalkthroughModal />
    </div>
  );
};
