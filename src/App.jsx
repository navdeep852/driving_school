import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { HeroSection } from './components/public/HeroSection';
import { CourseCatalog } from './components/public/CourseCatalog';
import { InstructorGrid } from './components/public/InstructorGrid';
import { FleetShowcase } from './components/public/FleetShowcase';
import { LearningJourneyTimeline } from './components/public/LearningJourneyTimeline';
import { RTOAssistanceSection } from './components/public/RTOAssistanceSection';
import { TestimonialSection } from './components/public/TestimonialSection';
import { FaqAccordion } from './components/public/FaqAccordion';
import { AuthModal } from './components/public/AuthModal';

import { StudentDashboard } from './components/student/StudentDashboard';
import { InteractiveBookingEngine } from './components/student/InteractiveBookingEngine';
import { DrivingSkillsMatrix } from './components/student/DrivingSkillsMatrix';
import { DocumentHub } from './components/student/DocumentHub';
import { RTOTracker } from './components/student/RTOTracker';
import { PaymentsHub } from './components/student/PaymentsHub';
import { PracticeQuiz } from './components/student/PracticeQuiz';

import { InstructorDashboard } from './components/instructor/InstructorDashboard';

import { AdminDashboard } from './components/admin/AdminDashboard';
import { StudentManagementTable } from './components/admin/StudentManagementTable';
import { DragDropSchedulerGrid } from './components/admin/DragDropSchedulerGrid';
import { FleetManager } from './components/admin/FleetManager';
import { CRMLeadPipeline } from './components/admin/CRMLeadPipeline';

const MainContent = () => {
  const { activePortal, activeStudentTab, activeAdminTab } = useApp();

  return (
    <main className="min-h-screen bg-slate-50">
      {/* 1. Public Marketing Website */}
      {activePortal === 'public' && (
        <>
          <HeroSection />
          <CourseCatalog />
          <InstructorGrid />
          <FleetShowcase />
          <LearningJourneyTimeline />
          <RTOAssistanceSection />
          <TestimonialSection />
          <FaqAccordion />
          <Footer />
        </>
      )}

      {/* 2. Student Portal */}
      {activePortal === 'student' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeStudentTab === 'dashboard' && <StudentDashboard />}
          {activeStudentTab === 'booking' && <InteractiveBookingEngine />}
          {activeStudentTab === 'skills' && <DrivingSkillsMatrix />}
          {activeStudentTab === 'documents' && <DocumentHub />}
          {activeStudentTab === 'rto' && <RTOTracker />}
          {activeStudentTab === 'payments' && <PaymentsHub />}
          {activeStudentTab === 'quiz' && <PracticeQuiz />}
        </div>
      )}

      {/* 3. Instructor Portal */}
      {activePortal === 'instructor' && (
        <InstructorDashboard />
      )}

      {/* 4. Admin Portal */}
      {activePortal === 'admin' && (
        <>
          {activeAdminTab === 'overview' && <AdminDashboard />}
          {activeAdminTab === 'students' && <StudentManagementTable />}
          {activeAdminTab === 'scheduler' && <DragDropSchedulerGrid />}
          {activeAdminTab === 'vehicles' && <FleetManager />}
          {activeAdminTab === 'crm' && <CRMLeadPipeline />}
        </>
      )}

      <AuthModal />
      <ToastContainer />
    </main>
  );
};

export function App() {
  return (
    <AppProvider>
      <Navbar />
      <MainContent />
    </AppProvider>
  );
}

export default App;
