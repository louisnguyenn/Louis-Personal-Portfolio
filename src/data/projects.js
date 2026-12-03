// Single source of truth for every project.
// `featured: true` projects appear on the home page; all projects appear on /projects.
export const projects = [
  {
    title: 'Sentinel',
    subtitle: 'Production-monitoring Platform',
    description:
      'PLC-style scan cycle, finite-state machine, safety interlocks, and Modbus TCP communication, paired with a Python vision module and live HMI.',
    technologies: [
      'C++',
      'Python',
      'CMake',
      'OpenCV',
      'Modbus TCP',
      'Tkinter',
      'Google Test',
    ],
    githubLink: 'https://github.com/louisnguyenn/sentinel',
    liveLink: '',
    image: '/images/projects/sentinel_hmi_panel.png',
    imageAlt: 'Sentinel live HMI dashboard',
    featured: true,
  },
  {
    title: 'CNC Virtual Simulator',
    subtitle: 'Real-time Machine Simulation',
    description:
      'Parses industry-standard G-code and simulates the coordinated motion of a three-axis CNC machine in real time.',
    technologies: [
      'C++',
      'Python',
      'CMake',
      'NumPy',
      'pandas',
      'Matplotlib',
      'Plotly',
      'Google Test',
    ],
    githubLink: 'https://github.com/louisnguyenn/cnc-virtual-sim',
    liveLink: '',
    image: '/images/projects/cnc_toolpath3d.png',
    imageAlt: 'CNC simulator toolpath visualization',
    featured: true,
  },
  {
    title: 'Cask',
    subtitle: 'C-Based Atomic Storage Kernel',
    description:
      'A minimal binary file-backed key-value store focused on memory safety, deterministic data layout, and toolchain-driven development.',
    technologies: ['C', 'CMake', 'CTest'],
    githubLink: 'https://github.com/louisnguyenn/cask',
    liveLink: '',
    image: '/images/projects/cask_output.png',
    imageAlt: 'Cask terminal output',
    featured: true,
  },
  {
    title: 'Prodlog',
    subtitle: 'Data Management System',
    description:
      'A console program that lets a factory manager keep track of products, machines, and daily output.',
    technologies: ['C++', 'CMake'],
    githubLink: 'https://github.com/louisnguyenn/prodlog',
    liveLink: '',
    image: '/images/projects/prodlog_output.png',
    imageAlt: 'Prodlog terminal output',
    featured: false,
  },
  {
    title: 'Bloom',
    subtitle: 'AI-Powered Crop Disease Detection',
    description:
      'AI-powered crop disease detection and monitoring platform for Canadian farmers.',
    technologies: ['TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Gemini API'],
    githubLink: 'https://github.com/louisnguyenn/bloom',
    liveLink: 'https://bloom-lac-pi.vercel.app/',
    image: '/images/projects/bloom_hero.png',
    imageAlt: 'Bloom hero page',
    featured: false,
  },
  {
    title: 'Traceback',
    subtitle: 'AI-Powered Project Onboarding for Developers',
    description:
      'AI-powered summaries and analytics to summarize Git commits, merges, and diffs for quick project onboarding.',
    technologies: ['TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Supabase', 'Gemini API'],
    githubLink: 'https://github.com/louisnguyenn/traceback',
    liveLink: 'https://traceback-steel.vercel.app/',
    image: '/images/projects/traceback_hero.png',
    imageAlt: 'Traceback hero page',
    featured: false,
  },
  {
    title: 'SmartCV',
    subtitle: 'AI-Powered Resume and Cover Letter Generation, and ATS Scanning',
    description:
      'AI-powered full-stack web application that helps users build, tailor, and create their resumes, cover letters, and ATS scan their resumes.',
    technologies: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Gemini API'],
    githubLink: 'https://github.com/louisnguyenn/smartcv',
    liveLink: 'https://smart-cv-khaki.vercel.app/',
    image: '/images/projects/smartcv_hero.png',
    imageAlt: 'SmartCV hero page',
    featured: false,
  },
  // Add more projects here. Leave out `featured` (or set it to false)
  // to show a project only on the /projects page.
];
