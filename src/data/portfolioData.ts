/**
 * ============================================================================
 * PORTFOLIO DATA LAYER (`src/data/portfolioData.ts`)
 * ============================================================================
 */

export type ProjectCategory =
  | 'UI/UX Design'
  | 'iOS Development'
  | 'Project Management'
  | (string & {});

export type RoleLens =
  | 'All'
  | 'UI/UX & Product'
  | 'iOS & Engineering'
  | 'Project Management & Data';

export interface InteractiveFeatureItem {
  id: string;
  label: string;
  shortTag: string;
  painPoint: string;
  solution: string;
  impactSignal: string;
}

export interface Collaborator {
  name: string;
  role?: string;
}

export interface MediaGalleryItem {
  url: string;
  caption: string;
  type?: 'image' | 'video';
  poster?: string;
}

export interface ProjectLinkSet {
  caseStudyUrl?: string;
  prototypeUrl?: string;
  repoOrDemoUrl?: string;
  awardUrl?: string;
}

export interface ProjectCaseStudy {
  context: string;
  problemStatement: string;
  processAndDecisions: string[];
  keyHighlights: string[];
  outcomesAndImpact: string[];
  interactiveFeatures?: InteractiveFeatureItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  lenses?: RoleLens[];
  timeframe?: string;
  role?: string;
  organization?: string;
  awardBadge?: string;
  badgeShortLabel?: string;
  summary: string;
  coverImage?: string;
  gallery?: MediaGalleryItem[];
  collaborators?: Collaborator[];
  impactMetrics?: string[];
  tags: string[];
  links?: ProjectLinkSet;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  title: string;
  companyName: string;
  employmentType?: string;
  location?: string;
  startedOn: string;
  finishedOn?: string;
  highlights: string[];
  skills?: string[];
  photos?: MediaGalleryItem[];
}

export interface EducationItem {
  id: string;
  schoolName: string;
  degreeName: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  notes?: string[];
  activities?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  authority: string;
  startedOn?: string;
  finishedOn?: string;
  url?: string;
  categoryTag?: string;
  certificateImage?: string;
}

export interface HonorItem {
  id: string;
  title: string;
  issuer?: string;
  issuedOn?: string;
  description?: string;
  relatedProjectId?: string;
  collaborators?: string[];
  coverImage?: string;
  gallery?: MediaGalleryItem[];
}

export interface ProfileData {
  fullName: string;
  firstName: string;
  lastName: string;
  brandMark: string;
  avatarUrl: string;
  eyebrow: string;
  heroTitleTop: string;
  heroTitleBottom: string;
  summary: string;
  location: string;
  availabilityBadge: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl?: string;
  quickStats: {
    label: string;
    value: string;
  }[];
}

export interface PortfolioDataSchema {
  profile: ProfileData;
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  skillCategories: SkillCategory[];
  certifications: CertificationItem[];
  honors: HonorItem[];
}

