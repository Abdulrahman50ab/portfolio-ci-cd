interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  link?: string;
  bullets: string[];
}

interface ProjectEntry {
  title: string;
  meta: string;
  techStack: string;
  bullets: string[];
}

const expertiseGroups = [
  {
    label: 'Programming Languages',
    items: 'Dart, Python, JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3, Tailwind CSS',
  },
  {
    label: 'Generative AI & Agentic Architectures',
    items:
      'LangGraph Multi-Agent Workflows, Dynamic Few-Shot RAG, Gemini 1.5 Flash, pgvector Embeddings, Vector Search, Structured JSON Extraction, Human-in-the-Loop (HITL), Tool Calling, Semantic Caching',
  },
  {
    label: 'Cross-Platform Mobile & Desktop',
    items:
      'Flutter 3.x (iOS, Android, Windows Desktop, macOS, Linux), Dart Isolates, Provider, Riverpod, Native Platform Channels (C++/Java), ESC/POS Thermal Hardware Communication, Offline-First Sync',
  },
  {
    label: 'Full-Stack Web & Backend Engineering',
    items:
      'Next.js 14 (App Router & Server Actions), React 18, Node.js, Express.js, Drizzle ORM, WebSockets, RESTful API Architecture, Lenis Momentum Scrolling, Responsive UI Systems',
  },
  {
    label: 'Database Systems & Cloud Architecture',
    items:
      'Neon PostgreSQL, Supabase, Cloud Firestore, MongoDB, Firebase Suite (Auth, Firestore, Cloud Functions, Storage), Vercel CI/CD, Git, GitHub Actions, Docker',
  },
];

const experiences: ExperienceItem[] = [
  {
    role: 'Software Engineer',
    company: 'IntelliG — Lahore, Pakistan',
    period: 'Jan 2026 – Dec 2026',
    bullets: [
      'Architect and deploy production-grade Generative AI pipelines and full-stack web applications serving enterprise client workflows across healthcare, finance, and operational analytics.',
      'Engineer LangGraph multi-agent orchestration frameworks with dynamic RAG routing and pgvector semantic indexing, reducing LLM token consumption by 35% while increasing document retrieval accuracy.',
      'Design high-throughput REST endpoints and relational database schemas using Drizzle ORM and Neon PostgreSQL, maintaining p95 API response times below 180 ms under continuous load.',
      'Spearhead frontend architecture using Next.js 14 App Router and React 18, implementing automated CI/CD pipelines on Vercel with zero-downtime rollouts and automated testing checks.',
    ],
  },
  {
    role: 'Founder & Lead Software Architect',
    company: 'Abaixo — Digital Product Engineering',
    period: 'Jun 2025 – Present',
    link: 'abaixo.online',
    bullets: [
      'Founded and direct a digital product engineering firm, architecting scalable commercial SaaS platforms, cross-platform mobile solutions, and enterprise web applications.',
      'Delivered end-to-end commercial solutions including cloud restaurant POS systems, automated voice dictation desktop engines, and real-time competitive learning platforms.',
      'Supervised client SDLC lifecycle from systems architecture, security reviews, and schema design to high-availability deployment, securing 99.9% application uptime across all hosted client workloads.',
      'Standardized company-wide engineering guidelines, enforcing strict 8 pt design systems, vector iconography, robust error boundaries, and zero-data-loss database mutations.',
    ],
  },
  {
    role: 'Flutter & Web Developer',
    company: 'IzzaTech — Lahore, Pakistan',
    period: 'Nov 2024 – Apr 2025 (6 Months)',
    bullets: [
      'Engineered cross-platform Flutter applications and React/Neon PostgreSQL web platforms delivered as commercial SaaS offerings to regional businesses.',
      'Refactored legacy client mobile codebases, eliminating memory leaks and UI rendering bottlenecks to achieve consistent 60 fps performance across low-end Android and iOS devices.',
      'Integrated secure Firebase Authentication, Firestore real-time snapshot listeners, and RESTful APIs across production mobile client deployments.',
      'Collaborated directly with client stakeholders to translate complex operational specifications into production code with automated CI/CD builds.',
    ],
  },
];

