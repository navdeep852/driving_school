export const COURSES = [
  {
    id: 'c-beginner',
    title: 'Complete Beginner Mastery',
    category: 'Full Course',
    badge: 'Most Popular',
    duration: '21 Days (21 Hours)',
    lessonsCount: 21,
    transmission: 'Both Available',
    price: 4999,
    originalPrice: 6500,
    rating: 4.95,
    reviewsCount: 1420,
    features: [
      '21 Hours 1-on-1 Practical Training',
      'Dual-Control Car Guaranteed',
      'Doorstep Pickup & Drop Included',
      'Complete RTO Formality Fast-track',
      '100% Free Practice Quiz App',
      'Unlimited Mock Driving Tests'
    ],
    recommendedFor: 'Complete novices with zero driving experience',
    popular: true
  },
  {
    id: 'c-refresher',
    title: 'Confidence Refresher Express',
    category: 'Short Course',
    badge: 'Fast Track',
    duration: '7 Days (7 Hours)',
    lessonsCount: 7,
    transmission: 'Manual & Automatic',
    price: 2499,
    originalPrice: 3200,
    rating: 4.88,
    reviewsCount: 680,
    features: [
      '7 Hours Focused Skill Polish',
      'Heavy Traffic Navigation Skills',
      'Parallel & Reverse Parking Mastery',
      'Night Driving Session Included',
      'Customized Weak-Spot Coaching'
    ],
    recommendedFor: 'License holders returning to driving after a break',
    popular: false
  },
  {
    id: 'c-women',
    title: 'Women-Only Safe Drive Program',
    category: 'Specialized',
    badge: 'Certified Female Trainers',
    duration: '21 Days (21 Hours)',
    lessonsCount: 21,
    transmission: 'Automatic & Manual',
    price: 5499,
    originalPrice: 6999,
    rating: 4.98,
    reviewsCount: 940,
    features: [
      '100% Top-Rated Female Instructors',
      'Patience-Focused Positive Environment',
      'Dual-Control SUV or Hatchback',
      'Emergency Preparedness & Breakdown Basics',
      'RTO Test Ride Along Support'
    ],
    recommendedFor: 'Women learners looking for comfort and safety',
    popular: true
  },
  {
    id: 'c-defensive',
    title: 'Defensive & Highway Driving',
    category: 'Advanced',
    badge: 'Safety First',
    duration: '10 Days (10 Hours)',
    lessonsCount: 10,
    transmission: 'Manual & Automatic',
    price: 3999,
    originalPrice: 4999,
    rating: 4.92,
    reviewsCount: 310,
    features: [
      'Expressway & Highway High-Speed Control',
      'Extreme Weather & Rain Operations',
      'Hazard Avoidance & Sudden Braking',
      'Blind Spot & Defensive Positioning',
      'Advanced Sensor & Dashcam Orientation'
    ],
    recommendedFor: 'Intermediate drivers wanting highway safety mastery',
    popular: false
  },
  {
    id: 'c-automatic',
    title: 'Automatic Transmission Specialist',
    category: 'Modern Driving',
    badge: 'Stress Free',
    duration: '15 Days (15 Hours)',
    lessonsCount: 15,
    transmission: 'Automatic Only',
    price: 4499,
    originalPrice: 5500,
    rating: 4.94,
    reviewsCount: 820,
    features: [
      'Smooth Automatic Gear Shift & Hill Hold',
      'Electric & Hybrid Vehicle Basics',
      'Urban Traffic Creep & Cruise Control',
      'Smart Park Assist Guidance',
      'Fast-Track RTO Test Booking'
    ],
    recommendedFor: 'City commuters opting for hassle-free automatic cars',
    popular: false
  },
  {
    id: 'c-twowheeler',
    title: 'Two-Wheeler & Scooter Safety',
    category: 'Motorcycle',
    badge: 'Quick Certification',
    duration: '7 Days (7 Hours)',
    lessonsCount: 7,
    transmission: 'Gearless & Geared',
    price: 1499,
    originalPrice: 1999,
    rating: 4.85,
    reviewsCount: 430,
    features: [
      'Balance & Slow-Speed Maneuvers',
      'Traffic Rules & Riding Gear Safety',
      'RTO Eight-Figure Track Preparation',
      'Scooter & Bike Option'
    ],
    recommendedFor: 'Riders wanting 2-wheeler endorsement',
    popular: false
  }
];

