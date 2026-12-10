export type ExperienceCategory = 'all' | 'sales' | 'banking' | 'leadership';

export interface ExperienceRole {
  id: string;
  role: string;
  organization: string;
  website?: string;
  subUnit?: string;
  location: string;
  period: string;
  duration: string;
  category: Exclude<ExperienceCategory, 'all'>;
  categoryLabel: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  appliedSkills: string[];
}

export interface CompetencyItem {
  id: string;
  name: string;
  category: 'client' | 'digital';
  categoryLabel: string;
  summary: string;
  context: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  stream?: string;
  gradeLabel: string;
  gradeValue: string;
  gradeScale: string;
}

export const PROFILE = {
  brandName: 'ShopBridge',
  fullName: 'MD. ABDUL HANNAN',
  displayName: 'Md. Abdul Hannan',
  initials: 'MAH',
  kicker: 'Executive Portfolio',
  availability: 'Open to Professional Opportunities',
  title: 'Sales Executive | Customer Service Professional',
  heroQuote: 'Building Strong Client Relationships, Delivering Service Excellence & Driving Growth.',
  heroIntro:
    'Dedicated sales and customer service professional with experience in client communication, banking-process customer support, team supervision, and business operations. Committed to delivering excellent customer experiences and contributing to organizational growth.',
  aboutIntro:
    'I am a dedicated professional with experience in sales, customer service, banking-process operations, team supervision, and teaching. Throughout my career, I have developed strong communication, customer handling, problem-solving, and organizational skills. I enjoy working with people, understanding their needs, and providing practical solutions.',
  location: 'Doleswar, South Keraniganj, Dhaka-1311',
  phones: ['01879794556', '01998360629'],
  email: 'mdhannanbabu34@gmail.com',
  currentRole: 'Sales Executive Officer',
  currentCompany: 'Kodevio',
  currentCompanyUrl: 'https://www.kodevio.com/',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_4.19.28_PM_e5931901.jpeg',
  cvUrl: '/assets/aistudio/Md_Abdul_Hannan_Modern_Font_CV_75b93eb9.pdf',
  cvDownloadName: 'Md_Abdul_Hannan_CV.pdf',
};

