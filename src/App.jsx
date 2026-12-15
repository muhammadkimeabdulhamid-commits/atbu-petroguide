```react
import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  BookOpen,
  GraduationCap,
  Library,
  ClipboardCheck,
  Calculator,
  LayoutDashboard,
  Users,
  MessageSquare,
  Award,
  Briefcase,
  ShieldCheck,
  Bell,
  LogOut,
  UserPlus,
  LogIn,
  Search,
  Bookmark,
  Download,
  Eye,
  Plus,
  Trash2,
  AlertTriangle,
  Send,
  Image as ImageIcon,
  Menu,
  X
} from 'lucide-react';

// ----------------------------------------------------------------------------
// 1. BRANDING, THEME & PROTECTED OWNER SUPER ADMINISTRATOR
// ----------------------------------------------------------------------------
const INITIAL_MEDIA_ASSETS = {
  atbuEmblem: {
    id: 'asset-atbu-emblem',
    name: 'ATBU Official Crest (1000242368.jpg)',
    sourceRef: '1000242368.jpg / Handbook Page 1',
    url: '',
    caption: 'Abubakar Tafawa Balewa University, Bauchi — Doctrina Mater Artium'
  },
  speLogo: {
    id: 'asset-spe-logo',
    name: 'SPE International Logo (1000242369.png)',
    sourceRef: '1000242369.png',
    url: '',
    caption: 'Society of Petroleum Engineers (SPE) Academic & Industry Alignment'
  },
  nuesaLogo: {
    id: 'asset-nuesa-logo',
    name: 'NUESA Engineering Emblem (1000242551.jpg)',
    sourceRef: '1000242551.jpg',
    url: '',
    caption: 'Nigerian Universities Engineering Students Association'
  },
  corenLogo: {
    id: 'asset-coren-logo',
    name: 'COREN Accreditation Banner (1000242553.jpg)',
    sourceRef: '1000242553.jpg',
    url: '',
    caption: 'Council for the Regulation of Engineering in Nigeria (COREN)'
  },
  heroBackground: {
    id: 'asset-hero-bg',
    name: 'Petroleum Field & Offshore Rig Visual (Handbook Cover p.1)',
    sourceRef: 'DPE STUDENTS HANDBOOK-PE-2024-2027-1.pdf (Page 1)',
    url: '',
    caption: 'Upstream & Offshore Petroleum Engineering — ATBU Bauchi'
  },
  academicBackground: {
    id: 'asset-academic-bg',
    name: 'Engineering Laboratory & Reservoir Systems Backdrop',
    sourceRef: 'Handbook Page 1 (Offshore & Drilling Imagery)',
    url: '',
    caption: 'Faculty of Engineering & Engineering Technology — Petroleum Engineering'
  }
};

const INITIAL_THEME_CONFIG = {
  primaryBarColor: '#0b2342',
  accentColor: '#0284c7',
  pageBackgroundColor: '#f8fafc',
  cardBackgroundColor: '#ffffff',
  cardBorderRadius: 'rounded-xl',
  compactLayout: false
};

const OWNER_SUPER_ADMIN_USER = {
  id: 'usr-owner-kime',
  fullName: 'Abdulhamid Muhammad Kime',
  email: 'muhammadkimeabdulhamid@gmail.com',
  phone: '09155702928',
  passwordHashOrRef: 'Kime@1909///',
  matricNo: '24/72573U/2',
  university: 'Abubakar Tafawa Balewa University, Bauchi',
  department: 'Petroleum Engineering',
  level: 300,
  admissionYear: '2024',
  role: 'SUPER_ADMIN',
  protectedOwner: true,
  verified: true,
  mentorApproved: true,
  suspended: false,
  emailVerified: true,
  referralCode: 'PETRO-OWNER-KIME',
  referredBy: null,
  points: 0,
  streakDays: 1,
  hideFromLeaderboard: false,
  hideGpaFromPublic: true,
  targetGpa: 5.0,
  targetCgpa: 5.0,
  registeredCourses: [],
  completedCourses: [],
  outstandingCourses: [],
  quizHistory: [],
  recentActivities: ['Initialized as Platform Owner & Super Administrator'],
  assignedMentorId: null,
  shareProgressWithMentor: false
};

// ----------------------------------------------------------------------------
// 2. HANDBOOK 2024–2027 ACADEMIC DATA & GRADING SCALE
// ----------------------------------------------------------------------------
const HANDBOOK_META = {
  institution: 'Abubakar Tafawa Balewa University (ATBU), Bauchi, Nigeria',
  faculty: 'Faculty of Engineering and Engineering Technology',
  department: 'Department of Petroleum Engineering',
  handbookTitle: 'Undergraduate Student’s Handbook (2024–2027)',
  degreeAward: 'B. Eng. (Petroleum Engineering)',
  verificationFlags: [
    {
      id: 'flag-1',
      area: '100L / 200L Course Codes & Units',
      detail:
        'Handbook tables list GNS 211 & GNS 221 in 100L, CS142 listed as 3 CU in table vs 2 units in description, and MTH122 listed as 4 CU in table vs 3 units in description. Flagged for departmental/Senate verification.'
    },
    {
      id: 'flag-2',
      area: '500L PEE 525 Research Project Credit Units',
      detail:
        '500L 2nd Semester table lists PEE 525 (Research Project) with LTP 006 and 6 CU, while the course description header states 3 UNITS over two semesters. Flagged for administrator/HOD verification.'
    },
    {
      id: 'flag-3',
      area: 'Probation & Withdrawal Thresholds',
      detail:
        'Section 6.3 states probation applies when CGPA is below 1.00 but above 0.25 (after first semester for UME), and below 0.25 leads to automatic withdrawal, while failing to reach 1.00 after probation leads to withdrawal/department change. Flagged for Senate regulation check.'
    },
    {
      id: 'flag-4',
      area: '100L to 200L Absorption Rule',
      detail:
        'Section 6.5 specifies a 40% average across Mathematics, Physics, and Chemistry courses in the School of Science and no more than 10 carry-over units.'
    }
  ]
};

const GRADE_SCALE = {
  A: { points: 5.0, label: 'Excellent', range: '70–100%' },
  B: { points: 4.0, label: 'Very Good', range: '60–69%' },
  C: { points: 3.0, label: 'Good', range: '50–59%' },
  D: { points: 2.0, label: 'Pass', range: '45–49%' },
  E: { points: 1.0, label: 'Fair', range: '40–44%' },
  F: { points: 0.0, label: 'Fail', range: '0–39%' }
};

const DEGREE_CLASSIFICATIONS = [
  { min: 4.5, max: 5.0, title: 'First Class (Honours)' },
  { min: 3.5, max: 4.49, title: 'Second Class (Hons) Upper Division' },
  { min: 2.4, max: 3.49, title: 'Second Class (Hons) Lower Division' },
  { min: 1.5, max: 2.39, title: 'Third Class' },
  { min: 1.0, max: 1.49, title: 'Pass' }
];

const INITIAL_CURRICULUM = [
  { id: 'c-101-1', code: 'GNS 111', title: 'Use of English I', level: 100, semester: 1, cu: 2, ltp: '2-0-0', prerequisites: [], category: 'Core', description: 'Grammar, sentence structure, concord, punctuation, note-taking principles, and indirect speech.', topics: ['Sentence Structure & Concord', 'Punctuation & Unity', 'Note-Taking & Precis'], flagged: false },
  { id: 'c-101-2', code: 'GNS 211', title: 'Information Science', level: 100, semester: 1, cu: 2, ltp: '2-0-0', prerequisites: [], category: 'Core', description: 'Libraries, information society, cataloguing, classification schemes (Dewey, LC), reference sources, and research methods.', topics: ['Information & Society', 'Cataloguing & Classification', 'Library Reference & Retrieval'], flagged: true },
  { id: 'c-101-3', code: 'CHM 111', title: 'General Chemistry I', level: 100, semester: 1, cu: 3, ltp: '1-2-3', prerequisites: [], category: 'Core', description: 'Physical quantities & SI units, mole concept, atomic/nuclear structure, quantum numbers, and chemical bonding.', topics: ['SI Units & Stoichiometry', 'Atomic & Nuclear Structure', 'Chemical Bonding & Shapes'], flagged: false },
  { id: 'c-101-4', code: 'MTH 112', title: 'Calculus I', level: 100, semester: 1, cu: 3, ltp: '0-1-2', prerequisites: [], category: 'Core', description: 'Real numbers, inequalities, functions, limits, continuity, differentiation rules, and integration techniques.', topics: ['Limits & Continuity', 'Differentiation Rules', 'Integration Techniques'], flagged: false },
  { id: 'c-102-1', code: 'GNS 121', title: 'Use of English Language II', level: 100, semester: 2, cu: 2, ltp: '2-0-0', prerequisites: [], category: 'Core', description: 'Comprehension techniques, paragraph and essay/letter writing, and research paper preparation/referencing.', topics: ['Comprehension & Precis', 'Essay & Letter Writing', 'Research Paper & Citations'], flagged: false },
  { id: 'c-102-4', code: 'CS 142', title: 'Introduction to Computer Science II', level: 100, semester: 2, cu: 3, ltp: '0-1-0', prerequisites: [], category: 'Core', description: 'History of digital computers, hardware/software, algorithms, flowcharts, programming basics, and commercial software.', topics: ['Hardware & Software', 'Algorithms & Flowcharts', 'Programming Basics'], flagged: true },
  { id: 'c-201-3', code: 'ME 213', title: 'Thermo sciences I', level: 200, semester: 1, cu: 2, ltp: '2-0-0', prerequisites: [], category: 'Core', description: 'Thermodynamic parameters, equations of state, first law, work/power, cycles, and second law/entropy.', topics: ['Equations of State', 'First Law & Energy Balances', 'Cycles & Entropy'], flagged: false },
  { id: 'c-202-7', code: 'PEE 221', title: 'Basic Petroleum Engineering', level: 200, semester: 2, cu: 2, ltp: '2-0-0', prerequisites: [], category: 'Core', description: 'History and overview of oil/gas industry, rock classification, petroleum geology, geophysics, drilling, reservoirs, production, processing, transport, and economics.', topics: ['Oil & Gas Overview', 'Geology, Drilling & Reservoirs', 'Production, Processing & Economics'], flagged: false },
  { id: 'c-202-9', code: 'EIT 230', title: 'Student Work Experience Practice (SWEP)', level: 200, semester: 2, cu: 2, ltp: '0-0-6', prerequisites: [], category: 'Core (Long Vacation)', description: '1–2 months industrial/workshop training during the long vacation at the end of 200 Level second semester.', topics: ['Workshop & Field Practice', 'Technical Logbook & Reporting'], flagged: false },
  { id: 'c-301-5', code: 'PEE 311', title: 'Petroleum Engineering Production I', level: 300, semester: 1, cu: 3, ltp: '3-0-0', prerequisites: [], category: 'Core', description: 'Oil/gas properties, Christmas tree, GOR, productivity index, IPR/VLP/choke performance, flow pressure losses, and artificial lift.', topics: ['Wellhead, GOR & Productivity Index', 'IPR, VLP & Choke Performance', 'Flow Pressure Losses & Artificial Lift'], flagged: false },
  { id: 'c-301-6', code: 'PEE 312', title: 'Drilling Engineering I', level: 300, semester: 1, cu: 3, ltp: '3-0-0', prerequisites: [], category: 'Core', description: 'Rotary drilling rigs, hoisting/power/rotating/circulating systems, drilling hydraulics, bits, drilling economics, and casing/wellhead basics.', topics: ['Rotary Rig Systems', 'Drilling Hydraulics', 'Bits, Costs & Casing Basics'], flagged: false },
  { id: 'c-301-7', code: 'PEE 313', title: 'Reservoir Engineering I', level: 300, semester: 1, cu: 3, ltp: '3-0-0', prerequisites: [], category: 'Core', description: 'Reservoir fluid thermodynamics, PVT properties, gas/oil phase behavior, Rs/GOR, flash/differential expansion, and material balance.', topics: ['PVT Properties', 'Phase Behavior', 'Flash/Differential & Material Balance'], flagged: false },
  { id: 'c-302-4', code: 'PEE 321', title: 'Well Engineering', level: 300, semester: 2, cu: 3, ltp: '3-0-0', prerequisites: [], category: 'Core', description: 'Well completion design, tubing types/equipment/calculations, wireline operations, packers, multiple completions, wellheads, and perforation.', topics: ['Tubing, Packers & Completions', 'Wireline & Wellheads', 'Perforation'], flagged: false },
  { id: 'c-302-9', code: 'EIT 330', title: 'Student Industrial Work Experience Scheme (SIWES I)', level: 300, semester: 2, cu: 2, ltp: '0-0-6', prerequisites: [], category: 'Core (Long Vacation)', description: '1–2 months industrial training during the long vacation at the end of 300 Level second semester.', topics: ['Industry Attachment Operations', 'Technical Training Report'], flagged: false },
  { id: 'c-401-5', code: 'PEE 413', title: 'Drilling Engineering II', level: 400, semester: 1, cu: 3, ltp: '3-0-0', prerequisites: ['PEE 312'], category: 'Core', description: 'Blowout prevention & BOP stacks, kick detection/kill methods, cementing, and fishing operations.', topics: ['Well Control & BOPs', 'Cementing Design', 'Fishing Operations'], flagged: false },
  { id: 'c-401-9', code: 'PEE 417', title: 'Reservoir Engineering II', level: 400, semester: 1, cu: 3, ltp: '3-0-0', prerequisites: ['PEE 313'], category: 'Core', description: 'PVT analysis, volumetric/material balance reserves estimation, Darcy flow in porous media, steady/transient radial flow, displacement, and well performance.', topics: ['Reserves & Material Balance', 'Darcy & Radial Flow', 'Displacement & Well Performance'], flagged: false },
  { id: 'c-402-1', code: 'EIT 430', title: 'Student Industrial Work Experience Scheme (SIWES II)', level: 400, semester: 2, cu: 4, ltp: '0-0-6', prerequisites: ['Max 12 units outstanding courses'], category: 'Core', description: 'Industry-linked assignments under direct university supervision assessed via industrial training, group/industrial design projects, seminars, reports, and supervisor evaluation.', topics: ['Industrial Training Placement', 'Design Projects & Seminars', 'Supervisor Assessment'], flagged: false },
  { id: 'c-502-4', code: 'PEE 524', title: 'Reservoir Modelling & Simulation', level: 500, semester: 2, cu: 3, ltp: '3-0-0', prerequisites: [], category: 'Core', description: 'Simulation fundamentals, Darcy flow discretization, finite difference equations, linear solver matrices, fluid/rock/production data preparation, and history matching.', topics: ['Finite Difference Discretization', 'Linear Solvers & Input Data', 'History Matching'], flagged: false },
  { id: 'c-502-5', code: 'PEE 525', title: 'Research Project', level: 500, semester: 2, cu: 6, ltp: '0-0-6', prerequisites: [], category: 'Core (Two-Semester Project)', description: 'Individual petroleum engineering research project spanning two semesters with three graded seminars and external examiner defense.', topics: ['Methodology & Investigation', 'Graded Seminars', 'Thesis & External Defense'], flagged: true }
];

// ----------------------------------------------------------------------------
// 3. INITIAL COLLECTIONS & STORAGE HELPERS
// ----------------------------------------------------------------------------
const INITIAL_RESOURCES = [];
const INITIAL_QUESTIONS = [];
const INITIAL_MENTORS = [];
const INITIAL_POSTS = [];

const INITIAL_INDUSTRIAL_ITEMS = [
  {
    id: 'ind-1',
    track: 'SWEP (EIT 230)',
    title: 'End of 200 Level — Student Work Experience Practice (1–2 Months)',
    type: 'Departmental Handbook Requirement',
    detail: '2 Credit Units (0-0-6). Undertaken during the long vacation after 200 Level 2nd Semester in workshop/engineering practice.'
  },
  {
    id: 'ind-2',
    track: 'SIWES I (EIT 330)',
    title: 'End of 300 Level — Student Industrial Work Experience Scheme I (1–2 Months)',
    type: 'Departmental Handbook Requirement',
    detail: '2 Credit Units (0-0-6). Undertaken during the long vacation after 300 Level 2nd Semester with industry exposure.'
  },
  {
    id: 'ind-3',
    track: 'SIWES II (EIT 430)',
    title: '400 Level 2nd Semester — Industry-Linked & University-Supervised Attachment',
    type: 'Departmental Handbook Requirement',
    detail: '4 Credit Units (0-0-6; prerequisite: max 12 units outstanding courses). Assessed via industrial training, group/industrial design projects, seminars, reports, and supervisor evaluation.'
  },
  {
    id: 'ind-4',
    track: 'Career & Industry Guidance',
    title: 'Technical CV, SPE Student Chapter & Field Readiness',
    type: 'Supplementary Career Guidance',
    detail: 'Prepare an engineering CV highlighting lab competencies, numerical/simulation skills, HSE/PTW awareness, and SPE participation (distinct from official ATBU Senate requirements).'
  }
];

const INITIAL_POINTS_CONFIG = {
  completeLearningActivity: 15,
  completeQuiz: 25,
  helpFellowStudent: 20,
  participateMentorship: 30,
  shareApprovedMaterial: 35,
  participateDiscussion: 10,
  successfulReferral: 50
};

const STORAGE_KEY = 'atbu_petroguide_state_v1';
const CLOUD_CONFIG_KEY = 'atbu_petroguide_cloud_v1';

function readCloudConfig() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { mode: 'LOCAL', endpointUrl: '', apiKey: '' };
    }
    const raw = window.localStorage.getItem(CLOUD_CONFIG_KEY);
    if (!raw) return { mode: 'LOCAL', endpointUrl: '', apiKey: '' };
    const parsed = JSON.parse(raw);
    return {
      mode: parsed?.mode || 'LOCAL',
      endpointUrl: parsed?.endpointUrl || '',
      apiKey: parsed?.apiKey || ''
    };
  } catch {
    return { mode: 'LOCAL', endpointUrl: '', apiKey: '' };
  }
}

function readPersistedState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function getDegreeClassification(cgpa) {
  if (typeof cgpa !== 'number' || Number.isNaN(cgpa)) return 'N/A';
  if (cgpa < 1.0) return 'Below Minimum Pass / Probation or Withdrawal Review (See Handbook Sec. 6.3 & 6.6)';
  const found = DEGREE_CLASSIFICATIONS.find((d) => cgpa >= d.min && cgpa <= d.max);
  return found ? found.title : 'Unclassified (Verify with Department)';
}

function BrandCrest({ asset, size = 42, showSubtext = false, accentColor = '#38bdf8' }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {asset?.url ? (
        <img
          src={asset.url}
          alt={asset.name}
          style={{ width: size, height: size, borderColor: accentColor }}
          className="rounded-full object-cover border-2 bg-white shrink-0"
        />
      ) : (
        <div
          style={{ width: size, height: size, borderColor: accentColor }}
          className="rounded-full bg-white border-2 flex items-center justify-center shrink-0 overflow-hidden"
          title={asset?.name || 'ATBU Emblem'}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="46" fill="#0f294a" stroke={accentColor} strokeWidth="3" />
            <circle cx="50" cy="50" r="38" fill="#ffffff" />
            <rect x="20" y="42" width="60" height="16" fill="#15803d" />
            <path d="M35 32 H65 V62 H35 Z" fill="#facc15" stroke="#0f294a" strokeWidth="2.5" />
            <line x1="50" y1="32" x2="50" y2="62" stroke="#0f294a" strokeWidth="2" />
            <circle cx="50" cy="22" r="6" fill="#f59e0b" />
            <text x="50" y="83" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f294a">
              ATBU BAUCHI
            </text>
          </svg>
        </div>
      )}
      {showSubtext && (
        <div className="leading-tight text-left">
          <div className="font-bold tracking-wide text-sm sm:text-base">ATBU PETROGUIDE</div>
          <div className="text-[11px] text-sky-200 hidden sm:block">
            Petroleum Engineering • ATBU Bauchi
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// MAIN APPLICATION COMPONENT
// ----------------------------------------------------------------------------
export default function App() {
  const persisted = useMemo(() => readPersistedState(), []);
  const [cloudConfig, setCloudConfig] = useState(() => readCloudConfig());
  const [cloudSyncStatus, setCloudSyncStatus] = useState('Local Browser Storage');
  const isApplyingRemoteRef = useRef(false);

  const [mediaAssets, setMediaAssets] = useState(() => ({
    ...INITIAL_MEDIA_ASSETS,
    ...(persisted?.mediaAssets || {})
  }));
  const [themeConfig] = useState(() => ({
    ...INITIAL_THEME_CONFIG,
    ...(persisted?.themeConfig || {})
  }));

  const [superAdminClaimedBy] = useState(
    () => persisted?.superAdminClaimedBy || OWNER_SUPER_ADMIN_USER.id
  );
  const [users, setUsers] = useState(() => {
    const savedUsers = Array.isArray(persisted?.users) ? persisted.users : [];
    const existingOwner = savedUsers.find(
      (u) => u && (u.id === OWNER_SUPER_ADMIN_USER.id || u.protectedOwner)
    );
    const normalizedOwner = {
      ...OWNER_SUPER_ADMIN_USER,
      ...(existingOwner || {}),
      id:  OWNER_SUPER_ADMIN_USER.id,
      id: OWNER_SUPER_ADMIN_USER.id,
email: OWNER_SUPER_ADMIN_USER.email,
passwordHashOrRef: OWNER_SUPER_ADMIN_USER.passwordHashOrRef,
role: 'SUPER_ADMIN',
protectedOwner: true,
suspended: false
};
const others = savedUsers.filter(
(u) => u && u.id !== OWNER_SUPER_ADMIN_USER.id && !u.protectedOwner
);
return [normalizedOwner, ...others];
});
const [currentUserId, setCurrentUserId] = useState(null);
const currentUser = useMemo(
() => users.find((u) => u.id === currentUserId) || null,
[users, currentUserId]
);
const [activeTab, setActiveTab] = useState('landing');
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const [authModalMode, setAuthModalMode] = useState(null);
const [toast, setToast] = useState(null);
const [authForm, setAuthForm] = useState({
fullName: '',
email: '',
password: '',
matricNo: '',
university: 'Abubakar Tafawa Balewa University, Bauchi',
department: 'Petroleum Engineering',
level: 100,
admissionYear: '2024',
category: 'STUDENT',
referralCode: ''
});
const [curriculum] = useState(INITIAL_CURRICULUM);
const [selectedLevel, setSelectedLevel] = useState(300);
const [selectedSemester, setSelectedSemester] = useState(1);
const filteredCourses = useMemo(
() =>
curriculum.filter(
(c) => Number(c.level) === Number(selectedLevel) && Number(c.semester) === Number(selectedSemester)
),
[curriculum, selectedLevel, selectedSemester]
);
return (
<div style={{ backgroundColor: themeConfig.pageBackgroundColor }} className="min-h-screen text-slate-900">
<header style={{ backgroundColor: themeConfig.primaryBarColor }} className="text-white px-4 py-3 flex items-center justify-between">
<div className="flex items-center gap-2">
<button onClick={() => setMobileMenuOpen((v) => !v)} className="lg:hidden p-1.5 rounded bg-white/10">
{mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
</button>
<BrandCrest asset={mediaAssets.atbuEmblem} size={38} showSubtext accentColor={themeConfig.accentColor} />
</div>
<div className="text-xs">{cloudSyncStatus} • Users: {users.length}</div>
</header>
<main className="max-w-6xl mx-auto p-4 space-y-4">
<div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-2 items-center justify-between">
<div>
<h1 className="text-lg font-bold text-[#0b2342]">{HANDBOOK_META.department}</h1>
<p className="text-xs text-slate-600">{HANDBOOK_META.handbookTitle}</p>
</div>
<div className="flex gap-2">
{[100, 200, 300, 400, 500].map((lvl) => (
<button
key={lvl}
onClick={() => setSelectedLevel(lvl)}
className={px-3 py-1 rounded text-xs font-semibold ${ selectedLevel === lvl ? 'bg-[#0b2342] text-white' : 'bg-slate-100 text-slate-700' }}
>
{lvl}L
</button>
))}
{[1, 2].map((sem) => (
<button
key={sem}
onClick={() => setSelectedSemester(sem)}
className={px-3 py-1 rounded text-xs font-semibold ${ selectedSemester === sem ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700' }}
>
Sem {sem}
</button>
))}
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
{filteredCourses.map((course) => (
<div key={course.id} className="bg-white border border-slate-200 rounded-xl p-4">
<div className="text-xs font-mono font-bold text-[#0b2342]">
{course.code} • {course.cu} CU ({course.ltp})
</div>
<div className="font-bold text-sm mt-1">{course.title}</div>
<p className="text-xs text-slate-600 mt-1">{course.description}</p>
</div>
))}
</div>
</main>
</div>
);
}