export const portfolioData: PortfolioDataSchema = {
  // ==========================================================================
  // 1. PROFILE (Concise, high-impact copy + large hero portrait)
  // ==========================================================================
  profile: {
    fullName: 'Rachelle Love Tjandra',
    firstName: 'Rachelle',
    lastName: 'Tjandra',
    brandMark: 'Rachelle',
    avatarUrl: '/images/linkedin/media_002.jpg',
    eyebrow: 'APPLE DEVELOPER ACADEMY @ UC COHORT 2026',
    heroTitleTop: 'PROJECT MANAGER,',
    heroTitleBottom: 'iOS & UI/UX',
    summary:
      'I bridge user-centered UI/UX design, native iOS development, and structured project management to turn ideas into meaningful digital products.',
    location: 'Surabaya, East Java, Indonesia',
    availabilityBadge: 'Available for Project Manager, iOS Developer & UI/UX Designer Roles',
    email: 'rachelletjandra20@gmail.com',
    phone: '+62-888-4038-584',
    linkedinUrl: 'https://www.linkedin.com/in/rachelletjandra',
    githubUrl: 'https://github.com/rachelletjndr',
    quickStats: [
      {
        value: '3×',
        label: 'National Competition Winner',
      },
      {
        value: '7',
        label: 'iOS & Product Case Studies',
      },
      {
        value: '2026',
        label: 'Apple Developer Academy Cohort',
      },
      {
        value: '7',
        label: 'Leadership & Coordinator Roles',
      },
    ],
  },

  // ==========================================================================
  // 2. FEATURED WORK (6 Curated Projects: Zeneat, RUASA, SHUO!, Pao!, Oslo, SplitBill)
  // ==========================================================================
  projects: [
    {
      id: 'zeneat-itase-fest',
      index: '01',
      title: 'Zeneat',
      subtitle: 'Personalized Nutrition & AI Food Identifier',
      category: 'UI/UX Design',
      timeframe: 'Nov 2026',
      role: 'UI/UX Designer & Product Researcher',
      organization: 'ITASE Fest 7.0 — Telkom University Purwokerto',
      awardBadge: '1st Place Winner — ITASE Fest 7.0',
      summary:
        'A User-Centered Design (UCD) nutrition companion with AI food scanning, allergy-safe meal recommendations, and certified nutritionist consultations.',
      coverImage: '/images/linkedin/media_003.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_003.jpg',
          caption: 'Zeneat Product Design Board — UCD Solution, Screens & 4.58/5 Usability Score',
        },
        {
          url: '/images/linkedin/media_004.jpg',
          caption: '1st Champion UI/UX Design Award Ceremony at ITASE Fest 7.0',
        },
        {
          url: '/images/linkedin/media_005.jpg',
          caption: 'Official 1st Place Winner Certificate — ITASE Fest 7.0',
        },
      ],
      collaborators: [
        { name: 'Graciella Chelsea Lu', role: 'UI/UX Teammate' },
        { name: 'Michelle Mercy Phe', role: 'UI/UX Teammate' },
      ],
      impactMetrics: ['1st Place UI/UX Winner', '4.58 / 5.0 Usability Score (40 Users)'],
      tags: ['UI/UX Design', 'User-Centered Design', 'Figma', 'HealthTech UX'],
      caseStudy: {
        context:
          'Created for the ITASE Fest 7.0 UI/UX Design Competition hosted by Telkom University Purwokerto alongside Graciella Chelsea Lu and Michelle Mercy Phe.',
        problemStatement:
          'Tracking daily nutrition is overwhelming for people managing medical conditions, congenital diseases, or food allergies who need immediate clarity on safe meal choices.',
        processAndDecisions: [
          'Researched pain points across medical dietary restrictions, students living away from home, and elderly caregivers.',
          'Designed an AI-Powered Scan Food flow that recognizes dishes from a photo and estimates calories immediately.',
          'Combined instant AI Chat Q&A with direct consultations with certified nutritionists.',
        ],
        keyHighlights: [
          'Personalized Health Profile & Safe Food Guide tailored to allergies and medical history.',
          'AI Food Scanner & Calorie Estimator straight from a single photo.',
          'Validated with 40 respondents achieving a 4.58/5.0 usability score.',
        ],
        outcomesAndImpact: [
          'Won 1st Place in the UI/UX Design Competition at ITASE Fest 7.0.',
          'Achieved a 4.58 / 5.0 average usability score across 40 test respondents.',
        ],
        interactiveFeatures: [
          {
            id: 'zeneat-meals',
            label: 'Meal Recommendations',
            shortTag: 'Personalized & Allergy-Safe',
            painPoint:
              'Users managing medical conditions, congenital diseases, or food allergies spend exhausting time filtering generic diet advice to find meals that are actually safe for them.',
            solution:
              'Tailors everyday meal suggestions and a dedicated "Safe Food Guide" directly from each user’s health profile, allergies, budget, and dietary restrictions.',
            impactSignal: 'Eliminates guesswork for medical & allergy-sensitive eaters',
          },
          {
            id: 'zeneat-scanner',
            label: 'Food Scanner & Calorie Estimator',
            shortTag: 'AI Photo Recognition',
            painPoint:
              'Manual ingredient search and gram-by-gram food logging creates high friction and causes users to abandon nutrition trackers within days.',
            solution:
              'Lets users snap a single photo of their meal to identify dishes instantly, estimate calorie content, and flag restricted ingredients on the spot.',
            impactSignal: 'Reduces meal logging from minutes to a 3-second photo capture',
          },
          {
            id: 'zeneat-tracker',
            label: 'Daily Calorie Tracker',
            shortTag: 'Calm Visual Balance',
            painPoint:
              'Conventional diet apps overwhelm users with dense nutrition tables and guilt-triggering streak mechanics.',
            solution:
              'Presents a clean, progressive-disclosure dashboard showing today’s calorie balance, weekly nutrition recap, and body status in a calm visual hierarchy.',
            impactSignal: 'Validated at 4.58 / 5.0 usability score across 40 respondents',
          },
          {
            id: 'zeneat-chat',
            label: 'AI & Nutritionist Chat',
            shortTag: 'Hybrid Expert Guidance',
            painPoint:
              'Users need immediate answers before eating, yet clinical dietary questions also require trustworthy human verification.',
            solution:
              'Combines 24/7 AI Assistant Q&A for instant meal checks with direct in-app consultations from certified nutritionists for deeper medical guidance.',
            impactSignal: 'Bridges instant AI convenience with trusted clinical empathy',
          },
        ],
      },
    },
    {
      id: 'ruasa-digicomp-2026',
      index: '02',
      title: 'RUASA',
      subtitle: 'AI Mental Well-Being & Burnout Detection App',
      category: 'UI/UX Design',
      timeframe: 'May 2026',
      role: 'Product & UI/UX Designer',
      organization: 'DigiComp Competition 2026 — Petra Christian University',
      awardBadge: '1st Place Winner — DigiComp 2026',
      summary:
        'An empathetic mental well-being app integrating Retrieval-Augmented Generation (RAG) with reflective journaling to detect early burnout signs.',
      coverImage: '/images/linkedin/media_025.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_025.jpg',
          caption: 'RUASA High-Fidelity UI Flows — Burnout Stress Gauge & Reflective RAG Journaling',
        },
        {
          url: '/images/linkedin/media_027.jpg',
          caption: '1st Place Winner Celebration at Petra Christian University — DigiComp 2026',
        },
        {
          url: '/images/linkedin/media_026.jpg',
          caption: 'Official 1st Place Winner Certificate — DigiComp 2026',
        },
      ],
      collaborators: [
        { name: 'Graciella Chelsea Lu', role: 'UI/UX Teammate' },
        { name: 'Priscilia King Chandra', role: 'UI/UX Teammate' },
      ],
      impactMetrics: ['1st Place National UI/UX', 'RAG Reflective Journaling'],
      tags: ['UI/UX Design', 'RAG AI UX', 'Human-Centered Design', 'Accessibility'],
      caseStudy: {
        context:
          'Developed for the DigiComp Competition 2026 national UI/UX competition at Petra Christian University alongside teammates Graciella Chelsea Lu and Priscilia King Chandra.',
        problemStatement:
          'Users often normalize chronic stress until burnout peaks, while traditional journaling apps lack contextual reflection and pattern recognition.',
        processAndDecisions: [
          'Designed a calm onboarding assessment and journaling flow grounded in psychological safety.',
          'Integrated Retrieval-Augmented Generation (RAG) UX to synthesize past journal entries into tailored reflections.',
          'Created visual burnout stress gauges that gently recommend professional support when risk rises.',
        ],
        keyHighlights: [
          'Context-aware RAG reflection engine connecting recurring emotional triggers.',
          'Visual Burnout Stress Gauge with clear, stigma-free status indicators.',
        ],
        outcomesAndImpact: [
          'Awarded 1st Place Winner at DigiComp Competition 2026.',
        ],
      },
    },
    {
      id: 'strummeng-apple-academy',
      index: '03',
      title: 'StrumMeng',
      subtitle: 'iPadOS & iPhone Companion Guitar Strumming Tempo Trainer',
      category: 'Project Management',
      timeframe: 'Sep 2026 — Dec 2026',
      role: 'Project Manager & Hands-On iOS Developer',
      organization: 'Apple Developer Academy @ UC Surabaya (Challenge 5)',
      awardBadge: 'Published & Available on the App Store',
      badgeShortLabel: 'Live on App Store',
      summary:
        'Led end-to-end delivery as Project Manager—while contributing hands-on as an iOS Developer—to ship an iPadOS & iPhone companion app helping self-taught guitarists master strumming tempo and patterns anywhere with real-time feedback.',
      coverImage: '/media/strummeng/strummeng_cover.jpg',
      gallery: [
        {
          url: '/media/strummeng/strummeng_cover.jpg',
          caption: 'StrumMeng — iPadOS Guided Pattern Screen Paired with iPhone Practice Companion',
        },
        {
          url: '/media/strummeng/strummeng_demo.mp4',
          caption: 'StrumMeng Live Demo — Real-Time iPadOS & iPhone Companion Guitar Strumming',
          type: 'video',
          poster: '/media/strummeng/strummeng_cover.jpg',
        },
        {
          url: '/media/strummeng/strummeng_team.jpg',
          caption: 'StrumMeng Team — Sharon Tan, Axel Valent P., Rachelle L. Tjandra, Aloysia Jennifer H. & Gabriella Faustine O.',
        },
      ],
      collaborators: [
        { name: 'Sharon Tan', role: 'iOS Developer' },
        { name: 'Aloysia Jennifer Harijadi', role: 'iOS Developer' },
        { name: 'Gabriella Faustine Olliem', role: 'UI/UX Design' },
        { name: 'Axel Valent', role: 'iOS Developer' },
      ],
      impactMetrics: [
        'Led 5-Person Team to App Store Launch',
        'Managed Scope, User Stories & Jira Kanban',
        'Built Pattern Records & Options in SwiftUI',
      ],
      tags: [
        'Project Management',
        'Kanban',
        'Jira',
        'User Stories',
        'Swift',
        'SwiftUI',
        'Bonjour Network',
        'Core Motion',
        'AVFoundation',
        'AVAudioEngine',
        'Git/GitHub',
      ],
      caseStudy: {
        context:
          'Built during Challenge 5 at Apple Developer Academy @ UC Surabaya (Sep 2026 — Dec 2026) with teammates Sharon Tan, Aloysia Jennifer Harijadi, Gabriella Faustine Olliem, and Axel Valent. I led the 5-person team as Project Manager—defining scope and user stories and managing our workflow on a Kanban board in Jira—while also contributing hands-on as an iOS Developer in SwiftUI.',
        problemStatement:
          'Self-taught guitar players often struggle to stay on tempo and internalize different strumming patterns—and cannot always carry a physical guitar everywhere to build muscle memory.',
        processAndDecisions: [
          'Defined product scope and user stories, and managed the 5-person cross-functional workflow on a Kanban board in Jira—aligning design and iOS engineering milestones all the way through Apple App Store release.',
          'De-risked dual-device complexity across iPadOS and the iPhone companion by sequencing technical milestones for Bonjour Network pairing, Core Motion gesture detection, and AVFoundation / AVAudioEngine real-time feedback.',
          'Contributed hands-on as an iOS Developer by building the Pattern Records feature (tracking BPM, accuracy, and Perfect / Too Early / Miss history) and the Options screen in SwiftUI, collaborating via Git/GitHub.',
        ],
        keyHighlights: [
          'End-to-end Project Management ownership: scope definition, user stories, Kanban workflow in Jira, and Apple App Store release delivery.',
          'Built the Pattern Records feature (BPM, accuracy, and Perfect / Too Early / Miss history) and the Options screen in SwiftUI.',
          'Guided step-by-step iPadOS practice sessions paired with an iPhone Companion practice instrument via Bonjour Network, Core Motion, and AVFoundation / AVAudioEngine.',
        ],
        outcomesAndImpact: [
          'Guided the 5-person cross-functional team on schedule from discovery to a live, published release on the Apple App Store.',
          'Combined structured Project Management (Kanban, Jira, user stories) with hands-on SwiftUI delivery of core progress-tracking and settings features.',
        ],
        interactiveFeatures: [
          {
            id: 'strummeng-guided',
            label: 'Guided Pattern Sessions',
            shortTag: 'Step-by-Step BPM Pacing',
            painPoint:
              'Self-taught guitarists struggle to recognize rhythm subdivisions and keep steady tempo when learning new strumming patterns alone.',
            solution:
              'Breaks down complex rhythms (like Syncopation Strum) one step at a time with clear directional cues, BPM controls, and visual beat indicators on iPadOS.',
            impactSignal: 'Builds rhythm recognition gradually without overwhelming beginners',
          },
          {
            id: 'strummeng-companion',
            label: 'iPhone Practice Companion',
            shortTag: 'Bonjour & Core Motion',
            painPoint:
              'Learners cannot always carry a physical guitar everywhere, breaking daily practice momentum.',
            solution:
              'Turns an iPhone into a portable strumming instrument paired over low-latency Bonjour Network with Core Motion gesture detection.',
            impactSignal: 'Enables guitar rhythm practice anytime, anywhere',
          },
          {
            id: 'strummeng-records',
            label: 'Pattern Records & Options',
            shortTag: 'Built in SwiftUI',
            painPoint:
              'Without measurable session logs, learners cannot see whether they tend to rush, lag, or improve across BPM levels.',
            solution:
              'Built the Pattern Records feature tracking BPM, accuracy, and Perfect / Too Early / Miss history alongside a dedicated Options screen in SwiftUI.',
            impactSignal: 'Gives learners clear timing diagnostics and customizable practice sessions',
          },
          {
            id: 'strummeng-audio',
            label: 'Real-Time Audio Feedback',
            shortTag: 'AVFoundation & AVAudioEngine',
            painPoint:
              'Practicing silently or without timing validation reinforces off-beat strumming habits.',
            solution:
              'Delivers responsive acoustic playback and instant on-beat/off-beat timing feedback powered by AVFoundation and AVAudioEngine.',
            impactSignal: 'Live on the Apple App Store for iPadOS & iPhone',
          },
        ],
      },
    },
    {
      id: 'shuo-apple-academy',
      index: '04',
      title: 'SHUO!',
      subtitle: 'AI-Powered iOS Public Speaking Coach',
      category: 'iOS Development',
      timeframe: 'Jun — Aug 2026',
      role: 'iOS Developer & Product Designer',
      organization: 'Apple Developer Academy @ UC Surabaya',
      summary:
        'Native iOS app helping students structure speeches using SwiftUI, SwiftData, AVFoundation, SpeechAnalyzer, and on-device Foundation Models.',
      coverImage: '/images/linkedin/media_023.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_023.jpg',
          caption: 'SHUO! Product Architecture, iOS Screens & On-Device Speech AI Stack',
        },
        {
          url: '/images/linkedin/media_013.jpg',
          caption: 'SHUO! Team M07 at Apple Developer Academy @ UC Surabaya',
        },
      ],
      collaborators: [
        { name: 'Gabriel Michelle Wibisono' },
        { name: 'Justin Chow' },
        { name: 'Matthew S Lesmana' },
        { name: 'Adam Syam Nursal' },
      ],
      impactMetrics: ['SwiftUI & Foundation Models', 'AVFoundation & SpeechAnalyzer'],
      tags: ['SwiftUI', 'SwiftData', 'AVFoundation', 'SpeechAnalyzer', 'Foundation Models'],
      caseStudy: {
        context:
          'Built during Challenge 3 at Apple Developer Academy @ UC Surabaya to help undergraduate students prepare for public speaking with confidence.',
        problemStatement:
          'Students struggle to organize raw thoughts into clear speech structures, relying on rote memorization that increases stage anxiety.',
        processAndDecisions: [
          'Conducted student interviews and usability tests to focus on purpose-driven speech outlining (Persuade, Inspire, Inform).',
          'Built native persistence with SwiftUI and SwiftData.',
          'Integrated AVFoundation, SpeechAnalyzer, SpeechTranscriber, and Foundation Models for on-device script analysis.',
        ],
        keyHighlights: [
          'Purpose-adaptive speech structuring recommending frameworks like PREP.',
          'Multimodal idea capture via voice, text, or file attachment.',
        ],
        outcomesAndImpact: [
          'Validated and improved through continuous usability testing and undergraduate presenter interviews.',
        ],
      },
    },
    {
      id: 'pao-zen-ios-game',
      index: '05',
      title: 'Pao!',
      subtitle: 'Zen Casual iOS Game with SpriteKit & GameplayKit',
      category: 'iOS Development',
      timeframe: 'Apr — May 2026',
      role: 'iOS Game Developer & Designer',
      organization: 'Apple Developer Academy @ UC Surabaya',
      summary:
        'A calming Zen-Casual iOS block-breaking game engineered from scratch with Swift, SpriteKit, GameplayKit, and SwiftUI for daily stress relief.',
      coverImage: '/images/linkedin/media_016.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_016.jpg',
          caption: 'Pao! iOS Gameplay Screens & SpriteKit/GameplayKit Tech Stack',
        },
        {
          url: '/images/linkedin/media_029.jpg',
          caption: 'Rachelle showcasing Pao! live at Apple Developer Academy @ UC Surabaya',
        },
        {
          url: '/images/linkedin/media_015.jpg',
          caption: 'Pao! Showcase Booth at Apple Developer Academy',
        },
      ],
      impactMetrics: ['SpriteKit & GameplayKit', 'Custom 2D Physics & Balancing'],
      tags: ['Swift', 'SpriteKit', 'GameplayKit', 'SwiftUI', 'Game Development'],
      caseStudy: {
        context:
          'Created during Challenge 2 at Apple Developer Academy @ UC Surabaya to provide a soothing mental escape from daily routines.',
        problemStatement:
          'Entering the challenge with zero prior game development experience required mastering game physics, level balancing, and SpriteKit architecture from scratch.',
        processAndDecisions: [
          'Engineered custom bouncing-ball trajectories and block durability mechanics using SpriteKit and GameplayKit.',
          'Refined level progression and swipe controls through iterative playtesting.',
        ],
        keyHighlights: [
          'One-swipe Zen-Casual projectile gameplay where rows advance gently at the player’s pace.',
          'Balanced difficulty curve tailored for quick daily stress-relief breaks.',
        ],
        outcomesAndImpact: [
          'Delivered a complete, playable iOS game within a single Academy challenge cycle.',
        ],
      },
    },
    {
      id: 'oslo-apple-academy',
      index: '06',
      title: 'Oslo',
      subtitle: 'iOS Goal-Structuring & Milestone Companion',
      category: 'iOS Development',
      timeframe: 'Mar — Apr 2026',
      role: 'iOS Developer & UX Researcher',
      organization: 'Apple Developer Academy @ UC Surabaya',
      summary:
        'An iOS self-development app built through Challenge-Based Learning (CBL) that turns overwhelming ambitions into personalized, actionable milestones.',
      coverImage: '/images/linkedin/media_017.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_017.jpg',
          caption: 'Oslo Team Presentation at Apple Developer Academy @ UC Surabaya',
        },
      ],
      collaborators: [
        { name: 'Aaron Soelistiono' },
        { name: 'Arya Prasetya' },
        { name: 'William Constantine Jioe' },
        { name: 'Ryvaley Electra' },
      ],
      impactMetrics: ['Personalized Milestone Pipeline', 'CBL User Research'],
      tags: ['iOS Development', 'Swift', 'SwiftUI', 'Challenge-Based Learning', 'User Research'],
      caseStudy: {
        context:
          'Developed during Challenge 1 at Apple Developer Academy @ UC Surabaya.',
        problemStatement:
          'People often stall on big goals not from a lack of motivation, but because they lack a structured, adaptable breakdown of next steps.',
        processAndDecisions: [
          'Conducted user interviews to reframe the problem from generic habit tracking to personalized goal decomposition.',
          'Designed an adjustable milestone pipeline in SwiftUI focused on clarity and flexibility.',
        ],
        keyHighlights: [
          'Guided goal-scoping onboarding tailored to user pace.',
          'Flexible milestone adjustments that prevent streak anxiety.',
        ],
        outcomesAndImpact: [
          'Delivered a research-validated iOS application and established strong cross-functional team workflows.',
        ],
      },
    },
    {
      id: 'splitbill-pm-case-study',
      index: '07',
      title: 'SplitBill — Project Management & Scope Architecture',
      subtitle: 'WBS, MoSCoW Prioritization & Jira Scrum Roadmap',
      category: 'Project Management',
      timeframe: 'Sep 2026',
      role: 'Project Manager (Growth Focus)',
      organization: 'Apple Developer Academy @ UC Surabaya',
      summary:
        'End-to-end project management case study translating a complex SplitBill app into Scope Statements, a 100%-Rule WBS, MoSCoW tiers, and Jira sprints.',
      coverImage: '/images/linkedin/media_011.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_011.jpg',
          caption: 'Project Management Synthesis — Scope Statements, 100% Rule WBS & MoSCoW',
        },
        {
          url: '/images/linkedin/media_012.jpg',
          caption: 'Presenting the SplitBill Project Plan & Jira Scrum Structure at Apple Developer Academy',
        },
      ],
      impactMetrics: ['100%-Rule WBS & Gantt', 'Jira Scrum Simulation'],
      tags: ['Project Management', 'WBS', 'MoSCoW Prioritization', 'Jira & Scrum', 'Timeboxing'],
      caseStudy: {
        context:
          'Completed during Challenge 4 at Apple Developer Academy @ UC Surabaya as a dedicated Project Management Growth Focus.',
        problemStatement:
          'Without an explicit Definition of Done, product scope quietly spirals from basic receipt scanning into tax detection, line-item parsing, and debt simplification.',
        processAndDecisions: [
          'Authored formal Scope Statements defining objectives, deliverables, exclusions, and constraints.',
          'Built a deliverable-oriented Work Breakdown Structure (WBS) satisfying the 100% Rule and prioritized MVP features with MoSCoW.',
          'Simulated a Scrum team structure in Jira with sprint dependencies, timeboxing, and a Gantt chart.',
        ],
        keyHighlights: [
          'Practical scope-creep mitigation using MoSCoW prioritization.',
          'Structured Jira Scrum roadmap and milestone planning.',
        ],
        outcomesAndImpact: [
          'Turned a raw product concept into an execution-ready project plan within 10 days.',
        ],
      },
    },
  ],

  // ==========================================================================
  // 3. CURATED EXPERIENCE & LEADERSHIP (Separate, accurate roles & verified photos)
  // ==========================================================================
  experience: [
    {
      id: 'exp-apple-academy-2026',
      title: 'iOS Developer & Product Builder',
      companyName: 'Apple Developer Academy @ UC Surabaya',
      employmentType: 'Cohort 2026',
      location: 'Surabaya, Indonesia',
      startedOn: 'Mar 2026',
      finishedOn: 'Present',
      highlights: [
        'Collaborate in cross-functional teams using Challenge-Based Learning (CBL) to research, design, and ship native iOS/iPadOS apps (Oslo, Pao!, SHUO!, StrumMeng — published on the App Store).',
        'Lead end-to-end Project Management including Scope Statements, Work Breakdown Structures (WBS), MoSCoW prioritization, and Jira sprint planning.',
      ],
      skills: ['Project Management', 'iOS Development', 'SwiftUI', 'Challenge-Based Learning'],
      photos: [
        {
          url: '/images/linkedin/media_002.jpg',
          caption: 'Apple Developer Academy @ UC Surabaya',
        },
        {
          url: '/images/linkedin/media_033.jpg',
          caption: 'Apple Developer Academy Cohort 2026',
        },
      ],
    },
    {
      id: 'exp-lead-camp-2026',
      title: 'Co-Facilitator Coordinator — Lead Camp 2026',
      companyName: 'Universitas Ciputra Surabaya',
      employmentType: 'Leadership & Coordination',
      location: 'Surabaya, Indonesia',
      startedOn: 'Dec 2025',
      finishedOn: 'Jun 2026',
      highlights: [
        'Oversaw the co-facilitator team across Lead Camp 2026—planning facilitator pairings, assigning mentee groups, and balancing team workloads.',
        'Facilitated communication between mentors and co-facilitators while resolving operational challenges during the program.',
      ],
      skills: ['Team Coordination', 'People Management', 'Problem Solving'],
      photos: [
        {
          url: '/images/custom/leadcamp_coord.jpg',
          caption: 'Co-Facilitator Coordinator & Team — Lead Camp 2026',
        },
      ],
    },
    {
      id: 'exp-student-mentor-coordinator',
      title: 'Student Mentor Coordinator',
      companyName: 'Mentoring Department @ Universitas Ciputra Surabaya',
      employmentType: 'Department Leadership',
      location: 'Surabaya, Indonesia',
      startedOn: 'May 2025',
      finishedOn: 'May 2026',
      highlights: [
        'Led the student mentoring team for the Informatics major—recruiting, interviewing, onboarding, and training new student mentors.',
        'Partnered with the core leadership team to plan the mentoring structure and drive key implementation decisions.',
      ],
      skills: ['Leadership', 'Mentoring', 'Team Management', 'People Management'],
      photos: [
        {
          url: '/images/custom/mentor_coord_1.jpg',
          caption: 'Student Mentor Coordinator & Informatics Mentoring Team',
        },
      ],
    },
    {
      id: 'exp-ppk-ormawa-head',
      title: 'Head of Department — PPK Ormawa',
      companyName: 'Mentoring Department @ Universitas Ciputra Surabaya',
      employmentType: 'Program Leadership',
      location: 'Surabaya, Indonesia',
      startedOn: 'Jan 2025',
      finishedOn: 'May 2026',
      highlights: [
        'Led the planning and proposal phase of a community economic empowerment program—managing team delegation, village field surveys, and faculty mentor coordination.',
      ],
      skills: ['Project Planning', 'Team Delegation', 'Stakeholder Coordination'],
      photos: [
        {
          url: '/images/linkedin/media_052.jpg',
          caption: 'PPK Ormawa Team & Faculty Mentor Coordination',
        },
        {
          url: '/images/linkedin/media_053.jpg',
          caption: 'PPK Ormawa Village Outreach & Field Survey',
        },
      ],
    },
    {
      id: 'exp-sadive-vp',
      title: 'Vice President — SADIVE 2025',
      companyName: 'Mentoring Department @ Universitas Ciputra Surabaya',
      employmentType: 'Executive Leadership',
      location: 'Surabaya, Indonesia',
      startedOn: 'Aug 2025',
      finishedOn: 'Apr 2026',
      highlights: [
        'Directed strategic planning and cross-team execution to ensure all SADIVE 2025 initiatives aligned with organizational goals.',
        'Represented the organization in stakeholder communication and public speaking sessions.',
      ],
      skills: ['Strategic Planning', 'Public Speaking', 'Executive Leadership'],
      photos: [
        {
          url: '/images/custom/sadive_board.jpg',
          caption: 'SADIVE 2025 Core Executive Team',
        },
        {
          url: '/images/linkedin/media_043.jpg',
          caption: 'SADIVE 2025 Committee at Universitas Ciputra',
        },
      ],
    },
    {
      id: 'exp-uc-election-pdd',
      title: 'PDD Documentation Coordinator — UC Election Day 2026',
      companyName: 'Universitas Ciputra Surabaya',
      employmentType: 'Creative & Project Coordination',
      location: 'Surabaya, Indonesia',
      startedOn: 'Oct 2025',
      finishedOn: 'Apr 2026',
      highlights: [
        'Led the visual documentation division before, during, and after UC Election Day 2026—managing task distribution, production workflows, and cross-division coordination.',
        'Developed content plans and directed promotional trailers, visual assets, and event recap videos.',
      ],
      skills: ['Project Coordination', 'Creative Direction', 'Team Management', 'Digital Storytelling'],
      photos: [
        {
          url: '/images/custom/uced_coord.jpg',
          caption: 'PDD Documentation Coordinator & Team — UC Election Day 2026',
        },
      ],
    },
    {
      id: 'exp-ucan-2025',
      title: 'Nomination Coordinator — UCAN 2025',
      companyName: 'Universitas Ciputra Awarding Night',
      employmentType: 'Division Coordinator',
      location: 'Surabaya, Indonesia',
      startedOn: 'Dec 2024',
      finishedOn: 'May 2025',
      highlights: [
        'Led the Nomination Division for the university-wide student organization awarding event—chairing meetings, delegating tasks, and finalizing award categories and certificates.',
      ],
      skills: ['Event Coordination', 'Decision-Making', 'Team Delegation'],
      photos: [
        {
          url: '/images/linkedin/media_084.jpg',
          caption: 'Nomination Division at Universitas Ciputra Awarding Night (UCAN) 2025',
        },
      ],
    },
  ],

  // ==========================================================================
  // 4. EDUCATION
  // ==========================================================================
  education: [
    {
      id: 'edu-uc-surabaya',
      schoolName: 'Universitas Ciputra Surabaya',
      degreeName: 'Undergraduate — Informatics',
      fieldOfStudy: 'Product Development, iOS Engineering & Project Management',
      startDate: 'Sep 2023',
      endDate: 'Present',
      notes: [
        'Apple Developer Academy @ UC Cohort 2026 & Apple Foundation Program Alumna.',
        '3× National Competition Winner in UI/UX Design & Data Science.',
      ],
      activities: [
        'Apple Developer Academy @ UC',
        'Student Mentor Coordinator',
        'Vice President SADIVE 2025',
        'Head of PPK Ormawa',
      ],
    },
  ],

  // ==========================================================================
  // 5. CORE CAPABILITIES & SKILLS
  // ==========================================================================
  skillCategories: [
    {
      id: 'skills-pm',
      title: 'Project Management & Leadership',
      subtitle: 'Scoping, agile planning & cross-functional alignment',
      skills: [
        'Project Management',
        'Project Planning & WBS',
        'MoSCoW & Timeboxing',
        'Jira & Scrum Workflows',
        'Challenge-Based Learning (CBL)',
        'Lean Canvas',
        'Team & People Management',
        'Decision-Making',
        'Public Speaking',
      ],
    },
    {
      id: 'skills-design',
      title: 'Product & UI/UX Design',
      subtitle: 'Human-centered research, prototyping & usability testing',
      skills: [
        'UI/UX Design',
        'User-Centered Design (UCD)',
        'Design Thinking',
        'UX Research & Interviews',
        'Usability Testing',
        'Figma & Sketch',
        'Wireframing & Prototyping',
      ],
    },
    {
      id: 'skills-ios',
      title: 'iOS & Software Development',
      subtitle: 'Native Apple frameworks & web fundamentals',
      skills: [
        'iOS & iPadOS Development',
        'Swift & SwiftUI',
        'SwiftData',
        'Bonjour Network & Core Motion',
        'AVFoundation & AVAudioEngine',
        'SpriteKit & GameplayKit',
        'SpeechAnalyzer & Xcode',
      ],
    },
    {
      id: 'skills-data',
      title: 'Data Science & AI Integration',
      subtitle: 'On-device AI models & Python data analytics',
      skills: [
        'Core ML & Foundation Models',
        'RAG AI Product UX',
        'Python for Data Science',
        'Data Analysis',
        'Data Visualization',
      ],
    },
  ],

  // ==========================================================================
  // 6. CERTIFICATIONS
  // ==========================================================================
  certifications: [
    {
      id: 'cert-apple-foundation',
      name: 'Apple Foundation Program @ UC',
      authority: 'Apple Developer Academy @ UC',
      startedOn: 'May 2023',
      categoryTag: 'iOS & Design Thinking',
      certificateImage: '/images/linkedin/media_104.jpg',
    },
    {
      id: 'cert-ibm-data-analysis',
      name: 'Data Analysis with Python',
      authority: 'IBM SkillsBuild',
      startedOn: 'May 2025',
      url: 'https://courses.skillsbuild.skillsnetwork.site/certificates/f217b887cb014adf9e6f6053649efd40',
      categoryTag: 'Data Science',
      certificateImage: '/images/custom/ibm_data_analysis.jpg',
    },
    {
      id: 'cert-ibm-python-101',
      name: 'Python 101 for Data Science',
      authority: 'IBM SkillsBuild',
      startedOn: 'May 2025',
      url: 'https://courses.skillsbuild.skillsnetwork.site/certificates/3ec459c5e2a64aeea12843f78f2bf1e3',
      categoryTag: 'Data Science',
      certificateImage: '/images/linkedin/media_107.jpg',
    },
    {
      id: 'cert-ibm-data-viz',
      name: 'Data Visualization with Python',
      authority: 'IBM SkillsBuild',
      startedOn: 'May 2025',
      url: 'https://courses.skillsbuild.skillsnetwork.site/certificates/0fcc20780a9749d7a44420e4c379f418',
      categoryTag: 'Data Science',
      certificateImage: '/images/custom/ibm_data_viz.jpg',
    },
    {
      id: 'cert-kaggle-python',
      name: 'Python Certificate',
      authority: 'Kaggle',
      startedOn: 'Mar 2025',
      categoryTag: 'Data Science',
      certificateImage: '/images/linkedin/media_111.jpg',
    },
  ],

  // ==========================================================================
  // 7. HONORS & AWARDS
  // ==========================================================================
  honors: [
    {
      id: 'honor-itase-fest-7',
      title: '1st Place — UI/UX Design Competition (Zeneat)',
      issuer: 'ITASE Fest 7.0 • Telkom University Purwokerto',
      issuedOn: 'Nov 2026',
      description:
        'Won 1st Champion for designing Zeneat, a personalized nutrition and AI food scanner app built with a User-Centered Design approach (4.58/5 usability score).',
      relatedProjectId: 'zeneat-itase-fest',
      collaborators: ['Graciella Chelsea Lu', 'Michelle Mercy Phe'],
      coverImage: '/images/linkedin/media_004.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_004.jpg',
          caption: '1st Champion UI/UX Design Team at ITASE Fest 7.0',
        },
        {
          url: '/images/linkedin/media_005.jpg',
          caption: 'Official 1st Place Certificate — ITASE Fest 7.0',
        },
      ],
    },
    {
      id: 'honor-digicomp-2026',
      title: '1st Place — DigiComp National UI/UX Competition (RUASA)',
      issuer: 'DigiComp 2026 • Petra Christian University',
      issuedOn: 'May 2026',
      description:
        'Awarded 1st Place for RUASA, an AI-powered mental well-being app enabling early burnout detection through reflective RAG journaling.',
      relatedProjectId: 'ruasa-digicomp-2026',
      collaborators: ['Graciella Chelsea Lu', 'Priscilia King Chandra'],
      coverImage: '/images/linkedin/media_027.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_027.jpg',
          caption: '1st Place Winner at Petra Christian University (DigiComp 2026)',
        },
        {
          url: '/images/linkedin/media_026.jpg',
          caption: 'Official 1st Place Certificate — DigiComp 2026',
        },
      ],
    },
    {
      id: 'honor-minetoday-2025',
      title: '2nd Place — MineToday Data Science Competition',
      issuer: 'IT Today • IPB University',
      issuedOn: 'Sep 2025',
      description:
        'Secured 2nd Place in the national Data Science competition hosted by IPB University, solving real-world analytical problems through data modeling.',
      collaborators: ['Marcellino Indra Wijaya', 'Clarice Harijanto'],
      coverImage: '/images/linkedin/media_044.jpg',
      gallery: [
        {
          url: '/images/linkedin/media_044.jpg',
          caption: '2nd Place Winner at IPB University (MineToday 2025)',
        },
        {
          url: '/images/linkedin/media_045.jpg',
          caption: 'Official 2nd Place Certificate — MineToday 2025',
        },
      ],
    },
  ],
};
