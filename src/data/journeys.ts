import type { CareerOSState } from '../types/career';
import { UNIFIED_OPPORTUNITIES } from './opportunities';

export const HERO_BANNER_IMAGE = '/src/assets/images/career_clarity_hero_1796289872639.jpg';

export const JOURNEY_PRESETS: Record<string, CareerOSState> = {
  aarav: {
    profile: {
      id: 'aarav',
      name: 'Aarav Sharma',
      avatarUrl: '/src/assets/images/avatar_student_aarav_1796289872706.jpg',
      stage: 'class_10',
      stageLabel: 'Class 10 Graduate',
      confusionStatement:
        "I just finished Class 10. I don't know which stream to pick, which skills to learn, what projects I can build, or how to find hackathons and future internships.",
      interests: ['Building smart gadgets', 'Math puzzles', 'How apps & AI work'],
      strengths: ['Logical thinking', 'Curious experimenter', 'Patient problem-solver'],
      constraints: '8 hrs/week alongside Class 11 schoolwork · No prior coding background',
      targetCareer: 'AI Systems & Robotics Engineer',
      recommendedStreamOrDegree: 'Class 11–12 Science (PCM + Computer Science)',
      alternativePaths: ['Human-Computer Interaction & Product Engineering', 'Data Science & Quantitative Economics'],
      weeklyHoursAvailable: 8,
    },
    careerMatches: [
      {
        title: 'AI Systems & Robotics Engineer',
        recommendedStream: 'Class 11–12 Science (PCM + Computer Science)',
        whyItFits:
          'Combines your enjoyment of math puzzles and physical gadgets with software logic—without forcing you into rote memorization alone.',
        firstMilestone: 'Pick PCM + CS for Class 11 and write your first 30-line Python sensor simulator this week.',
        growthOutlook: 'High long-term demand across embedded AI, automation, and climate hardware.',
        keySkills: ['Python Foundations', 'Logic & Applied Math', 'Microcontroller Basics', 'Git & Documentation'],
        alternativePath: 'Mechatronics or Electronics + CS minor in college',
      },
      {
        title: 'Product & Full-Stack Software Engineer',
        recommendedStream: 'Class 11–12 Science (PCM + Computer Science) or Commerce + Applied Math',
        whyItFits:
          'Lets you build tangible web/mobile tools quickly and enter student hackathons within 60 days.',
        firstMilestone: 'Build a clean 1-page interactive study planner using HTML, CSS, and JavaScript.',
        growthOutlook: 'Fastest pathway to freelance prototypes, hackathons, and college internships.',
        keySkills: ['Web Fundamentals', 'TypeScript / JS', 'UI Problem Solving', 'GitHub Workflows'],
        alternativePath: 'B.Des in Interaction Design + CS electives',
      },
      {
        title: 'Applied Data & Quantitative Analyst',
        recommendedStream: 'Science (PCM) or Commerce with Core/Applied Mathematics',
        whyItFits:
          'Great if you enjoy spotting patterns in numbers and want flexibility across tech, finance, and research.',
        firstMilestone: 'Analyze your own weekly study hours in Python or a spreadsheet chart.',
        growthOutlook: 'Strong entry-level hiring across product analytics and AI evaluation.',
        keySkills: ['Statistics & Probability', 'Python Data Analysis', 'SQL Basics', 'Visual Storytelling'],
        alternativePath: 'B.Sc Data Science / Economics + Computing',
      },
    ],
    roadmap: [
      {
        id: 'phase-1',
        horizon: 'Months 1–3 · Immediate Clarity',
        title: 'Stream Choice & First Building Block',
        summary: 'Lock in Class 11 subjects without stress and ship your very first Python mini-project.',
        milestones: [
          {
            id: 'm1',
            title: 'Confirm Class 11 Stream: PCM + Computer Science',
            category: 'Stream & Academics',
            estimatedTime: '1 week',
            actionDetail: 'Review Class 11 Physics, Math, and Python CS syllabus to keep engineering & CS doors open.',
            completed: true,
          },
          {
            id: 'm2',
            title: 'Master Python loops, functions, and lists',
            category: 'Skill',
            estimatedTime: '4 weeks',
            actionDetail: 'Practice 25 minutes daily with small logic puzzles instead of passive video bingeing.',
            completed: true,
          },
          {
            id: 'm3',
            title: 'Create GitHub profile & push first repository',
            category: 'Identity',
            estimatedTime: '2 days',
            actionDetail: 'Publish your Class 11 Formula & Unit Explorer CLI with a clear README.',
            completed: false,
          },
        ],
      },
      {
        id: 'phase-2',
        horizon: 'Months 4–9 · Build & Compete',
        title: 'Hardware-Meets-Software Prototypes',
        summary: 'Bridge classroom math/physics with real builds and your first student innovation challenge.',
        milestones: [
          {
            id: 'm4',
            title: 'Build Smart Study Desk Light Simulator',
            category: 'Project',
            estimatedTime: '3 weeks',
            actionDetail: 'Use Python + basic sensor logic (or Wokwi virtual Arduino) to automate ambient study lighting.',
            completed: false,
          },
          {
            id: 'm5',
            title: 'Submit idea to INSPIRE-MANAK or ATL Marathon',
            category: 'Opportunity',
            estimatedTime: '2 weeks',
            actionDetail: 'Turn your desk prototype into a 1-page problem & solution pitch.',
            completed: false,
          },
          {
            id: 'm6',
            title: 'Explore Calculus & Vector intuition visually',
            category: 'Stream & Academics',
            estimatedTime: 'Ongoing',
            actionDetail: 'Connect Class 11 kinematics & trigonometry directly to robotics motion math.',
            completed: false,
          },
        ],
      },
      {
        id: 'phase-3',
        horizon: 'Class 12 → College Year 1 · Launchpad',
        title: 'Degree Shortlist, Portfolio & First Internship',
        summary: 'Enter university with 3 real projects, hackathon proof, and readiness for freshman internships.',
        milestones: [
          {
            id: 'm7',
            title: 'Shortlist B.Tech / B.S. CS & Robotics programs',
            category: 'Stream & Academics',
            estimatedTime: '3 weeks',
            actionDetail: 'Balance JEE/entrance prep with project-friendly universities and IIIT/NIT/global options.',
            completed: false,
          },
          {
            id: 'm8',
            title: 'Ship 1 AI-assisted web tool for classmates',
            category: 'Project',
            estimatedTime: '4 weeks',
            actionDetail: 'Build a Physics doubt visualizer or flashcard quizzer using APIs.',
            completed: false,
          },
          {
            id: 'm9',
            title: 'Prepare student portfolio & apply to summer research/internships',
            category: 'Identity',
            estimatedTime: '2 weeks',
            actionDetail: 'Package your 3 projects, hackathon participation, and GitHub work into a crisp 1-page CV.',
            completed: false,
          },
        ],
      },
    ],
    skills: [
      {
        id: 'sk-python',
        name: 'Python Problem Solving',
        category: 'Core Programming',
        currentLevel: 'Practicing',
        targetLevel: 'Project-Ready for CLI & Automation',
        gapReason: 'Needed to turn math logic into working scripts and hardware prototypes.',
        dailyPlanTask: 'Solve 1 function-based puzzle (25 mins) without looking at the solution first.',
        resourceTitle: 'Automate the Boring Stuff + CS50P Week 0–3',
        resourceType: 'Course',
        practicePrompt:
          'Write the logic (in Python or pseudocode) for a function that takes a list of daily study minutes over 7 days and returns the longest streak of days >= 45 minutes.',
      },
      {
        id: 'sk-git',
        name: 'Git & GitHub Versioning',
        category: 'Developer Workflow',
        currentLevel: 'Exploring',
        targetLevel: 'Clean commits + README documentation',
        gapReason: 'Every hackathon and future internship looks at real shipped code on GitHub.',
        dailyPlanTask: 'Practice git init, add, commit, and writing a 5-line Markdown README.',
        resourceTitle: 'GitHub Skills: Introduction to GitHub',
        resourceType: 'Interactive Lab',
        practicePrompt:
          'Explain in 3 simple sentences what happens differently when you run `git add` versus `git commit`, and why commit messages matter.',
      },
      {
        id: 'sk-embedded',
        name: 'Sensor & Circuit Logic (Wokwi)',
        category: 'Hardware & Robotics',
        currentLevel: 'Not Started',
        targetLevel: 'Simulate 2 sensor-triggered circuits',
        gapReason: 'Lets you prototype gadgets virtually for free before buying physical Arduino kits.',
        dailyPlanTask: 'Wire a virtual LED + ultrasonic distance sensor in Wokwi browser simulator.',
        resourceTitle: 'Wokwi Virtual Arduino & ESP32 Playground',
        resourceType: 'Interactive Lab',
        practicePrompt:
          'Suppose an ultrasonic sensor on your study desk detects someone sitting within 60 cm. How would you prevent the desk lamp from flickering if they lean back briefly for 2 seconds?',
      },
      {
        id: 'sk-math',
        name: 'Applied Logic & Linear Thinking',
        category: 'Academic Bridge',
        currentLevel: 'Practicing',
        targetLevel: 'Connect Class 11 Math to algorithms',
        gapReason: 'Transforms school math from dry formulas into the foundation of AI and robotics.',
        dailyPlanTask: 'Map one Class 11 coordinate geometry formula to 2D robot movement.',
        resourceTitle: '3Blue1Brown Essence of Linear Algebra (Intro)',
        resourceType: 'Challenge',
        practicePrompt:
          'A small rover starts at (0, 0) and moves to (3, 4). What is the straight-line distance it traveled, and why does that formula matter in AI similarity search?',
      },
    ],
    projects: [
      {
        id: 'proj-formula-cli',
        title: 'Class 11 Physics & Math Formula Explorer',
        difficulty: 'Starter',
        problemStatement:
          'Class 11 students waste time flipping through notes for kinematics and trigonometry formulas. Build an interactive Python tool that solves and explains step-by-step.',
        skillsUsed: ['Python', 'Conditionals & Functions', 'GitHub README'],
        architectureSteps: [
          { id: 'ps1', title: 'Create a clean menu of 5 core kinematics & geometry formulas', done: true },
          { id: 'ps2', title: 'Validate numeric inputs so invalid units never crash the program', done: true },
          { id: 'ps3', title: 'Print step-by-step substitution along with the final answer', done: false },
          { id: 'ps4', title: 'Write a clear GitHub README with sample terminal output', done: false },
        ],
        githubReadmeDraft: `# Formula Explorer CLI\n\nBuilt during Class 11 transition to connect Physics & Math concepts with Python programming.\n\n## Features\n- Step-by-step kinematics & vector magnitude solver\n- Unit checks and beginner-friendly error prompts\n\n## Run Locally\n\`\`\`bash\npython explorer.py\n\`\`\``,
        openSourceSuggestion: 'Browse "first-timers-only" Python CLI documentation issues on GitHub.',
        status: 'Building',
      },
      {
        id: 'proj-desk-lamp',
        title: 'Smart Posture & Ambient Study Lamp Prototype',
        difficulty: 'Intermediate',
        problemStatement:
          'Students study late with poor lighting and posture. Simulate an ultrasonic + LDR sensor controller that adjusts light and reminds for 45-minute breaks.',
        skillsUsed: ['Sensor Logic', 'State Machines', 'Problem Pitching'],
        architectureSteps: [
          { id: 'ps5', title: 'Design state diagram: Idle -> Studying -> Break Alert', done: false },
          { id: 'ps6', title: 'Simulate distance + light threshold in Wokwi', done: false },
          { id: 'ps7', title: 'Record a 60-second demo video explaining the problem', done: false },
          { id: 'ps8', title: 'Package 1-page pitch for ATL Tinkering Marathon', done: false },
        ],
        githubReadmeDraft: `# Smart Study Lamp Controller\n\nVirtual Arduino prototype designed for the ATL Tinkering Marathon.\n\n## Problem\nLong study sessions in dim rooms cause eye strain and fatigue.\n\n## Solution\nUses light-dependent resistor + presence timer to dim/brighten desk lighting and trigger 45-minute stretch reminders.`,
        openSourceSuggestion: 'Explore open-source Arduino starter examples on Wokwi Community.',
        status: 'Planned',
      },
    ],
    opportunities: UNIFIED_OPPORTUNITIES,
    identity: {
      headline: 'Class 11 Science (PCM + CS) Student · Aspiring AI & Robotics Builder',
      bioSummary:
        'Curious high-school builder exploring how mathematics, sensors, and Python turn everyday student problems into working prototypes. Currently building open-source learning utilities and preparing for national student innovation challenges.',
      portfolioTagline: 'Learning by building — from Class 10 curiosity to real engineering prototypes.',
      resumeBullets: [
        {
          context: 'Class 11 Formula Explorer (Python)',
          bullet:
            'Built an interactive Python CLI solver covering 5 core kinematics formulas with input validation and step-by-step explanations for peers.',
        },
        {
          context: 'ATL & INSPIRE-MANAK Prep',
          bullet:
            'Designed a state-machine prototype for an automated study desk light & posture timer using virtual ultrasonic and light sensors.',
        },
      ],
      readinessNotes: [
        'Keep every claim honest to your stage: highlight curiosity, shipped code, and measurable problem-solving.',
        'Add screenshots or a 45-second screen recording to your GitHub README before submitting to hackathons.',
      ],
    },
    weeklyPlan: [
      {
        id: 'w1',
        dayWindow: 'Mon–Tue',
        module: 'Learn',
        task: 'Finish Python list & function streak exercise (25 mins/day)',
        duration: '50 mins',
        completed: true,
      },
      {
        id: 'w2',
        dayWindow: 'Wed–Thu',
        module: 'Build',
        task: 'Add step-by-step formula output + README to Formula Explorer',
        duration: '2 hrs',
        completed: false,
      },
      {
        id: 'w3',
        dayWindow: 'Fri',
        module: 'Opportunity',
        task: 'Draft 1-page problem statement for INSPIRE-MANAK Challenge',
        duration: '1.5 hrs',
        completed: false,
      },
      {
        id: 'w4',
        dayWindow: 'Weekend',
        module: 'Identity',
        task: 'Run 1 friendly mock interview about your Formula Explorer project',
        duration: '45 mins',
        completed: false,
      },
    ],
    agentMessages: [
      {
        id: 'msg-1',
        role: 'assistant',
        content:
          "Welcome, Aarav. Since you just completed Class 10 and enjoy math puzzles and gadgets, your highest-leverage move right now isn't memorizing 50 career buzzwords—it's locking in Science (PCM + CS) for Class 11 while shipping your Formula Explorer CLI to GitHub this week. Once that README is live, we'll turn your Smart Study Lamp idea into your INSPIRE-MANAK submission.",
        suggestedNextAction: {
          label: 'Finish Formula Explorer Step 3',
          targetTab: 'build',
        },
        timestamp: 'Today · 09:00',
      },
    ],
  },

  meera: {
    profile: {
      id: 'meera',
      name: 'Meera Nair',
      avatarUrl: '/src/assets/images/avatar_student_meera_1796289874255.jpg',
      stage: 'college_early',
      stageLabel: 'B.Tech 2nd Year',
      confusionStatement:
        "I'm in 2nd year engineering and tired of only memorizing theory. I love visual interfaces and user research, and want to bridge design + frontend engineering to land my first summer internship.",
      interests: ['UI Systems & Typography', 'Human-Centered Design', 'Interactive Web Apps'],
      strengths: ['Visual taste', 'Empathy for users', 'Fast React prototyping'],
      constraints: '12 hrs/week between semester labs · Targeting Summer 2027 internships',
      targetCareer: 'Design Engineer (Frontend + Product UI)',
      recommendedStreamOrDegree: 'B.Tech CS/IT + HCI & Design Systems Portfolio Track',
      alternativePaths: ['Product Designer (UX/UI)', 'Frontend Product Engineer'],
      weeklyHoursAvailable: 12,
    },
    careerMatches: [
      {
        title: 'Design Engineer (Frontend + Product UI)',
        recommendedStream: 'Continue B.Tech + Open-Source UI Systems Portfolio',
        whyItFits:
          'Rare hybrid profile combining engineering execution (React/TypeScript) with visual clarity and user empathy.',
        firstMilestone: 'Ship an accessible component library demo with keyboard navigation and zero visual clutter.',
        growthOutlook: 'High demand at product startups and developer-tool companies.',
        keySkills: ['TypeScript & React', 'Accessibility (WCAG)', 'Design Systems', 'Motion & Micro-interactions'],
        alternativePath: 'Dedicated Product Design (UX) Master’s or Internship',
      },
    ],
    roadmap: [
      {
        id: 'm-p1',
        horizon: 'Months 1–2 · Portfolio Spine',
        title: 'React, TypeScript & Accessible Design Systems',
        summary: 'Replace generic clone apps with 2 deeply crafted interactive product case studies.',
        milestones: [
          {
            id: 'mm1',
            title: 'Master semantic HTML, WCAG focus states, and Tailwind architecture',
            category: 'Skill',
            estimatedTime: '2 weeks',
            actionDetail: 'Audit 1 existing project for keyboard navigation and 4.5:1 contrast.',
            completed: true,
          },
          {
            id: 'mm2',
            title: 'Ship Interactive Timetable & Focus Workspace App',
            category: 'Project',
            estimatedTime: '4 weeks',
            actionDetail: 'Include real state persistence, crisp typography, and a written UX rationale.',
            completed: false,
          },
          {
            id: 'mm3',
            title: 'Apply to Linearity Studio Product & Frontend Intern',
            category: 'Opportunity',
            estimatedTime: '1 week',
            actionDetail: 'Tailor resume bullets to highlight measurable interaction speedups.',
            completed: false,
          },
        ],
      },
    ],
    skills: [
      {
        id: 'sk-ts',
        name: 'TypeScript + React State Architecture',
        category: 'Frontend Engineering',
        currentLevel: 'Practicing',
        targetLevel: 'Clean typed hooks & zero runtime crashes',
        gapReason: 'Design Engineers must ship production code, not just Figma mocks.',
        dailyPlanTask: 'Refactor one component prop interface with strict union types.',
        resourceTitle: 'React Docs: Managing State + TypeScript Handbook',
        resourceType: 'Documentation',
        practicePrompt:
          'How do you model an async form state in TypeScript so it is impossible to show both an error banner and a success state simultaneously?',
      },
      {
        id: 'sk-a11y',
        name: 'Web Accessibility & Keyboard UX',
        category: 'Product Craft',
        currentLevel: 'Exploring',
        targetLevel: 'WCAG AA compliant interactive widgets',
        gapReason: 'Immediate differentiator in frontend internship code reviews.',
        dailyPlanTask: 'Test a modal or dropdown using only Tab, Enter, and Escape.',
        resourceTitle: 'WAI-ARIA Authoring Practices Guide',
        resourceType: 'Interactive Lab',
        practicePrompt:
          'Why is color alone insufficient for showing an overdue deadline in a student tracker, and what second cue should you pair with it?',
      },
    ],
    projects: [
      {
        id: 'proj-meera-1',
        title: 'Accessible Campus Timetable & Exam Planner',
        difficulty: 'Intermediate',
        problemStatement:
          'Students juggle messy PDF timetables. Build a keyboard-first web planner with conflict detection.',
        skillsUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Accessibility'],
        architectureSteps: [
          { id: 'ms1', title: 'Model weekly slot conflicts cleanly in TypeScript', done: true },
          { id: 'ms2', title: 'Implement keyboard-navigable grid & filter bar', done: false },
          { id: 'ms3', title: 'Write case study README explaining UX trade-offs', done: false },
        ],
        githubReadmeDraft: '# Campus Timetable Planner\nA keyboard-first schedule organizer built with React & TypeScript.',
        openSourceSuggestion: 'Contribute accessibility fixes to Radix UI or React Aria docs.',
        status: 'Building',
      },
    ],
    opportunities: UNIFIED_OPPORTUNITIES.map((o) =>
      o.id === 'opp-adobe-ux' || o.id === 'opp-sih-junior'
        ? { ...o, saved: true, applicationStatus: 'Preparing' }
        : o
    ),
    identity: {
      headline: 'B.Tech CS Sophomore · Design Engineer building accessible React interfaces',
      bioSummary:
        'Second-year engineering student bridging visual product craft with TypeScript and accessible frontend architecture.',
      portfolioTagline: 'Interfaces that feel calm, fast, and effortless to use.',
      resumeBullets: [
        {
          context: 'Campus Timetable Planner',
          bullet:
            'Engineered a conflict-detecting weekly planner in React & TypeScript with full keyboard navigation and WCAG AA contrast.',
        },
      ],
      readinessNotes: ['Include live deployed URLs alongside GitHub repos before sending internship applications.'],
    },
    weeklyPlan: [
      {
        id: 'mw1',
        dayWindow: 'Mon–Wed',
        module: 'Build',
        task: 'Complete keyboard navigation for Campus Timetable grid',
        duration: '4 hrs',
        completed: false,
      },
      {
        id: 'mw2',
        dayWindow: 'Thu–Fri',
        module: 'Identity',
        task: 'Optimize resume bullets for Linearity Studio Summer Intern',
        duration: '2 hrs',
        completed: false,
      },
    ],
    agentMessages: [
      {
        id: 'm-msg-1',
        role: 'assistant',
        content:
          'Hi Meera. With the Linearity Studio Summer Intern deadline on Jan 19, finishing keyboard navigation on your Campus Timetable Planner is your #1 priority—it gives you concrete accessibility proof most 2nd-year applicants lack.',
        suggestedNextAction: {
          label: 'Review Internship Match',
          targetTab: 'applications',
        },
        timestamp: 'Today · 09:15',
      },
    ],
  },

  rohan: {
    profile: {
      id: 'rohan',
      name: 'Rohan Kulkarni',
      avatarUrl: '/src/assets/images/avatar_student_rohan_1796289874561.jpg',
      stage: 'college_final',
      stageLabel: 'Final Year CS (4th Year)',
      confusionStatement:
        'Placements and 6-month internship drives start soon. I need to turn scattered coursework into production-grade backend & AI proof and stay disciplined with applications.',
      interests: ['Distributed APIs', 'Applied LLM Pipelines', 'System Reliability'],
      strengths: ['Debugging depth', 'Node.js & SQL', 'Consistent execution'],
      constraints: '15 hrs/week alongside final-year project · Needs high-signal placement readiness',
      targetCareer: 'Backend & Applied AI Systems Engineer',
      recommendedStreamOrDegree: 'B.Tech CS Final Year · Systems + AI Engineering Track',
      alternativePaths: ['Platform / Cloud Engineer', 'Data Engineering'],
      weeklyHoursAvailable: 15,
    },
    careerMatches: [
      {
        title: 'Backend & Applied AI Systems Engineer',
        recommendedStream: 'Final Year Capstone + Production API Portfolio',
        whyItFits:
          'Aligns your Node.js/SQL debugging strengths with high-demand LLM orchestration and reliable backend engineering.',
        firstMilestone: 'Add rate-limiting, structured logging, and integration tests to your primary API project.',
        growthOutlook: 'Top conversion rate for 6-month internships turning into full-time offers.',
        keySkills: ['Node.js & Express', 'SQL Schema Design', 'Structured AI APIs', 'System Design Interviews'],
        alternativePath: 'Cloud & DevOps Infrastructure Engineer',
      },
    ],
    roadmap: [
      {
        id: 'r-p1',
        horizon: 'Weeks 1–4 · Placement Sprint',
        title: 'Production Proof & Interview Readiness',
        summary: 'Harden your flagship project, apply selectively, and run targeted system mock interviews.',
        milestones: [
          {
            id: 'rm1',
            title: 'Add error handling, retries, and clean README architecture diagram',
            category: 'Project',
            estimatedTime: '1 week',
            actionDetail: 'Document API endpoints, trade-offs, and latency benchmarks.',
            completed: true,
          },
          {
            id: 'rm2',
            title: 'Complete 3 Backend & API Design Mock Interviews',
            category: 'Identity',
            estimatedTime: '2 weeks',
            actionDetail: 'Practice explaining database indexing, caching, and failure modes clearly.',
            completed: false,
          },
          {
            id: 'rm3',
            title: 'Submit tailored application to Kestrel Cloud Systems',
            category: 'Opportunity',
            estimatedTime: '3 days',
            actionDetail: 'Attach benchmarked project notes and tailored resume.',
            completed: false,
          },
        ],
      },
    ],
    skills: [
      {
        id: 'sk-node',
        name: 'API Reliability & Error Architecture',
        category: 'Backend Systems',
        currentLevel: 'Project-Ready',
        targetLevel: 'Interview-Ready explanation of retries & idempotency',
        gapReason: 'Interviewers test how your API behaves when upstream AI or DB calls fail.',
        dailyPlanTask: 'Walk through 1 failure-mode scenario aloud in 3 minutes.',
        resourceTitle: 'Designing Data-Intensive Applications (Ch. 1 & 4 Notes)',
        resourceType: 'Documentation',
        practicePrompt:
          'Your Express endpoint calls an external AI model that occasionally times out after 8 seconds. How do you protect your server and give the user clear feedback?',
      },
    ],
    projects: [
      {
        id: 'proj-rohan-1',
        title: 'Rate-Limited Document QA & Citation API',
        difficulty: 'Capstone',
        problemStatement:
          'Teams need verifiable answers from technical docs with strict quota protection and structured JSON responses.',
        skillsUsed: ['Node.js', 'TypeScript', 'Gemini API', 'SQLite/Postgres'],
        architectureSteps: [
          { id: 'rs1', title: 'Implement structured schema validation on API responses', done: true },
          { id: 'rs2', title: 'Add per-route validation and graceful 429 retry guidance', done: true },
          { id: 'rs3', title: 'Benchmark p95 latency and document architecture in README', done: false },
        ],
        githubReadmeDraft: '# Document QA & Citation API\nResilient Node.js + TypeScript service with structured schema outputs.',
        openSourceSuggestion: 'Review Express middleware patterns in popular TypeScript starter kits.',
        status: 'Building',
      },
    ],
    opportunities: UNIFIED_OPPORTUNITIES.map((o) =>
      o.id === 'opp-backend-intern'
        ? { ...o, saved: true, applicationStatus: 'Interviewing' }
        : o
    ),
    identity: {
      headline: 'Final Year CS Student · Backend & Applied AI Systems (Node.js, TypeScript, SQL)',
      bioSummary:
        'Final-year Computer Science student focused on reliable APIs, structured AI workflows, and measurable system performance.',
      portfolioTagline: 'Reliable backend architecture for intelligent applications.',
      resumeBullets: [
        {
          context: 'Document QA & Citation API',
          bullet:
            'Built a TypeScript/Express API orchestrating structured Gemini responses with schema validation and explicit 429/500 failure recovery.',
        },
      ],
      readinessNotes: ['Prepare a 2-minute architecture walkthrough for your Kestrel Cloud Systems interview.'],
    },
    weeklyPlan: [
      {
        id: 'rw1',
        dayWindow: 'Mon–Tue',
        module: 'Identity',
        task: 'Run technical mock interview for Kestrel Cloud Systems',
        duration: '1.5 hrs',
        completed: false,
      },
      {
        id: 'rw2',
        dayWindow: 'Wed–Fri',
        module: 'Build',
        task: 'Document p95 latency & failure handling in Document QA README',
        duration: '3 hrs',
        completed: false,
      },
    ],
    agentMessages: [
      {
        id: 'r-msg-1',
        role: 'assistant',
        content:
          "Rohan, you're already in the Interviewing stage with Kestrel Cloud Systems. Let's focus this week on tightening your Document QA API README benchmarks and running a mock interview on API failure handling.",
        suggestedNextAction: {
          label: 'Launch Mock Interview',
          targetTab: 'identity',
        },
        timestamp: 'Today · 09:30',
      },
    ],
  },
};
