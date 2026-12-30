/**
 * profile.ts — Single Source of Truth for Personal & Professional Data
 *
 * All website components that display personal information consume this
 * file. To update personal details, edit ONLY this file.
 * Content is ported from the original Ayshan_portfolio (Laravel) project.
 */

// ─── Types ────────────────────────────────────────────────────────────────────
export interface SocialLink {
  readonly platform: string;
  readonly iconSlug: 'linkedin' | 'github' | 'whatsapp';
  readonly url: string;
  readonly handle?: string;
  readonly ariaLabel: string;
  /** Priority order: lower number = shown first */
  readonly priority: number;
}

export interface AvailabilityStatus {
  readonly status: 'available' | 'busy' | 'unavailable';
  readonly message: string;
}

export interface TimelineItem {
  readonly id: string;
  readonly year: string;
  readonly title: string;
  readonly description: string;
}

export interface AchievementItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface StatItem {
  readonly value: string;
  readonly label: string;
}

export interface TechSkill {
  readonly name: string;
  /** Devicon CDN icon (optional — text chip is shown when it fails to load) */
  readonly icon: string;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly TechSkill[];
}

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly copy: string;
}

export interface ProfileData {
  readonly fullName: string;
  readonly wordmark: string;
  readonly company: string;
  readonly roleTitle: string;
  readonly specialization: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string;
  readonly availability: AvailabilityStatus;
  readonly availableFor: readonly string[];
  readonly bioSummary: string;
  readonly bioHeadline: string;
  readonly bioIntro: string;
  readonly profilePhotoPath: string;
  readonly contactPhotoPath: string;
  readonly companyLogoPath: string;
  readonly socialLinks: readonly SocialLink[];
  readonly stats: readonly StatItem[];
  readonly timeline: readonly TimelineItem[];
  readonly achievements: readonly AchievementItem[];
  readonly skillCategories: readonly SkillCategory[];
  readonly services: readonly ServiceItem[];
  readonly cvFilePath: string;
  readonly cvDownloadName: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const devicon = (path: string): string =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

// ─── Data Export ──────────────────────────────────────────────────────────────
export const profileData: ProfileData = {
  fullName: 'Ayshan Musfik',
  wordmark: 'AYSHAN.',
  company: '',
  roleTitle: 'ERP Administrator & Full-Stack Developer',
  specialization: 'ERP Administration, POS Systems, Laravel, Livewire, Next.js & SQL',
  location: 'Sri Lanka',
  email: 'ayshanmusfik@gmail.com',
  phone: '+94 75 999 2494',

  availability: {
    status: 'available',
    message: 'Available for Work',
  },

  availableFor: [
    'Freelance Projects',
    'Internship Opportunities',
    'Junior Developer Roles',
    'Startup Collaborations',
  ],

  bioSummary:
    'ERP Administrator & Full-Stack Developer building reliable POS systems, ERP workflows, and production web applications with Laravel, Livewire, Next.js, and SQL.',

  bioHeadline: 'SYSTEMS THINKING WITH FULL-STACK OWNERSHIP.',

  bioIntro:
    'I am Ayshan Musfik, an ERP Administrator and Full-Stack Developer focused on building reliable POS systems, ERP workflows, and production web applications. My work combines clean architecture with dependable backend engineering using Laravel, Livewire, Next.js, and SQL.',

  profilePhotoPath: '/assets/images/profile/portrait.jpeg',
  contactPhotoPath: '/assets/images/profile/me3.jpeg',
  companyLogoPath: '',

  socialLinks: [
    {
      platform: 'LinkedIn',
      iconSlug: 'linkedin',
      url: 'https://linkedin.com/in/ayshan-musfik-876b78296',
      handle: 'Ayshan Musfik',
      ariaLabel: 'Connect with Ayshan Musfik on LinkedIn',
      priority: 1,
    },
    {
      platform: 'GitHub',
      iconSlug: 'github',
      url: 'https://github.com/AyshanMusfik',
      handle: 'AyshanMusfik',
      ariaLabel: 'View Ayshan Musfik on GitHub',
      priority: 2,
    },
    {
      platform: 'WhatsApp',
      iconSlug: 'whatsapp',
      url: 'https://wa.me/94759992494',
      handle: '+94 75 999 2494',
      ariaLabel: 'Message Ayshan Musfik on WhatsApp',
      priority: 3,
    },
  ],

  stats: [
    { value: '10+', label: 'Projects Completed' },
    { value: '3+', label: 'Business Systems' },
    { value: 'ERP', label: '& POS Systems' },
    { value: '2026', label: 'Active Developer' },
  ],

  // ─── Experience timeline ───────────────────────────────────────────────────
  timeline: [
    {
      id: 'tl-01',
      year: '2024',
      title: 'Started HND in Software Engineering',
      description:
        'Built strong foundations in programming, databases, and modern web technologies.',
    },
    {
      id: 'tl-02',
      year: '2025',
      title: 'Independent Software & Systems Delivery',
      description:
        'Started delivering custom web applications, UI/UX experiences, and business systems.',
    },
    {
      id: 'tl-03',
      year: '2025',
      title: 'Started Real-World Client Projects',
      description:
        'Worked on practical software projects focused on solving business challenges.',
    },
    {
      id: 'tl-04',
      year: '2026',
      title: 'ERP Administration & Full-Stack Focus',
      description:
        'Building and maintaining POS systems, ERP workflows, and production web applications with Laravel, Livewire, Next.js, and SQL.',
    },
  ],

  // ─── Achievements ──────────────────────────────────────────────────────────
  achievements: [
    {
      id: 'ach-01',
      title: 'ERP & POS Systems Administration',
      description:
        'Administering and building reliable ERP workflows, POS systems, and business-critical web applications.',
    },
    {
      id: 'ach-02',
      title: '10+ Projects Built',
      description:
        'Worked on academic, personal, and real-world software projects using modern technologies.',
    },
    {
      id: 'ach-03',
      title: 'HND in Software Engineering',
      description:
        'Completed coursework and practical projects focused on software engineering and full-stack development.',
    },
    {
      id: 'ach-04',
      title: 'Full-Stack Production Engineering',
      description:
        'Specializing in Laravel, Livewire, Next.js, SQL, and scalable business applications.',
    },
  ],

  // ─── Tech stack ────────────────────────────────────────────────────────────
  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend',
      description: 'Interface technologies for clean, responsive user experiences.',
      skills: [
        { name: 'HTML', icon: devicon('html5/html5-original.svg') },
        { name: 'CSS', icon: devicon('css3/css3-original.svg') },
        { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg') },
        { name: 'Tailwind CSS', icon: devicon('tailwindcss/tailwindcss-original.svg') },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      description: 'Server-side tools for scalable web applications and business systems.',
      skills: [
        { name: 'PHP', icon: devicon('php/php-original.svg') },
        { name: 'Laravel', icon: devicon('laravel/laravel-original.svg') },
        { name: 'Livewire', icon: devicon('livewire/livewire-original.svg') },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      description: 'Data tools for storing, querying, and managing application records.',
      skills: [
        { name: 'MySQL', icon: devicon('mysql/mysql-original.svg') },
        { name: 'SQL', icon: devicon('azuresqldatabase/azuresqldatabase-original.svg') },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Design',
      description: 'Workflow and design tools used to plan, build, and ship projects.',
      skills: [
        { name: 'GitHub', icon: devicon('github/github-original.svg') },
        { name: 'VS Code', icon: devicon('vscode/vscode-original.svg') },
        { name: 'Figma', icon: devicon('figma/figma-original.svg') },
      ],
    },
    {
      id: 'learning',
      title: 'Currently Learning',
      description: 'New technologies I am actively improving for future development work.',
      skills: [
        { name: 'React', icon: devicon('react/react-original.svg') },
        { name: 'TypeScript', icon: devicon('typescript/typescript-original.svg') },
        { name: 'APIs', icon: devicon('fastapi/fastapi-original.svg') },
      ],
    },
  ],

  // ─── Services ──────────────────────────────────────────────────────────────
  services: [
    {
      id: 'svc-web',
      title: 'Web Development',
      copy: 'Modern, fast, responsive websites and full-stack Laravel applications.',
    },
    {
      id: 'svc-ux',
      title: 'UI/UX Design',
      copy: 'Clean, premium interfaces designed for clarity, trust, and conversion.',
    },
    {
      id: 'svc-systems',
      title: 'Business Systems',
      copy: 'Custom dashboards, portals, automations, and workflow tools.',
    },
    {
      id: 'svc-digital',
      title: 'Digital Solutions',
      copy: 'End-to-end digital products and production systems for teams and growing businesses.',
    },
  ],

  cvFilePath: '/assets/documents/Ayshan_CV.pdf',
  cvDownloadName: 'Ayshan_Musfik_CV.pdf',
};
