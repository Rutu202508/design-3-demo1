export interface AcademicStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  distinction: string;
  thesisOrFocus: string;
}

export interface CareerMilestone {
  id: string;
  period: string;
  role: string;
  institution: string;
  location: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface LeadershipInitiative {
  id: string;
  category: string;
  title: string;
  metric: string;
  metricLabel: string;
  description: string;
  outcomes: string[];
}

export type ResearchDomain =
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Cloud Computing'
  | 'Cybersecurity';

export interface ResearchPaper {
  id: string;
  title: string;
  year: number;
  publicationType: 'Journal Article' | 'IEEE Conference' | 'Book Chapter';
  venue: string;
  domain: ResearchDomain;
  authors: string;
  citationCount: number;
  sampleIdentifier: string;
  abstract: string;
}

export interface PatentItem {
  id: string;
  title: string;
  status: 'Granted' | 'Published';
  applicationNo: string;
  year: string;
  domain: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & Edge Systems' | 'Cloud & Security' | 'Institutional Innovation';
  year: string;
  partner: string;
  funding: string;
  image: string;
  imageAlt: string;
  summary: string;
  deliverables: string[];
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  conferringBody: string;
  category: string;
  description: string;
}

export interface MembershipItem {
  id: string;
  organization: string;
  grade: string;
  since: string;
  code: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface KeynoteItem {
  id: string;
  year: string;
  event: string;
  location: string;
  topic: string;
  role: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Academic Events' | 'Conferences' | 'Workshops' | 'Institutional Activities';
  date: string;
  location: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const IMAGES = {
  portrait: '/src/assets/images/principal_portrait_1796309205148.jpg',
  campus: '/src/assets/images/campus_architecture_1796309206010.jpg',
  aiLab: '/src/assets/images/ai_research_lab_1796309206572.jpg',
  keynote: '/src/assets/images/keynote_symposium_1796309208077.jpg',
  robotics: '/src/assets/images/industry_robotics_project_1796309207662.jpg',
  convocation: '/src/assets/images/convocation_excellence_1796309208578.jpg',
} as const;

export const profileData = {
  isFictionalDemo: true,
  demoNotice:
    'Fictional demonstration profile created for portfolio showcase purposes. Names, publications, and institutional records are realistic sample entries.',

  identity: {
    name: 'Dr. Aarav Deshmukh',
    credentials: 'Ph.D. (Computer Engineering)',
    designation: 'Principal & Professor',
    department: 'Department of Computer Engineering',
    institution: 'Vishwakarma Institute of Engineering & Technology, Pune',
    shortInstitution: 'VIET Pune',
    location: 'Pune, Maharashtra, India',
    heroTagline:
      'Leading academic excellence through innovation, research, and transformative engineering education.',
    executiveSummary:
      'Academic leader, computer engineering scholar, and institutional architect with over two decades of teaching, funded research, and higher-education governance in Pune. Dedicated to bridging foundational engineering theory with industry-ready innovation and ethical leadership.',
    email: 'aarav.deshmukh@example.com',
    linkedinUrl: 'https://www.linkedin.com/in/your-profile/',
    officeHours: 'Monday to Friday, 10:00 AM – 5:00 PM IST',
    officeAddress:
      'Office of the Principal, Administrative Block, Vishwakarma Institute of Engineering & Technology, Kondhwa Academic Campus, Pune 411048',
    portrait: IMAGES.portrait,
    campusImage: IMAGES.campus,
    cvFileName: 'Dr_Aarav_Deshmukh_Official_CV.pdf',
  },

  stats: [
    {
      id: 'experience',
      value: 22,
      suffix: '+',
      label: 'Years of Experience',
      context: 'Teaching, Research & Academic Governance',
    },
    {
      id: 'publications',
      value: 35,
      suffix: '+',
      label: 'Research Publications',
      context: 'Peer-Reviewed Journals & IEEE Conferences',
    },
    {
      id: 'projects',
      value: 18,
      suffix: '+',
      label: 'Projects & Collaborations',
      context: 'Industry R&D Grants & Innovation Labs',
    },
    {
      id: 'awards',
      value: 12,
      suffix: '+',
      label: 'Awards & Recognitions',
      context: 'National Academic & Institutional Honours',
    },
  ] as AcademicStat[],

  about: {
    quote:
      'An engineering institution fulfills its highest calling not merely when students master tools, but when they learn to question assumptions, build with conscience, and serve society through disciplined inquiry.',
    biography: [
      'Dr. Aarav Deshmukh serves as the Principal and Professor of Computer Engineering at Vishwakarma Institute of Engineering & Technology, Pune. Over a career spanning twenty-two years across undergraduate instruction, doctoral mentorship, and institutional leadership, he has helped shape outcome-based engineering curricula that unite rigorous mathematical foundations with applied systems design.',
      'Before assuming the Principalship, Dr. Deshmukh led the Department of Computer Engineering and subsequently served as Dean of Research & Development, establishing multidisciplinary centers of excellence in Artificial Intelligence, Resilient Cloud Architectures, and Cyber-Physical Security. His administrative philosophy prioritizes faculty autonomy, transparent academic governance, and sustained industry-academia partnership.',
      'As an educator and researcher, he has guided doctoral scholars and postgraduate teams across machine learning systems, distributed cloud telemetry, and lightweight cryptographic protocols, fostering a campus culture where curiosity and civic responsibility advance together.',
    ],
    vision:
      'To cultivate an engineering ecosystem recognized nationally for research-driven pedagogy, ethical technological leadership, and graduates equipped to solve complex societal and industrial challenges.',
    mission: [
      'Embed inquiry-based learning, open laboratory access, and interdisciplinary capstone research from the first undergraduate year.',
      'Empower faculty scholars through seed research fellowships, global conference grants, and collaborative industry residencies.',
      'Maintain uncompromising standards in accreditation, inclusive student mentorship, and sustainable campus innovation.',
    ],
    philosophyPillars: [
      {
        index: '01',
        title: 'Pedagogical Rigour',
        summary:
          'Aligning Outcome-Based Education (OBE) with studio-style engineering design reviews so students connect theory directly to verifiable prototypes.',
      },
      {
        index: '02',
        title: 'Research-Led Mentorship',
        summary:
          'Integrating undergraduate and postgraduate cohorts into funded faculty laboratories to nurture early scientific authorship and patent thinking.',
      },
      {
        index: '03',
        title: 'Industry Co-Creation',
        summary:
          'Replacing passive campus placements with long-horizon R&D consortia, sponsored laboratories, and joint problem-solving clinics.',
      },
      {
        index: '04',
        title: 'Transparent Governance',
        summary:
          'Championing shared faculty decision-making, measurable quality benchmarks, and empathetic student support systems.',
      },
    ] as PhilosophyPillar[],
  },

  education: [
    {
      id: 'phd',
      degree: 'Doctor of Philosophy (Ph.D.)',
      field: 'Computer Engineering',
      institution: 'Savitribai Phule Pune University (SPPU)',
      location: 'Pune, Maharashtra',
      year: '2012',
      distinction: 'Awarded with Unanimous Examiner Commendation',
      thesisOrFocus:
        'Doctoral Dissertation (Sample): "Adaptive Anomaly Detection and Trust-Aware Routing Frameworks for Distributed Cloud-Edge Infrastructures"',
    },
    {
      id: 'mtech',
      degree: 'Master of Technology (M.Tech.)',
      field: 'Computer Engineering',
      institution: 'College of Engineering Pune (COEP)',
      location: 'Pune, Maharashtra',
      year: '2006',
      distinction: 'First Class with Distinction · University Merit Rank 2',
      thesisOrFocus:
        'Specialization in Distributed Systems, Machine Intelligence, and High-Performance Network Security.',
    },
    {
      id: 'be',
      degree: 'Bachelor of Engineering (B.E.)',
      field: 'Computer Engineering',
      institution: 'Government College of Engineering, Karad',
      location: 'Karad, Maharashtra',
      year: '2003',
      distinction: 'First Class with Distinction · Departmental Gold Medalist',
      thesisOrFocus:
        'Foundational study in Algorithms, Operating Systems, Compiler Design, and Microprocessor Architecture.',
    },
  ] as EducationItem[],

  careerTimeline: [
    {
      id: 'principal',
      period: '2020 – Present',
      role: 'Principal & Professor',
      institution: 'Vishwakarma Institute of Engineering & Technology',
      location: 'Pune, India',
      isCurrent: true,
      highlights: [
        'Chief academic and executive officer overseeing 3,400+ students, 210+ faculty members, and 7 engineering departments.',
        'Spearheaded institutional NAAC "A+" Accreditation cycle and secured Autonomous curriculum reform aligned with NEP 2020.',
        'Established the Center for Applied AI & Sustainable Systems with four industry consortium partners.',
      ],
    },
    {
      id: 'dean-rd',
      period: '2016 – 2020',
      role: 'Dean (Research & Development) & Professor',
      institution: 'Vishwakarma Institute of Engineering & Technology',
      location: 'Pune, India',
      highlights: [
        'Scaled annual extramural research grants and institutional patent filings by 2.6x across five years.',
        'Instituted the Faculty Research Seed Fund and Undergraduate Innovation Fellowship program.',
        'Directed multi-institutional MoUs with leading automotive, cloud, and cybersecurity enterprises in Pune.',
      ],
    },
    {
      id: 'hod',
      period: '2012 – 2016',
      role: 'Professor & Head of Department (Computer Engineering)',
      institution: 'Pune Institute of Computing & Engineering (Sample)',
      location: 'Pune, India',
      highlights: [
        'Led NBA accreditation renewal for the Computer Engineering undergraduate and postgraduate programs.',
        'Modernized 8 computing laboratories with cloud virtualization clusters and GPU research workstations.',
        'Mentored 45+ M.Tech. dissertations and initiated annual national symposiums on intelligent systems.',
      ],
    },
    {
      id: 'assoc-prof',
      period: '2008 – 2012',
      role: 'Associate Professor',
      institution: 'Pune Institute of Computing & Engineering (Sample)',
      location: 'Pune, India',
      highlights: [
        'Completed doctoral research in resilient distributed architectures while teaching core Systems & AI courses.',
        'Published 14 peer-reviewed papers in international journals and chaired conference technical sessions.',
      ],
    },
    {
      id: 'lecturer',
      period: '2004 – 2008',
      role: 'Assistant Professor / Lecturer',
      institution: 'Sahyadri Engineering College (Sample)',
      location: 'Maharashtra, India',
      highlights: [
        'Taught Data Structures, Computer Networks, and Compiler Design to undergraduate engineering cohorts.',
        'Coordinated the student ACM/CSI technical chapter and mentored regional coding Olympiad teams.',
      ],
    },
  ] as CareerMilestone[],

  experience: {
    pillars: [
      {
        id: 'institutional-governance',
        category: 'Principal Leadership',
        title: 'NEP-2020 Curriculum & Institutional Autonomy',
        metric: 'A+',
        metricLabel: 'NAAC Institutional Grade',
        description:
          'Led the academic senate through a comprehensive curriculum transformation introducing multidisciplinary minors, honors tracks in AI & Cybersecurity, and credit-bearing industry internships.',
        outcomes: [
          '100% adoption of Outcome-Based Education (OBE) rubrics across all undergraduate programs',
          'Implemented flexible honors & minor engineering specializations for 1,200+ students annually',
          'Streamlined digital academic governance and transparent faculty appraisal frameworks',
        ],
      },
      {
        id: 'department-leadership',
        category: 'Department & Academic Excellence',
        title: 'NBA Accreditation & Computing Modernization',
        metric: '6',
        metricLabel: 'Accredited UG Programs',
        description:
          'Directed multi-year program quality audits, laboratory infrastructure upgrades, and outcome assessment pipelines that earned consecutive NBA accreditation cycles.',
        outcomes: [
          'Established high-throughput GPU compute and Cloud Sandbox clusters for capstone cohorts',
          'Introduced studio-based system design reviews replacing rote laboratory manuals',
          'Elevated student peer-reviewed publication output across national conferences',
        ],
      },
      {
        id: 'faculty-mentoring',
        category: 'Faculty Development',
        title: 'Scholarly Mentorship & Ph.D. Supervision',
        metric: '14',
        metricLabel: 'Doctoral & PG Scholars Guided',
        description:
          'Created structured faculty research circles, annual paper-writing clinics, and international conference travel stipends to cultivate a thriving research faculty.',
        outcomes: [
          'Guided 6 Ph.D. scholars (4 awarded, 2 in final submission) in AI and Cloud Security',
          'Mentored 32+ junior faculty members in securing external AICTE and DST research proposals',
          'Organized 18 Faculty Development Programs (FDPs) on emerging computational paradigms',
        ],
      },
      {
        id: 'student-initiatives',
        category: 'Student Empowerment',
        title: 'Campus Incubation & Holistic Readiness',
        metric: '94%',
        metricLabel: 'Graduate Progression & Placement',
        description:
          'Championed student innovation cells, competitive hackathon fellowships, and rural engineering outreach initiatives fostering socially grounded technologists.',
        outcomes: [
          'Incubated 16 student-led deep-tech prototypes through institutional pre-incubation grants',
          'Expanded industry mentorship pairing senior engineers with second-year student teams',
          'Launched dedicated scholarships for first-generation engineering scholars',
        ],
      },
    ] as LeadershipInitiative[],
  },

  research: {
    domains: [
      'Artificial Intelligence',
      'Machine Learning',
      'Cloud Computing',
      'Cybersecurity',
    ] as ResearchDomain[],
    metrics: [
      { label: 'Peer-Reviewed Papers', value: '35+' },
      { label: 'Scholarly Citations (Sample)', value: '640+' },
      { label: 'Research h-index (Sample)', value: '14' },
      { label: 'Patents Published / Granted', value: '04' },
    ],
    papers: [
      {
        id: 'pub-1',
        title:
          'Federated Graph Neural Networks for Zero-Trust Anomaly Detection in Multi-Cloud Industrial IoT',
        year: 2025,
        publicationType: 'Journal Article',
        venue: 'Sample Journal of Cloud & Edge Systems Engineering',
        domain: 'Cybersecurity',
        authors: 'A. Deshmukh, S. Kulkarni, R. Patwardhan',
        citationCount: 28,
        sampleIdentifier: 'SAMPLE-DOI: 10.0000/sjcese.2025.0412',
        abstract:
          'Presents a privacy-preserving federated graph attention architecture capable of detecting lateral intrusion patterns across heterogeneous industrial edge gateways without centralizing sensitive telemetry payloads. Evaluated on synthetic smart-manufacturing benchmarks, the framework achieves 97.4% detection precision while reducing cross-cluster bandwidth overhead by 38%.',
      },
      {
        id: 'pub-2',
        title:
          'Carbon-Aware Dynamic Workload Scheduling for Elastic Microservice Clusters in Hybrid Clouds',
        year: 2024,
        publicationType: 'Journal Article',
        venue: 'Sample Transactions on Sustainable Computing & Cloud',
        domain: 'Cloud Computing',
        authors: 'A. Deshmukh, M. Joshi',
        citationCount: 42,
        sampleIdentifier: 'SAMPLE-DOI: 10.0000/stsc.2024.1189',
        abstract:
          'Proposes a reinforcement-learning-assisted container orchestrator that balances Service-Level Agreement (SLA) tail latency against real-time regional grid carbon intensity. Simulation studies across three geographically distributed availability zones demonstrate a 24% reduction in operational energy footprint.',
      },
      {
        id: 'pub-3',
        title:
          'Explainable Multimodal Transformer Ensemble for Early Predictive Maintenance of Precision CNC Machinery',
        year: 2024,
        publicationType: 'IEEE Conference',
        venue: 'Sample International Conference on Intelligent Engineering Systems',
        domain: 'Artificial Intelligence',
        authors: 'P. Gokhale, A. Deshmukh, V. Rao',
        citationCount: 19,
        sampleIdentifier: 'SAMPLE-CONF: ICIES-2024-084',
        abstract:
          'Fuses high-frequency acoustic emission spectrograms with spindle vibration telemetry using cross-modal attention layers and SHAP attribution maps. Enables shop-floor engineers to interpret bearing degradation alerts 72 operational hours prior to threshold failure.',
      },
      {
        id: 'pub-4',
        title:
          'Quantization-Resilient Vision Models for Low-Power Agricultural Drone Crop Stress Assessment',
        year: 2023,
        publicationType: 'Journal Article',
        venue: 'Sample Review of Applied Machine Intelligence',
        domain: 'Machine Learning',
        authors: 'A. Deshmukh, N. Sawant',
        citationCount: 54,
        sampleIdentifier: 'SAMPLE-DOI: 10.0000/srami.2023.0772',
        abstract:
          'Investigates mixed-precision int8/int4 post-training quantization strategies for compact vision backbones deployed on embedded UAV compute boards across semi-arid Maharashtra farmlands, preserving 95.8% baseline classification accuracy under variable illumination.',
      },
      {
        id: 'pub-5',
        title:
          'Lightweight Lattice-Assisted Key Exchange Protocol for Resource-Constrained Campus Smart Grid Nodes',
        year: 2022,
        publicationType: 'IEEE Conference',
        venue: 'Sample Symposium on Applied Cryptography & Network Trust',
        domain: 'Cybersecurity',
        authors: 'A. Deshmukh, K. Bhosale',
        citationCount: 61,
        sampleIdentifier: 'SAMPLE-CONF: SACNT-2022-031',
        abstract:
          'Designs a memory-efficient post-quantum-ready handshake mechanism tailored for 32-bit microcontrollers monitoring distributed solar microgrids, reducing RAM footprint by 41% relative to standard reference implementations.',
      },
      {
        id: 'pub-6',
        title:
          'Curriculum Knowledge Graphs: Personalizing Outcome-Based Engineering Pathways via Bayesian Mastery Modeling',
        year: 2021,
        publicationType: 'Book Chapter',
        venue: 'Transformative Pedagogy in Technical Higher Education (Sample Press)',
        domain: 'Artificial Intelligence',
        authors: 'A. Deshmukh',
        citationCount: 37,
        sampleIdentifier: 'SAMPLE-ISBN: 978-0-0000-0000-0',
        abstract:
          'Introduces a structured prerequisite-graph formulation connecting course learning outcomes, laboratory competencies, and adaptive formative assessments to identify conceptual bottlenecks early in undergraduate engineering cohorts.',
      },
      {
        id: 'pub-7',
        title:
          'SLO-Guaranteed Cold-Start Mitigation in Serverless Scientific Computing Pipelines',
        year: 2020,
        publicationType: 'Journal Article',
        venue: 'Sample Journal of Distributed Systems',
        domain: 'Cloud Computing',
        authors: 'A. Deshmukh, R. Chitale',
        citationCount: 73,
        sampleIdentifier: 'SAMPLE-DOI: 10.0000/sjds.2020.0294',
        abstract:
          'Evaluates predictive container pre-warming heuristics driven by Markovian invocation traces, cutting 99th-percentile cold-start latency by 63% for bursty scientific data-processing workloads.',
      },
    ] as ResearchPaper[],
    patents: [
      {
        id: 'pat-1',
        title:
          'System and Method for Edge-Native Acoustic Anomaly Telemetry in Industrial Rotating Equipment',
        status: 'Granted',
        applicationNo: 'Sample Patent No. IN-2022-410892',
        year: '2024',
        domain: 'Artificial Intelligence · Edge IoT',
        summary:
          'Hardware-software co-design embedding quantized spectral autoencoders inside an industrial vibration sensor housing for real-time fault alerts without cloud round-trips.',
      },
      {
        id: 'pat-2',
        title:
          'Adaptive Zero-Trust Session Attestation Gateway for Federated Campus Cloud Resources',
        status: 'Granted',
        applicationNo: 'Sample Patent No. IN-2021-298410',
        year: '2023',
        domain: 'Cybersecurity · Cloud Computing',
        summary:
          'Continuous behavioral posture verification engine dynamically scoping laboratory compute privileges across multi-tenant academic clusters.',
      },
      {
        id: 'pat-3',
        title:
          'Automated Outcome-Based Curriculum Mapping and Competency Gap Diagnostic Engine',
        status: 'Published',
        applicationNo: 'Sample App. No. IN-2023-210455',
        year: '2023',
        domain: 'EdTech · Machine Learning',
        summary:
          'Natural-language syllabus analyzer aligning lecture transcripts, exam items, and accreditation rubrics for institutional quality assurance.',
      },
      {
        id: 'pat-4',
        title:
          'Solar-Microgrid Predictive Load-Balancing Controller Using Embedded TinyML Inference',
        status: 'Published',
        applicationNo: 'Sample App. No. IN-2024-211904',
        year: '2024',
        domain: 'Sustainable Systems · Machine Learning',
        summary:
          'Low-cost campus microgrid controller forecasting rooftop solar generation and scheduling HVAC loads during peak tariff windows.',
      },
    ] as PatentItem[],
  },

  projects: [
    {
      id: 'proj-1',
      title: 'Sahyadri Edge-AI Predictive Inspection Platform',
      category: 'AI & Edge Systems',
      year: '2024 – 2025',
      partner: 'Pune Precision Automation Consortium (Sample Partner)',
      funding: '₹28.5 Lakhs · Industry-Academia Co-Funded',
      image: IMAGES.robotics,
      imageAlt: 'Autonomous industrial sensor prototype on an engineering workbench',
      summary:
        'Led a multidisciplinary team of four faculty researchers and twelve undergraduate fellows to design an autonomous multi-sensor inspection rig for small-and-medium manufacturing enterprises across the Pune-Pimpri industrial belt.',
      deliverables: [
        'Deployed quantized computer-vision defect inspection achieving 42 FPS on edge GPU modules',
        'Integrated live oscilloscope-calibrated vibration diagnostics with plant maintenance dashboards',
        'Generated two student capstone patents and three open-source industrial datasets',
      ],
    },
    {
      id: 'proj-2',
      title: 'VishwaCloud Resilient Academic Research Cluster',
      category: 'Cloud & Security',
      year: '2022 – 2024',
      partner: 'Center for Cloud & Cyber Defense, VIET Pune',
      funding: '₹42.0 Lakhs · Institutional Infrastructure Grant',
      image: IMAGES.aiLab,
      imageAlt: 'Researchers working at multi-screen AI and cloud computing stations',
      summary:
        'Architected an on-campus hybrid Kubernetes and GPU training sandbox serving 900+ engineering students and doctoral scholars with zero-trust micro-segmentation and reproducible ML experiment tracking.',
      deliverables: [
        'Provisioned 64-node containerized compute fabric with automated student workspace isolation',
        'Reduced external cloud expenditure by 58% across postgraduate thesis projects',
        'Hosted regional Capture-the-Flag (CTF) cybersecurity exercises for 18 engineering colleges',
      ],
    },
    {
      id: 'proj-3',
      title: 'Net-Zero Smart Campus Microgrid & Telemetry Initiative',
      category: 'Institutional Innovation',
      year: '2023 – Present',
      partner: 'Maharashtra Sustainable Campus Coalition (Sample)',
      funding: '₹35.0 Lakhs · Green Campus Mission',
      image: IMAGES.campus,
      imageAlt: 'Modern engineering institute campus in Pune at golden hour',
      summary:
        'Transformed the Kondhwa academic campus into a living laboratory for solar energy forecasting, automated classroom energy optimization, and rainwater harvesting telemetry engineered by student-faculty teams.',
      deliverables: [
        '32% reduction in peak daytime grid draw across primary academic buildings',
        'Open campus telemetry portal utilized as a live dataset in Data Science coursework',
        'Recognized with Regional Green Engineering Campus Distinction (Sample)',
      ],
    },
    {
      id: 'proj-4',
      title: 'Regional Language Technical Pedagogy Assistant (Project Bhasha-Tech)',
      category: 'AI & Edge Systems',
      year: '2021 – 2023',
      partner: 'Maharashtra Technical Literacy Initiative (Sample)',
      funding: '₹18.0 Lakhs · Academic Innovation Grant',
      image: IMAGES.keynote,
      imageAlt: 'Professor presenting research findings at an engineering symposium',
      summary:
        'Developed structured bilingual engineering glossaries and interactive conceptual modules bridging English technical textbooks with Marathi explanations to support first-year students from rural schools.',
      deliverables: [
        'Authored 1,800+ peer-verified bilingual engineering concept cards across Core Computing',
        'Adopted across 14 regional polytechnic and engineering induction bridge workshops',
        'Improved first-semester foundational programming pass rates by 11% in pilot cohorts',
      ],
    },
  ] as ProjectItem[],

  achievements: {
    awards: [
      {
        id: 'awd-1',
        year: '2025',
        title: 'Best Academic Principal of the Year — Western Region (Sample)',
        conferringBody: 'National Council for Technical Education Excellence',
        category: 'Institutional Leadership',
        description:
          'Honored for transformative NEP-2020 curriculum execution, research culture expansion, and transparent campus governance.',
      },
      {
        id: 'awd-2',
        year: '2023',
        title: 'Distinguished Computer Engineering Educator Award (Sample)',
        conferringBody: 'Indian Society for Technical Education (ISTE) — Maharashtra Chapter',
        category: 'Pedagogy & Mentorship',
        description:
          'Recognized for two decades of innovative systems pedagogy and mentoring over 50 postgraduate and doctoral researchers.',
      },
      {
        id: 'awd-3',
        year: '2022',
        title: 'Outstanding Research Contribution in Applied AI & Security (Sample)',
        conferringBody: 'IEEE Pune Section Annual Technical Conclave',
        category: 'Research Excellence',
        description:
          'Awarded for pioneering work on lightweight edge security and federated anomaly detection frameworks.',
      },
      {
        id: 'awd-4',
        year: '2019',
        title: 'Academic-Industry Synergy Champion Award (Sample)',
        conferringBody: 'Pune Chamber of Software & Engineering Industries',
        category: 'Industry Collaboration',
        description:
          'Cited for establishing 10+ co-funded R&D labs and embedding live industrial engineering sprints into undergraduate degrees.',
      },
      {
        id: 'awd-5',
        year: '2015',
        title: 'Best Paper Award — Distributed Cloud Systems Track (Sample)',
        conferringBody: 'International Conference on Advances in Computing & Communications',
        category: 'Scholarly Publication',
        description:
          'Selected among 240 international submissions for formal verification of fault-tolerant cloud routing protocols.',
      },
      {
        id: 'awd-6',
        year: '2006',
        title: 'Institute Merit Rank 2 & Academic Distinction',
        conferringBody: 'College of Engineering Pune (M.Tech. Cohort)',
        category: 'Academic Merit',
        description:
          'Conferred during postgraduate convocation for exemplary thesis scholarship and overall academic standing.',
      },
    ] as AwardItem[],

    memberships: [
      {
        id: 'mem-1',
        organization: 'IEEE (Institute of Electrical and Electronics Engineers)',
        grade: 'Senior Member',
        since: '2016',
        code: 'IEEE-SM (Sample)',
      },
      {
        id: 'mem-2',
        organization: 'Association for Computing Machinery (ACM)',
        grade: 'Professional Member',
        since: '2014',
        code: 'ACM-PM (Sample)',
      },
      {
        id: 'mem-3',
        organization: 'Computer Society of India (CSI)',
        grade: 'Life Member & Regional Executive Fellow',
        since: '2010',
        code: 'CSI-LM (Sample)',
      },
      {
        id: 'mem-4',
        organization: 'Indian Society for Technical Education (ISTE)',
        grade: 'Life Member',
        since: '2007',
        code: 'ISTE-LM (Sample)',
      },
    ] as MembershipItem[],

    certifications: [
      {
        id: 'cert-1',
        title: 'Academic Leadership & Institutional Governance Program',
        issuer: 'National Institute of Educational Planning & Administration (Sample)',
        year: '2021',
      },
      {
        id: 'cert-2',
        title: 'Outcome-Based Education (OBE) & NBA Accreditation Program Evaluator',
        issuer: 'National Board of Accreditation Orientation Workshop',
        year: '2018',
      },
      {
        id: 'cert-3',
        title: 'Deep Learning & Distributed Systems Specialization',
        issuer: 'Executive Technical Consortium Certification',
        year: '2019',
      },
      {
        id: 'cert-4',
        title: 'Zero-Trust Cloud Security Architecture Practitioner',
        issuer: 'Cloud Security Alliance Academic Chapter (Sample)',
        year: '2022',
      },
    ] as CertificationItem[],

    keynotes: [
      {
        id: 'key-1',
        year: '2025',
        event: 'Global Symposium on Resilient Engineering Education',
        location: 'Pune, India',
        topic: 'Reimagining Undergraduate Engineering for an AI-Native Decade',
        role: 'Keynote Speaker',
      },
      {
        id: 'key-2',
        year: '2024',
        event: 'International Conference on Edge Intelligence & Secure Clouds',
        location: 'Bengaluru, India',
        topic: 'Trustworthy Federated Learning at the Industrial Edge',
        role: 'Plenary Address',
      },
      {
        id: 'key-3',
        year: '2023',
        event: 'Western India Deans & Principals Conclave on NEP-2020',
        location: 'Mumbai, India',
        topic: 'Building Autonomous Multidisciplinary Engineering Campuses',
        role: 'Invited Panel Chair',
      },
      {
        id: 'key-4',
        year: '2022',
        event: 'National Workshop on Outcome-Based Accreditation & R&D Strategy',
        location: 'Hyderabad, India',
        topic: 'From Compliance to Culture: Sustaining Faculty Research Momentum',
        role: 'Chief Guest & Keynote',
      },
    ] as KeynoteItem[],
  },

  gallery: [
    {
      id: 'gal-1',
      title: 'Annual Convocation & Academic Medals Ceremony',
      category: 'Institutional Activities',
      date: 'May 2025',
      location: 'Main Auditorium, VIET Pune',
      image: IMAGES.convocation,
      imageAlt: 'Academic convocation ceremony with faculty and graduating engineering students',
      caption:
        'Presiding over the Annual Convocation ceremony honoring gold medalists and doctoral graduates of the Class of 2025.',
    },
    {
      id: 'gal-2',
      title: 'Plenary Keynote on Resilient AI & Higher Education',
      category: 'Conferences',
      date: 'November 2024',
      location: 'Engineering Innovation Conclave, Pune',
      image: IMAGES.keynote,
      imageAlt: 'Professor delivering a keynote address from an auditorium podium',
      caption:
        'Delivering the opening plenary lecture on curriculum transformation and ethical AI engineering to 400+ delegates.',
    },
    {
      id: 'gal-3',
      title: 'Inauguration of the Applied AI & Cloud Cluster Lab',
      category: 'Academic Events',
      date: 'August 2024',
      location: 'Computing Research Wing, VIET Pune',
      image: IMAGES.aiLab,
      imageAlt: 'Students and faculty researchers working inside the AI and Cloud laboratory',
      caption:
        'Postgraduate scholars and undergraduate fellows collaborating inside the newly commissioned 64-node AI & Cloud research facility.',
    },
    {
      id: 'gal-4',
      title: 'Industry Co-Creation Robotics & Sensor Workshop',
      category: 'Workshops',
      date: 'February 2024',
      location: 'Center for Mechatronics & Edge Systems',
      image: IMAGES.robotics,
      imageAlt: 'Faculty mentor and student engineer testing an autonomous sensor rig',
      caption:
        'Hands-on calibration session with industry mentors during the three-day Autonomous Edge Inspection Workshop.',
    },
    {
      id: 'gal-5',
      title: 'Golden Hour at the Kondhwa Academic Campus',
      category: 'Institutional Activities',
      date: 'January 2024',
      location: 'Vishwakarma Institute of Engineering & Technology',
      image: IMAGES.campus,
      imageAlt: 'Panoramic architectural view of the engineering institute campus at sunset',
      caption:
        'The sandstone and glass academic quadrangle designed around sustainable courtyards and collaborative student walkways.',
    },
    {
      id: 'gal-6',
      title: 'Principal’s Faculty Roundtable & Research Colloquium',
      category: 'Academic Events',
      date: 'September 2023',
      location: 'Central Library & Executive Study, VIET Pune',
      image: IMAGES.portrait,
      imageAlt: 'Dr. Aarav Deshmukh seated in the university library study',
      caption:
        'Preparing the annual institutional research monograph and faculty fellowship charter in the Central Library study.',
    },
  ] as GalleryItem[],
};
