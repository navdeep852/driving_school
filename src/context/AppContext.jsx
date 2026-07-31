import React, { createContext, useContext, useState } from 'react';
import { STUDENT_PROFILE_MOCK, MOCK_ADMIN_STUDENTS, INSTRUCTORS, VEHICLES, COURSES } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activePortal, setActivePortal] = useState('public'); // 'public', 'student', 'instructor', 'admin'
  const [activeStudentTab, setActiveStudentTab] = useState('dashboard');
  const [activeAdminTab, setActiveAdminTab] = useState('overview');
  const [activeInstructorTab, setActiveInstructorTab] = useState('schedule');
  
  const [studentProfile, setStudentProfile] = useState(STUDENT_PROFILE_MOCK);
  const [studentsList, setStudentsList] = useState(MOCK_ADMIN_STUDENTS);
  const [instructorsList, setInstructorsList] = useState(INSTRUCTORS);
  const [vehiclesList, setVehiclesList] = useState(VEHICLES);
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  
  const [selectedCourseForBooking, setSelectedCourseForBooking] = useState(null);
  
  // Toast Notification System
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const navigateToBooking = (course = null) => {
    if (course) setSelectedCourseForBooking(course);
    setActivePortal('student');
    setActiveStudentTab('booking');
    addToast('Redirected to Student Lesson Booking Engine', 'success');
  };

  const handleDocumentUpload = (docName, file) => {
    const updatedDocs = studentProfile.documents.map(doc => {
      if (doc.name.toLowerCase().includes(docName.toLowerCase()) || docName.toLowerCase().includes(doc.type)) {
        return { ...doc, status: 'Verified (AI Check Passed)', uploadDate: new Date().toISOString().split('T')[0] };
      }
      return doc;
    });

    setStudentProfile(prev => ({
      ...prev,
      documents: updatedDocs
    }));

    addToast(`Document "${docName}" uploaded and AI-verified!`, 'success');
  };

  const handleAddBooking = (newBooking) => {
    setStudentProfile(prev => ({
      ...prev,
      completedLessons: prev.completedLessons + 1,
      totalLessons: prev.totalLessons,
      progressPercentage: Math.min(100, Math.round(((prev.completedLessons + 1) / prev.totalLessons) * 100))
    }));
    addToast(`Lesson successfully scheduled with ${newBooking.instructor}!`, 'success');
  };

  return (
    <AppContext.Provider value={{
      activePortal,
      setActivePortal,
      activeStudentTab,
      setActiveStudentTab,
      activeAdminTab,
      setActiveAdminTab,
      activeInstructorTab,
      setActiveInstructorTab,
      studentProfile,
      setStudentProfile,
      studentsList,
      setStudentsList,
      instructorsList,
      vehiclesList,
      toasts,
      addToast,
      removeToast,
      isAuthModalOpen,
      setIsAuthModalOpen,
      authMode,
      setAuthMode,
      selectedCourseForBooking,
      setSelectedCourseForBooking,
      navigateToBooking,
      handleDocumentUpload,
      handleAddBooking
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