const flagshipSystems: ProjectEntry[] = [
  {
    title: 'DocFlow AI — Intelligent Document Extraction & Agentic RAG Platform',
    meta: 'docflow-manager.vercel.app · github.com/Abdulrahman50ab/Docflow',
    techStack:
      'Gemini 1.5 Flash, LangGraph, Dynamic RAG, pgvector, PostgreSQL, Drizzle ORM, Express.js, React, Vercel',
    bullets: [
      'Engineered an autonomous document extraction platform converting complex financial contracts, invoices, and utility receipts into structured JSON schemas with a verified 96% accuracy rate.',
      'Implemented multi-agent LangGraph workflows with Dynamic Few-Shot RAG and pgvector cosine similarity ranking for automated schema inference and document classification.',
      'Integrated Human-in-the-Loop (HITL) review checkpoints and field-level confidence scores, achieving an average end-to-end processing latency of 1.5 seconds.',
      'Constructed resilient audit logging and verified user feedback loops that continuously tune extraction prompts and schema embeddings.',
    ],
  },
  {
    title: 'Abaixo — Digital Product Engineering Agency Platform',
    meta: 'abaixo.online · Private Commercial Codebase',
    techStack: 'Next.js 14, React 18, Tailwind CSS, Lenis Momentum Scroll, Firebase, Vercel',
    bullets: [
      'Designed and built the flagship commercial agency platform spanning 81 production routes with fluid responsive design and sub-second page transitions.',
      'Integrated frictionless momentum scrolling mechanics, optimized server components, and Firebase infrastructure handling client intake and portfolio delivery.',
      'Architected modern aesthetic interface adhering to bespoke color theory, responsive typography scales, and modular component reusability.',
    ],
  },
  {
    title: 'FlowVoice — Voice-to-Text & Desktop Workflow Automation Engine',
    meta: 'flowvoice.abaixo.online · Private Codebase',
    techStack:
      'Python, Real-Time Audio Streaming, Speech Recognition, LLM Post-Processing, OS Virtual Keyboard Injection',
    bullets: [
      'Developed a low-latency desktop voice dictation engine capturing continuous PCM microphone buffers and streaming them through neural speech models.',
      'Built an LLM post-processing layer that strips verbal fillers, auto-corrects technical terminology, and injects clean text into any active OS application window at sub-200 ms processing cycles.',
      'Engineered global operating system keyboard listeners and automated context injection enabling hands-free workflow automation across all IDEs and word processors.',
    ],
  },
  {
    title: 'RestoCloud POS — Multi-Platform Restaurant Management & Thermal Hardware Engine',
    meta: 'resto.abaixo.online · Private Commercial Codebase',
    techStack: 'Flutter 3.12 (Desktop & Mobile), Cloud Firestore, Provider, ESC/POS Hardware Printing',
    bullets: [
      'Engineered a production Point-of-Sale terminal operating seamlessly on Windows Desktop and Android with offline-resilient Cloud Firestore synchronization.',
      'Programmed a direct low-level ESC/POS hardware thermal receipt and kitchen order ticket (KOT) printing engine over USB and COM serial ports.',
      'Designed visual table layout managers, live order lifecycle tracking, role-based access control (Admin, Waiter, Kitchen), and real-time sales telemetry.',
    ],
  },
  {
    title: 'WantQuiz — Real-Time Competitive Learning & AI Quiz Platform',
    meta: 'wantquiz.com · Private Enterprise Codebase',
    techStack:
      'React 18, Express 5, Drizzle ORM, Neon PostgreSQL, WebSockets, Gemini API, Capacitor (Android/iOS)',
    bullets: [
      'Architected a full-stack real-time multiplayer quiz engine supporting synchronous competition with sub-100 ms WebSocket state propagation.',
      'Integrated Gemini AI endpoints for automated question generation across custom syllabus topics, powered by Drizzle ORM and Neon serverless PostgreSQL.',
      'Compiled unified cross-platform mobile apps for Android and iOS using Capacitor from a single React codebase.',
    ],
  },
];

const researchProjects: ProjectEntry[] = [
  {
    title: 'ProctorAI — Automated Exam Integrity & Computer Vision Proctoring',
    meta: 'github.com/Abdulrahman50ab/proctorai · Public Repository',
    techStack: 'Python, OpenCV, MediaPipe, Face Mesh, Head Pose Estimation, TensorFlow',
    bullets: [
      'Engineered automated exam proctoring pipeline with multi-face detection, head pose estimation (yaw, pitch, roll), gaze tracking, and active window monitoring.',
      'Implemented suspicious activity logging with automated timestamped violation snapshots and real-time integrity scoring.',
    ],
  },
  {
    title: 'Jarvis — Voice-Activated AI Assistant & Desktop Automation',
    meta: 'github.com/Abdulrahman50ab/jarvis · Public Repository',
    techStack: 'Python, SpeechRecognition, Pyttsx3, OS Command Pipeline, Web Automation',
    bullets: [
      'Engineered desktop AI assistant executing natural language commands for application launching, system volume management, automated browser tasks, and information retrieval.',
    ],
  },
  {
    title: 'UniRide — University Transport & Fleet Telemetry System',
    meta: 'Academic & Enterprise Solution',
    techStack: 'Flutter, Node.js, Express.js, MongoDB, Google Maps Platform API, WebSockets',
    bullets: [
      'Developed campus transportation management platform serving 500+ active university students with live vehicle GPS tracking and seat reservation engines.',
      'Integrated push notification alerts for bus departures, route deviation detection, and offline transit schedules.',
    ],
  },
];