export const CAREER_METRICS = [
  {
    value: '10+ Years',
    label: 'Career Span',
    detail: 'Continuous experience from Feb 2015 to Present',
  },
  {
    value: '3.7+ Years',
    label: 'Banking Process CSO',
    detail: 'Islami Bank Bangladesh PLC Process, Motijheel',
  },
  {
    value: '5 Roles',
    label: 'Cross-Sector Depth',
    detail: 'Kodevio, Betopia, Banking CSO, Teaching & CSRM',
  },
  {
    value: 'ACS Certified',
    label: 'BACCO & SEIP Training',
    detail: 'Advance Customer Service at Genex Infosys Ltd.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'sales-communication',
    title: 'Sales & Client Communication',
    description:
      'Executing structured client outreach, relationship follow-ups, and service-driven sales engagement to support sustainable business growth.',
  },
  {
    id: 'crm',
    title: 'Customer Relationship Management',
    description:
      'Understanding client requirements attentively, resolving inquiries with empathy, and building lasting trust across every touchpoint.',
  },
  {
    id: 'banking-support',
    title: 'Banking Process Customer Support',
    description:
      'Nearly four years maintaining compliance, precision, and clear client guidance inside a structured banking-process environment.',
  },
  {
    id: 'team-supervision',
    title: 'Team Coordination & Supervision',
    description:
      'Guiding day-to-day operational workflows, coordinating team responsibilities, and maintaining disciplined execution standards.',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'kodevio-sales',
    role: 'Sales Executive Officer',
    organization: 'Kodevio',
    website: 'https://www.kodevio.com/',
    location: 'Dhaka, Bangladesh',
    period: '01 November 2026 – Present',
    duration: 'Current Role',
    category: 'sales',
    categoryLabel: 'Sales & Client Relations',
    isCurrent: true,
    summary:
      'Leading client acquisition, consultative sales communication, and relationship-driven business growth at Kodevio.',
    responsibilities: [
      'Manage end-to-end sales activities and executive client communication.',
      'Drive business growth through proactive customer engagement, timely follow-ups, and service-focused consultations.',
      'Collaborate closely with cross-functional teams to achieve company objectives and client satisfaction.',
    ],
    appliedSkills: ['Sales & Customer Service', 'Client Communication', 'Google Workspace', 'Team Coordination'],
  },
  {
    id: 'betopia-sales',
    role: 'Sales Executive Officer',
    organization: 'Betopia Group of Ltd.',
    location: 'Dhaka, Bangladesh',
    period: '01 August 2025 – 31 October 2026',
    duration: '1 Year 3 Months',
    category: 'sales',
    categoryLabel: 'Sales & Client Relations',
    summary:
      'Handled client-facing sales operations, proactive engagement, and collaborative goal delivery across corporate business initiatives.',
    responsibilities: [
      'Handle sales-related activities and professional client communication.',
      'Support business growth through customer engagement, follow-up and service-oriented communication.',
      'Work collaboratively with team members to meet assigned responsibilities and business objectives.',
    ],
    appliedSkills: ['Sales & Customer Service', 'Client Communication', 'Google Workspace', 'Team Coordination'],
  },
  {
    id: 'genex-cso',
    role: 'Customer Service Officer (CSO)',
    organization: 'Genex Infosys Ltd.',
    subUnit: 'Islami Bank Bangladesh PLC Process',
    location: 'Motijheel, Dhaka',
    period: '12 December 2021 – 18 September 2025',
    duration: '3 Years 9 Months',
    category: 'banking',
    categoryLabel: 'Banking Process Support',
    summary:
      'Delivered frontline banking-process customer service, structured query resolution, and compliant client assistance for Islami Bank Bangladesh PLC operations.',
    responsibilities: [
      'Provided customer service and handled client queries in a professional manner.',
      'Supported customers through clear communication and service-focused problem solving.',
      'Maintained professional standards in a structured banking-process environment.',
    ],
    appliedSkills: ['Customer Handling', 'Banking Process Support', 'Client Communication', 'MS Word & Excel'],
  },
  {
    id: 'doleshwar-teacher',
    role: 'Assistant Teacher',
    organization: 'Doleshwar Islamia Hafezya Madrasha',
    location: 'South Keraniganj, Dhaka',
    period: '01 January 2016 – 30 November 2021',
    duration: '5 Years 11 Months',
    category: 'leadership',
    categoryLabel: 'Education & Mentorship',
    summary:
      'Guided student development through structured classroom instruction, daily academic coordination, and clear interpersonal communication.',
    responsibilities: [
      'Supported students through classroom teaching and day-to-day academic activities.',
      'Communicated clearly with students and contributed to a disciplined learning environment.',
    ],
    appliedSkills: ['Clear Communication', 'Presentation & Multimedia', 'Mentorship & Discipline'],
  },
  {
    id: 'csrm-supervisor',
    role: 'Supervisor',
    organization: 'CSRM',
    location: 'Bangladesh',
    period: '01 February 2015 – 31 December 2015',
    duration: '11 Months',
    category: 'leadership',
    categoryLabel: 'Operations & Supervision',
    summary:
      'Oversaw daily operational activities and team coordination to ensure reliable workflow continuity and timely task completion.',
    responsibilities: [
      'Supervised day-to-day activities and supported team coordination.',
      'Helped maintain smooth workflow and completion of assigned responsibilities.',
    ],
    appliedSkills: ['Team Coordination & Supervision', 'Workflow Management', 'Operational Support'],
  },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    id: 'sales-service',
    name: 'Sales & Customer Service',
    category: 'client',
    categoryLabel: 'Client & Operations',
    summary: 'Service-oriented sales execution, consultative follow-ups, and long-term account retention.',
    context: 'Applied daily at Kodevio, Betopia Group of Ltd., and Genex Infosys Ltd.',
  },
  {
    id: 'client-comm',
    name: 'Client Communication',
    category: 'client',
    categoryLabel: 'Client & Operations',
    summary: 'Clear, empathetic, and professional verbal and written communication across diverse client profiles.',
    context: 'Honed across banking support, corporate sales, and classroom instruction.',
  },
  {
    id: 'customer-handling',
    name: 'Customer Handling',
    category: 'client',
    categoryLabel: 'Client & Operations',
    summary: 'Structured problem solving, calm inquiry resolution, and adherence to service-level standards.',
    context: '3.7+ years supporting Islami Bank Bangladesh PLC customer processes.',
  },
  {
    id: 'team-supervision',
    name: 'Team Coordination & Supervision',
    category: 'client',
    categoryLabel: 'Client & Operations',
    summary: 'Coordinating daily team workflows, delegating responsibilities, and maintaining operational discipline.',
    context: 'Built as Supervisor at CSRM and collaborative officer at Kodevio & Betopia Group.',
  },
  {
    id: 'ms-office',
    name: 'MS Word, Excel & PowerPoint',
    category: 'digital',
    categoryLabel: 'Digital & Productivity',
    summary: 'Preparing structured business documents, operational spreadsheets, tracking logs, and client decks.',
    context: 'Core daily business support suite across administrative and sales workflows.',
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    category: 'digital',
    categoryLabel: 'Digital & Productivity',
    summary: 'Collaborative cloud documentation, shared reporting sheets, scheduling, and business email management.',
    context: 'Used for agile cross-team coordination and client follow-up tracking.',
  },
  {
    id: 'presentation-multimedia',
    name: 'Presentation & Multimedia',
    category: 'digital',
    categoryLabel: 'Digital & Productivity',
    summary: 'Structuring visual presentations and clear instructional or client-facing multimedia materials.',
    context: 'Supports sales briefings and structured educational delivery.',
  },
  {
    id: 'internet-research',
    name: 'Internet Browsing & Research',
    category: 'digital',
    categoryLabel: 'Digital & Productivity',
    summary: 'Efficient market research, prospect intelligence gathering, and rapid verification of client data.',
    context: 'Enables informed sales outreach and thorough operational preparation.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'bss',
    degree: 'Bachelor of Social Science (BSS)',
    institution: 'R. K. Chowdhury University and College',
    year: '2023',
    gradeLabel: 'CGPA',
    gradeValue: '3.38',
    gradeScale: 'out of 4.00',
  },
  {
    id: 'diploma-med',
    degree: 'Diploma in Medical Technology',
    institution: 'NYDASA Institute of Medical Technology',
    year: '2022',
    gradeLabel: 'Result',
    gradeValue: '3.80',
    gradeScale: 'out of 4.00',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Doleshwar Abdul Mannan Adarsha Mahabidyalaya',
    year: '2014',
    stream: 'Science',
    gradeLabel: 'GPA',
    gradeValue: '4.10',
    gradeScale: 'out of 5.00',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Doleshwar Adarsha High School',
    year: '2012',
    stream: 'Science',
    gradeLabel: 'GPA',
    gradeValue: '4.69',
    gradeScale: 'out of 5.00',
  },
];

export const TRAINING_ITEM = {
  title: 'Advance Customer Service (ACS)',
  provider: 'Genex Infosys Ltd.',
  program: 'Under BACCO & SEIP',
  description:
    'Specialized professional training covering enterprise customer service standards, structured client handling, banking-process etiquette, and service-focused problem resolution.',
};

export const LANGUAGES = [
  { language: 'Bangla', proficiency: 'Native / Fluent' },
  { language: 'English', proficiency: 'Working Proficiency' },
];

export const INTERESTS = [
  'Travelling',
  'Reading books',
  'Tree planting',
  'Art',
  'Playing cricket',
  'Exploring new technologies & AI',
];