export const INSTRUCTORS = [
  {
    id: 'inst-1',
    name: 'Capt. Rajesh Sharma',
    title: 'Senior Master Instructor',
    gender: 'Male',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    experienceYears: 14,
    rating: 4.97,
    reviewsCount: 840,
    totalStudents: 1450,
    passRate: '98.5%',
    languages: ['English', 'Hindi', 'Punjabi'],
    specialization: 'Defensive Driving & Highway Control',
    transmissionSpecialty: 'Both',
    vehicleAssigned: 'Hyundai i20 (Dual-Control)',
    branch: 'Downtown Central',
    badge: 'Top Rated 2026',
    bio: 'Ex-military transport veteran with 14 years of teaching precision driving. Specialized in building calm confidence in anxious beginners.',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  },
  {
    id: 'inst-2',
    name: 'Priya Sundaram',
    title: 'Lead Female Driving Specialist',
    gender: 'Female',
    photo: 'https://images.unsplash.com/photo-1618151313441-bc79b11e5090?auto=format&fit=crop&w=400&q=80',
    experienceYears: 9,
    rating: 4.99,
    reviewsCount: 920,
    totalStudents: 1120,
    passRate: '99.2%',
    languages: ['English', 'Hindi', 'Tamil'],
    specialization: 'Women-Only & Automatic Cars',
    transmissionSpecialty: 'Automatic & Manual',
    vehicleAssigned: 'Tata Nexon EV (Dual-Control)',
    branch: 'Tech Park North',
    badge: 'Student Favorite',
    bio: 'Certified defensive driving expert with a passion for empowering female drivers. Patient, friendly, and structured training approach.',
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  {
    id: 'inst-3',
    name: 'Manoj Kumar',
    title: 'Advanced Traffic & Parallel Parking Coach',
    gender: 'Male',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    experienceYears: 11,
    rating: 4.91,
    reviewsCount: 610,
    totalStudents: 980,
    passRate: '97.8%',
    languages: ['English', 'Hindi', 'Gujarati'],
    specialization: 'Parallel Parking & City Heavy Traffic',
    transmissionSpecialty: 'Manual',
    vehicleAssigned: 'Suzuki Swift Dual-Control',
    branch: 'West End Suburbs',
    badge: 'Parking Master',
    bio: 'Specialist in complex tight parking, reverse maneuvers, and high-density urban traffic negotiation.',
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  {
    id: 'inst-4',
    name: 'Ananya Verma',
    title: 'RTO Testing & Refresher Specialist',
    gender: 'Female',
    photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80',
    experienceYears: 7,
    rating: 4.94,
    reviewsCount: 480,
    totalStudents: 740,
    passRate: '98.9%',
    languages: ['English', 'Hindi', 'Marathi'],
    specialization: 'RTO Track Test & First-Time License',
    transmissionSpecialty: 'Both',
    vehicleAssigned: 'Honda City Dual-Control',
    branch: 'Metro South Branch',
    badge: 'RTO Fast-Track',
    bio: 'Former RTO test evaluator turned instructor. Knows every nuance of the official driving test track to ensure first-time pass.',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat']
  }
];

export const VEHICLES = [
  {
    id: 'veh-1',
    name: 'Hyundai i20 Dual-Control',
    category: 'Premium Hatchback',
    transmission: 'Manual',
    fuel: 'Petrol',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
    dualControls: true,
    ncapRating: '5 Stars',
    registrationNo: 'MH-12-DV-4091',
    year: 2024,
    status: 'Available',
    lastService: '2026-07-15',
    nextServiceDue: '2026-10-15',
    fuelLevel: 85,
    branch: 'Downtown Central'
  },
  {
    id: 'veh-2',
    name: 'Tata Nexon EV (Electric)',
    category: 'Compact SUV',
    transmission: 'Automatic',
    fuel: 'Electric',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
    dualControls: true,
    ncapRating: '5 Stars (Global NCAP)',
    registrationNo: 'MH-12-EV-9012',
    year: 2025,
    status: 'Available',
    lastService: '2026-07-20',
    nextServiceDue: '2026-11-01',
    fuelLevel: 92,
    branch: 'Tech Park North'
  },
  {
    id: 'veh-3',
    name: 'Honda City Dual-Control',
    category: 'Sedan',
    transmission: 'Automatic',
    fuel: 'Petrol / Hybrid',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
    dualControls: true,
    ncapRating: '5 Stars',
    registrationNo: 'MH-12-HC-7711',
    year: 2024,
    status: 'Available',
    lastService: '2026-06-30',
    nextServiceDue: '2026-09-30',
    fuelLevel: 70,
    branch: 'Metro South Branch'
  },
  {
    id: 'veh-4',
    name: 'Suzuki Swift Dual-Control',
    category: 'Hatchback',
    transmission: 'Manual',
    fuel: 'CNG / Petrol',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
    dualControls: true,
    ncapRating: '4 Stars',
    registrationNo: 'MH-12-SW-3320',
    year: 2023,
    status: 'In Maintenance',
    lastService: '2026-07-28',
    nextServiceDue: '2026-08-05',
    fuelLevel: 50,
    branch: 'West End Suburbs'
  }
];

export const BRANCHES = [
  { id: 'b-1', name: 'Downtown Central', address: '104 Grand Avenue, City Center', phone: '+91 98765 11223' },
  { id: 'b-2', name: 'Tech Park North', address: 'Building 4, Cyber Highway', phone: '+91 98765 44556' },
  { id: 'b-3', name: 'West End Suburbs', address: '78 Pinecrest Road, Westside', phone: '+91 98765 77889' },
  { id: 'b-4', name: 'Metro South Branch', address: '12 South Station Boulevard', phone: '+91 98765 99001' }
];

export const STUDENT_PROFILE_MOCK = {
  id: 'stu-101',
  name: 'Aarav Mehta',
  email: 'aarav.m@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
  courseEnrolled: 'Complete Beginner Mastery',
  instructorAssigned: 'Capt. Rajesh Sharma',
  vehicleAssigned: 'Hyundai i20 Dual-Control',
  branch: 'Downtown Central',
  enrolledDate: '2026-07-10',
  totalLessons: 21,
  completedLessons: 12,
  progressPercentage: 57,
  drivingScore: 88,
  rtoStage: 'LL Issued — Practical Test Scheduled',
  nextLesson: {
    date: '2026-08-01',
    time: '08:00 AM - 09:00 AM',
    topic: 'Parallel Parking & S-Bend Reverse',
    instructor: 'Capt. Rajesh Sharma',
    pickup: 'Doorstep — 42 Lotus Park, Tower B'
  },
  payments: {
    totalFee: 4999,
    paidAmount: 3499,
    dueAmount: 1500,
    status: 'Partial (Installment 2 Due Aug 10)'
  },
  documents: [
    { name: 'Aadhaar Card / Govt ID', status: 'Verified', uploadDate: '2026-07-11', type: 'id' },
    { name: 'PAN Card / Tax ID', status: 'Verified', uploadDate: '2026-07-11', type: 'tax' },
    { name: 'Passport Size Photo', status: 'Verified', uploadDate: '2026-07-12', type: 'photo' },
    { name: 'Form 1A Medical Certificate', status: 'Verified', uploadDate: '2026-07-13', type: 'medical' },
    { name: 'Learning License (LL)', status: 'Approved by RTO', uploadDate: '2026-07-18', type: 'license', licenseNo: 'LL-2026-987410' }
  ]
};

export const SKILLS_CHECKLIST = [
  { id: 's1', name: 'Steering Wheel & Cockpit Ergonomics', score: 95, category: 'Basics', status: 'Mastered' },
  { id: 's2', name: 'Clutch Biting Point & Smooth Gear Shift', score: 90, category: 'Basics', status: 'Mastered' },
  { id: 's3', name: 'Traffic Sign Identification & Signal Compliance', score: 92, category: 'Rules', status: 'Mastered' },
  { id: 's4', name: 'Parallel Parking in Tight Spaces', score: 78, category: 'Maneuvers', status: 'In Progress' },
  { id: 's5', name: 'Reverse S-Bend Control', score: 75, category: 'Maneuvers', status: 'In Progress' },
  { id: 's6', name: 'Hill Stop & Slope Start (No Rollback)', score: 88, category: 'Control', status: 'Mastered' },
  { id: 's7', name: 'Multi-lane Roundabout Entry & Exit', score: 82, category: 'Traffic', status: 'In Progress' },
  { id: 's8', name: 'Night Driving & High-Beam Discipline', score: 70, category: 'Advanced', status: 'Pending' },
  { id: 's9', name: 'Highway Merge & Blind-Spot Checks', score: 85, category: 'Advanced', status: 'In Progress' },
  { id: 's10', name: 'Emergency ABS Braking', score: 94, category: 'Safety', status: 'Mastered' }
];

export const RTO_TIMELINE_STAGES = [
  { id: 1, title: 'Document Verification & Form 2', status: 'completed', date: 'Jul 12, 2026', note: 'All KYC & Medical certificates verified by DrivePulse admin.' },
  { id: 2, title: 'Learning License (LL) Online Test', status: 'completed', date: 'Jul 18, 2026', note: 'Passed RTO Quiz with 19/20 score. LL No: LL-2026-987410 issued.' },
  { id: 3, title: '30-Day Mandatory Driving Practice', status: 'current', date: 'In Progress (Day 14/30)', note: 'Completed 12 out of 21 practical lessons.' },
  { id: 4, title: 'Practical RTO Track Test Slot Booking', status: 'upcoming', date: 'Scheduled for Aug 15', note: 'RTO Vehicle & dual-control car reserved.' },
  { id: 5, title: 'Permanent Driver License Dispatched', status: 'upcoming', date: 'Estimated Aug 20', note: 'Smart card driver license sent to home address via SpeedPost.' }
];

export const MOCK_ADMIN_STUDENTS = [
  { id: 'ST-001', name: 'Aarav Mehta', course: 'Beginner Mastery', instructor: 'Capt. Rajesh Sharma', branch: 'Downtown Central', progress: 57, rtoStatus: 'LL Active', paid: '₹3,499 / ₹4,999', status: 'Active' },
  { id: 'ST-002', name: 'Sophia Chen', course: 'Women-Only Safe Drive', instructor: 'Priya Sundaram', branch: 'Tech Park North', progress: 85, rtoStatus: 'Test Booked', paid: '₹5,499 / ₹5,499', status: 'Active' },
  { id: 'ST-003', name: 'Rohan Deshmukh', course: 'Confidence Refresher', instructor: 'Manoj Kumar', branch: 'West End Suburbs', progress: 100, rtoStatus: 'DL Issued', paid: '₹2,499 / ₹2,499', status: 'Completed' },
  { id: 'ST-004', name: 'Elena Rostova', course: 'Automatic Specialist', instructor: 'Ananya Verma', branch: 'Metro South Branch', progress: 30, rtoStatus: 'LL Applied', paid: '₹2,000 / ₹4,499', status: 'Active' },
  { id: 'ST-005', name: 'Devansh Kapur', course: 'Defensive & Highway', instructor: 'Capt. Rajesh Sharma', branch: 'Downtown Central', progress: 10, rtoStatus: 'Doc Verification', paid: '₹3,999 / ₹3,999', status: 'New Enrolment' }
];

export const MOCK_LEADS_CRM = [
  { id: 'LD-101', name: 'Vikram Malhotra', phone: '+91 98200 11223', source: 'Google Search', course: 'Beginner Mastery', stage: 'Trial Booked', value: '₹4,999', notes: 'Wants morning slot doorstep pickup' },
  { id: 'LD-102', name: 'Neha Gupta', phone: '+91 97110 55443', source: 'Instagram Ad', course: 'Women-Only Safe Drive', stage: 'Inquiry', value: '₹5,499', notes: 'Requested female instructor only' },
  { id: 'LD-103', name: 'Deepak Verma', phone: '+91 98990 12345', source: 'Website Booking Widget', course: 'Automatic Specialist', stage: 'Follow Up Needed', value: '₹4,499', notes: 'International license conversion' },
  { id: 'LD-104', name: 'Kavita Roy', phone: '+91 99887 66554', source: 'Referral', course: 'Refresher Express', stage: 'Enrolled', value: '₹2,499', notes: 'Payment completed via GPay' }
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Sneha Kulkarni',
    role: 'Software Engineer',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    comment: 'I was terrified of city driving and hill stops! Priya ma’am was so calm and supportive. The dual-control car gave me total confidence. Passed my RTO test on the first try!',
    courseTaken: 'Women-Only Safe Drive Program',
    verified: true
  },
  {
    id: 't-2',
    name: 'Rohan Sharma',
    role: 'University Student',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
    comment: 'The online booking system and progress graphs are incredible. I could choose my instructor and track exactly which skills I needed to work on. 10/10 platform.',
    courseTaken: 'Complete Beginner Mastery',
    verified: true
  },
  {
    id: 't-3',
    name: 'Dr. Alok Nath',
    role: 'Senior Physician',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    comment: 'DrivePulse took care of all the tedious RTO paperwork, medical forms, and test slot bookings. Zero hassle, top-tier instructors.',
    courseTaken: 'Automatic Transmission Specialist',
    verified: true
  }
];

export const FAQS = [
  {
    q: 'How does doorstep pickup work?',
    a: 'Your assigned instructor will pick you up directly from your home, college, or office location at your scheduled session start time in the dual-control vehicle.'
  },
  {
    q: 'Are your vehicles equipped with dual controls?',
    a: 'Yes, 100% of DrivePulse training vehicles feature certified dual pedals (brake and clutch/accelerator override) on the instructor side for maximum safety.'
  },
  {
    q: 'Can I choose or switch my instructor?',
    a: 'Absolutely. You can select your preferred instructor based on rating, gender, language, and specialty during booking or request a change anytime via your Student Portal.'
  },
  {
    q: 'What happens if I need to reschedule a lesson?',
    a: 'You can reschedule any lesson free of charge up to 4 hours before the session start time directly from your Student Calendar.'
  },
  {
    q: 'How does DrivePulse assist with RTO License formalities?',
    a: 'We handle your Form 1A medical submission, Learning License test appointment, document verification, and book your final practical driving test track slot.'
  }
];