const ProjectSectionList = ({ projects }: { projects: ProjectEntry[] }) => (
  <div className="space-y-3">
    {projects.map((project) => (
      <div key={project.title}>
        <h3 className="text-xs font-bold text-slate-900">{project.title}</h3>
        <p className="text-[10px] font-medium text-indigo-700">{project.meta}</p>
        <p className="text-[10px] text-slate-600 italic mt-0.5">
          Tech Stack: {project.techStack}
        </p>
        <ul className="list-disc pl-4 text-xs text-slate-800 mt-1 space-y-0.5">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

/** Print-friendly fallback view aligned with public/Abdul_Rahman-c-v.pdf. */
const PrintableCV = () => {
  return (
    <div
      id="printable-cv"
      className="hidden print:block bg-white text-black p-8 font-sans text-sm max-w-4xl mx-auto leading-relaxed"
    >
      {/* Header */}
      <div className="text-center border-b-2 border-slate-800 pb-4 mb-5">
        <h1 className="text-3xl font-extrabold tracking-tight uppercase text-slate-900">
          Abdul Rahman
        </h1>
        <p className="text-xs font-bold text-indigo-700 tracking-wider uppercase mt-1">
          Software Engineer | Full-Stack, Mobile &amp; AI Systems Architect
        </p>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-2 font-medium">
          <span>Lahore, Pakistan</span>
          <span>·</span>
          <span>+92 301-0401544</span>
          <span>·</span>
          <a href="mailto:abdulrahman50ab@gmail.com" className="text-slate-800 underline">
            abdulrahman50ab@gmail.com
          </a>
          <span>·</span>
          <a href="https://www.linkedin.com/in/abdulrahman50" className="text-slate-800 underline">
            linkedin.com/in/abdulrahman50
          </a>
          <span>·</span>
          <a href="https://github.com/Abdulrahman50ab" className="text-slate-800 underline">
            github.com/Abdulrahman50ab
          </a>
        </div>
      </div>

      {/* Professional Profile */}
      <div className="mb-5 text-left">
        <h2 className="text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">
          Professional Profile
        </h2>
        <p className="text-xs text-slate-800">
          Full-Stack Software Engineer and AI Systems Architect with comprehensive expertise in
          architecting, engineering, and deploying mission-critical distributed web platforms, agentic
          AI pipelines, and native cross-platform applications. Delivered 15+ production systems
          across Flutter (Mobile &amp; Desktop), Next.js 14/React 18, and LangGraph RAG workflows,
          consistently achieving sub-second API latencies and high-precision data extraction (96%).
          Founder and Lead Software Architect at Abaixo, overseeing commercial SaaS engineering,
          enterprise restaurant management solutions, and low-latency desktop voice dictation engines.
          Specialized in high-throughput database design, microservice architectures, real-time
          WebSocket state synchronization, and low-level POS hardware integrations.
        </p>
      </div>

      {/* Areas of Expertise */}
      <div className="mb-5 text-left">
        <h2 className="text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">
          Areas of Expertise &amp; Technical Proficiencies
        </h2>
        <div className="space-y-1 text-xs text-slate-800">
          {expertiseGroups.map((group) => (
            <p key={group.label}>
              <strong className="text-slate-900">{group.label}:</strong> {group.items}
            </p>
          ))}
        </div>
      </div>

      {/* Professional Experience */}
      <div className="mb-5 text-left">
        <h2 className="text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">
          Professional Experience
        </h2>
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.period}`}>
              <div className="flex justify-between items-baseline">
                <h3 className="text-xs font-bold text-slate-900">
                  {exp.role} | {exp.company}
                </h3>
                <span className="text-xs font-semibold text-slate-600">{exp.period}</span>
              </div>
              {exp.link && (
                <p className="text-[10px] font-medium text-indigo-700">{exp.link}</p>
              )}
              <ul className="list-disc pl-4 text-xs text-slate-800 mt-1 space-y-0.5">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Flagship Platforms */}
      <div className="mb-5 text-left">
        <h2 className="text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">
          Flagship Commercial Platforms &amp; SaaS Systems
        </h2>
        <ProjectSectionList projects={flagshipSystems} />
      </div>

      {/* Research Projects */}
      <div className="mb-5 text-left">
        <h2 className="text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">
          Systems Engineering &amp; AI Research Projects
        </h2>
        <ProjectSectionList projects={researchProjects} />
      </div>

      {/* Education */}
      <div className="text-left">
        <h2 className="text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-300 pb-1 mb-2">
          Education &amp; Academic Credentials
        </h2>
        <div className="flex justify-between items-baseline">
          <h3 className="text-xs font-bold text-slate-900">
            Bachelor of Science in Computer Science (BS CS) | Riphah International University,
            Lahore
          </h3>
          <span className="text-xs font-semibold text-slate-600">2023 – 2027</span>
        </div>
        <p className="text-xs text-slate-700 mt-0.5">
          Cumulative GPA: 3.93 / 4.00 (High Honors)
        </p>
        <p className="text-xs text-slate-700 mt-0.5">
          <strong className="text-slate-900">Key Coursework:</strong> Distributed Systems, Mobile
          Computing, Data Structures &amp; Algorithms, Object-Oriented Software Engineering, Database
          Systems, Computer Networks
        </p>
      </div>
    </div>
  );
};

export default PrintableCV;
