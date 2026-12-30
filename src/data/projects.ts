import type { Project } from '../types/project';

/**
 * Centralized Project Database
 *
 * Content ported from the original Ayshan_portfolio (Laravel) project.
 * To add real screenshots later, set `coverImage` and fill `gallery`
 * (files go in /public/assets/images/projects/<slug>/).
 */
export const projects: readonly Project[] = [
  {
    id: 'project-01',
    slug: 'hhma-sri-lanka-website',
    coverMark: 'HHMA',
    title: 'HHMA Sri Lanka Website',
    category: 'Organization Website',
    projectType: 'Non-profit / Organization Website',
    status: 'Completed',
    shortDescription:
      'A completed responsive website project focused on clean layout, smooth user experience, and organized content sections.',
    tagline:
      'A clean, responsive organization website built with organized content sections, smooth navigation, and a modern user-friendly layout.',
    overview:
      'A completed responsive organization website built to present HHMA Sri Lanka with clear content structure, clean sections, and a smooth browsing experience across devices.',
    role: 'Designed and developed the website structure, frontend layout, and Laravel/Livewire implementation.',
    process:
      'Planned the content structure, built reusable sections, refined responsiveness, and polished the user experience for desktop and mobile visitors.',
    highlights: [
      'Responsive page layout',
      'Organized content sections',
      'Clean navigation flow',
      'Modern UI sections ready for future updates',
    ],
    features: [
      'Responsive page layout',
      'Clean section structure',
      'Smooth user experience',
      'Project/testimonial slider',
      'Modern UI styling',
      'Mobile-friendly design',
    ],
    tech: ['Laravel', 'Livewire', 'Tailwind CSS'],
    improvements: [
      'Add real project screenshots',
      'Add content management features',
      'Improve analytics and SEO tracking',
    ],
    sections: [
      {
        label: 'Project Overview',
        title: 'A clean organization website for HHMA Sri Lanka.',
        copy: 'This project focused on building a clean, responsive, and user-friendly website for HHMA Sri Lanka with organized content sections, smooth navigation, and a modern layout.',
      },
      {
        label: 'My Role',
        title: 'Frontend structure, Laravel setup, and responsive UI delivery.',
        copy: 'My role covered planning the website structure, building organized page sections, implementing the Laravel and Livewire foundation, and polishing the responsive interface for desktop and mobile visitors.',
      },
      {
        label: 'Development Process',
        title: 'Structured content first, then polished user experience.',
        copy: 'The development process started with arranging the main content areas, then building reusable sections, refining spacing, improving navigation flow, and testing responsiveness across common screen sizes.',
      },
      {
        label: 'Project Outcome',
        title: 'A completed website with a professional organization presence.',
        copy: 'The completed website gives HHMA Sri Lanka a clean digital presence with readable sections, modern styling, smooth browsing, and a layout ready for future content and screenshot updates.',
      },
    ],
    gallery: [],
    featured: true,
    order: 1,
  },
  {
    id: 'project-02',
    slug: 'jr-marketing-pos-system',
    coverMark: 'JR',
    title: 'JR Marketing POS System',
    category: 'Business System',
    projectType: 'Business Management / POS System',
    status: 'LIVE IN PRODUCTION',
    shortDescription:
      'A live, production-deployed business management and POS system actively used in daily retail and wholesale operations.',
    tagline:
      'A modern business management and POS solution built for handling products, inventory, sales, reporting, and daily operations.',
    overview:
      'JR Marketing POS System is a live, production-deployed business management and POS solution actively used in daily retail and wholesale operations — handling sales, products, inventory, customers, invoices, and operational reporting from one organized platform.',
    role: 'Building the full-stack Laravel and Livewire system, including database structure, business workflows, and dashboard interfaces.',
    process:
      'Started with core business requirements, planned database entities, built the main operation modules, and continue improving the POS workflow iteratively.',
    highlights: [
      'Product and stock management',
      'Sales and invoice handling',
      'Daily operation tracking',
      'Admin-focused business workflow',
    ],
    features: [
      'POS Billing',
      'Inventory Management',
      'Sales Tracking',
      'Stock Monitoring',
      'Reporting System',
      'Customer Management',
    ],
    tech: ['Laravel', 'Livewire', 'MySQL', 'Tailwind CSS'],
    improvements: [
      'Add advanced reporting',
      'Add role-based permissions',
      'Add printable invoices and analytics dashboard',
    ],
    sections: [
      {
        label: 'Project Overview',
        title: 'A practical system for daily business control.',
        copy: 'JR Marketing POS System is designed as a modern business management solution for handling sales, products, inventory, customers, invoices, and operational reporting from one organized platform.',
      },
      {
        label: 'Client Requirement',
        title: 'Clear workflows for products, billing, and stock.',
        copy: 'The business needed a simple, reliable system to manage products, track inventory changes, process POS billing, monitor stock levels, and keep daily sales information easy to review.',
      },
      {
        label: 'Development Challenges',
        title: 'Balancing speed, accuracy, and usability.',
        copy: 'The main challenge was planning a workflow that keeps billing fast while maintaining accurate inventory updates, clean database relationships, and a dashboard experience that is comfortable for repeated daily use.',
      },
      {
        label: 'Solutions Implemented',
        title: 'Structured modules with scalable Laravel logic.',
        copy: 'The system is planned around focused modules for products, stock, billing, customers, and reports, using Laravel and Livewire to keep the interface responsive while preserving clean backend structure.',
      },
      {
        label: 'Project Outcome',
        title: 'A strong foundation for a real business POS system.',
        copy: 'The project is in progress with a clear direction toward a complete business management tool that can support product operations, sales visibility, and improved day-to-day decision making.',
      },
    ],
    gallery: [],
    featured: true,
    order: 2,
  },
  {
    id: 'project-03',
    slug: 'food-delivery-platform',
    coverMark: 'FOOD',
    title: 'Food Delivery Platform',
    category: 'Web Application',
    projectType: 'Web Application',
    status: 'Concept',
    shortDescription:
      'A modern food delivery web application concept with user ordering flow, admin management, and responsive UI.',
    tagline:
      'A complete restaurant ordering and delivery platform designed to streamline customer orders, rider management, and business operations.',
    overview:
      'A modern food delivery web application concept focused on a clear customer ordering journey, responsive screens, and admin-side management.',
    role: 'Created the application concept, UI structure, and Laravel-ready flow for customers and administrators.',
    process:
      'Mapped the ordering journey, planned the admin workflow, designed responsive pages, and prepared the project for future feature expansion.',
    highlights: [
      'Customer ordering flow',
      'Responsive food listing pages',
      'Admin management concept',
      'Database-ready ordering structure',
    ],
    features: [
      'Online Food Ordering',
      'Dynamic Menu Management',
      'Shopping Cart',
      'Order Tracking',
      'Rider Assignment',
      'Admin Dashboard',
      'Delivery Management',
      'Customer Management',
      'Responsive Design',
      'Cash on Delivery Support',
    ],
    tech: ['Laravel', 'Tailwind CSS', 'JavaScript', 'MySQL'],
    improvements: [
      'Add payment integration',
      'Add restaurant dashboard',
      'Add order tracking and notifications',
    ],
    sections: [
      {
        label: 'Project Overview',
        title: 'A complete ordering concept for restaurants.',
        copy: 'A food ordering platform concept created to help restaurants manage menus, orders, deliveries, and customer interactions through a modern web experience.',
      },
      {
        label: 'Business Requirement',
        title: 'Restaurant-owned ordering instead of full third-party reliance.',
        copy: 'The goal was to provide restaurants with their own ordering platform instead of relying entirely on third-party delivery applications.',
      },
      {
        label: 'Project Outcome',
        title: 'A recruiter-friendly full-stack planning showcase.',
        copy: 'This project demonstrates planning, UI/UX thinking, system architecture design, and full-stack development skills for restaurant and delivery businesses.',
      },
    ],
    flows: [
      { role: 'Customer', steps: ['Browse Menu', 'Add to Cart', 'Checkout', 'Place Order'] },
      { role: 'Admin', steps: ['Manage Orders', 'Assign Riders', 'Monitor Deliveries'] },
      { role: 'Rider', steps: ['Accept Delivery', 'Update Status', 'Complete Delivery'] },
    ],
    plans: [
      {
        title: 'Delivery workflow management',
        copy: 'Planning how orders move from customer checkout to kitchen preparation, rider assignment, delivery tracking, and completion.',
      },
      {
        title: 'Rider assignment system',
        copy: 'Designing an admin-friendly process for assigning riders and keeping delivery status visible.',
      },
      {
        title: 'Real-time order updates',
        copy: 'Structuring the system so customers, admins, and riders can follow order progress clearly.',
      },
      {
        title: 'Mobile-first experience',
        copy: 'Prioritizing responsive screens for customers placing orders and riders managing deliveries on mobile devices.',
      },
    ],
    solutions: [
      {
        title: 'Simple user ordering flow',
        copy: 'A clear customer journey from menu browsing to cart, checkout, and order confirmation.',
      },
      {
        title: 'Dedicated admin management',
        copy: 'Admin-side screens for managing menus, orders, customers, riders, and delivery operations.',
      },
      {
        title: 'Rider delivery tracking workflow',
        copy: 'A planned rider flow for accepting deliveries, updating status, and completing orders.',
      },
      {
        title: 'Clean responsive UI',
        copy: 'Tailwind CSS layouts designed for fast scanning, smooth interaction, and mobile-friendly use.',
      },
    ],
    gallery: [],
    featured: true,
    order: 3,
  },
  {
    id: 'project-04',
    slug: 'velvet-vogue-e-commerce',
    coverMark: 'VV',
    title: 'Velvet Vogue E-Commerce',
    category: 'E-Commerce Website',
    projectType: 'E-Commerce Website',
    status: 'Academic Project',
    shortDescription:
      'A clothing store e-commerce website with product listing, cart flow, and user-friendly layout.',
    tagline:
      'An academic e-commerce website for a clothing store, focused on product browsing, cart flow, and a user-friendly shopping layout.',
    overview:
      'An academic e-commerce website for a clothing store, focused on product browsing, cart flow, and a user-friendly shopping layout.',
    role: 'Built the frontend structure, user interface, and JavaScript interactions for the academic project.',
    process:
      'Created the page structure, styled the shopping interface, added JavaScript interactions, and refined the layout for usability.',
    highlights: [
      'Product listing layout',
      'Cart flow concept',
      'Responsive frontend pages',
      'Clean shopping interface',
    ],
    features: [
      'Product listing layout',
      'Cart flow concept',
      'Responsive frontend pages',
      'Clean shopping interface',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    improvements: [
      'Connect to backend checkout',
      'Add product filters',
      'Add authentication and order history',
    ],
    gallery: [],
    featured: false,
    order: 4,
  },
  {
    id: 'project-05',
    slug: 'payflow-hr',
    coverMark: 'PF',
    title: 'PayFlow HR',
    category: 'Business System',
    projectType: 'HR & Payroll System',
    status: 'In Progress',
    shortDescription:
      'An enterprise-ready HR, attendance, and payroll management platform built with Next.js, TypeScript, and Prisma.',
    tagline:
      'An enterprise-ready HR, attendance, and payroll management platform built with Next.js, TypeScript, and Prisma.',
    overview:
      'PayFlow HR is a structured human resources and payroll platform designed for managing organization hierarchies, employee lifecycles, authentication, role-based access control, attendance configuration, and security audit trails.',
    role: 'Full-Stack Developer & System Architect — designed the database schema, documentation (architecture, business rules, attendance planning, payroll workflow), server-side services, authorization policies, and unit/integration tests.',
    process:
      'Started with requirements and domain modeling, built Prisma migrations for org/employee foundations, authentication, and attendance configuration, then implemented repository/service layers, admin user management, and automated tests.',
    highlights: [
      'Modular layered architecture (repositories, services, policies)',
      'Role-based access control & credential handoff',
      'Security audit logging',
      'Comprehensive unit & integration test suites',
    ],
    features: [
      'Organization & employee master directories',
      'Employee lifecycle controls & profile views',
      'User management & account setup flow',
      'Attendance configuration foundation',
      'Global search, notifications & dashboard shell',
    ],
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS', 'PostgreSQL'],
    improvements: [
      'Complete the payroll engine calculation module',
      'Add real-time attendance device sync',
      'Add downloadable payslip PDF generation',
    ],
    gallery: [],
    featured: true,
    order: 5,
  },
  {
    id: 'project-06',
    slug: 'mtarget-pos-system',
    coverMark: 'MT',
    title: 'MTarget POS System',
    category: 'Business System',
    projectType: 'Mobile Shop POS',
    status: 'Completed',
    shortDescription:
      'A comprehensive POS, repair tracking, and financial management system tailored for mobile retail shops.',
    tagline:
      'A comprehensive POS, repair tracking, and financial management system tailored for mobile retail shops.',
    overview:
      'MTarget POS System is a full-featured Laravel business system built for mobile shops to handle fast point-of-sale billing, draft bills, inventory, supplier purchases, customer dues, mobile repair jobs, expenses, salaries, and profit allocations.',
    role: 'Full-Stack Developer — built the complete Laravel backend, Eloquent models, RBAC middleware, Blade POS UI, reporting services, and feature test suite.',
    process:
      'Mapped out real mobile shop workflows including sales, repairs, and credit dues, designed relational migrations and seeders, built modular controllers and support services (FinanceSummary, TargetTrackerService, SettingsDataCenter), and verified flows with PHPUnit feature tests.',
    highlights: [
      'Fast POS billing with saved bill drafts',
      'Dedicated mobile repair module with printable job sheets',
      'Customer & supplier due management',
      'Profit allocation & monthly target tracking',
      'Role-based access control & audit logs',
    ],
    features: [
      'Sales invoicing & autocomplete product search',
      'Repair intake, status tracking & balance collection',
      'Brands, categories, products & purchase tracking',
      'Expense reports, salary records & day reports',
      'System notifications & settings data center',
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    improvements: [
      'Add barcode scanner integration for faster checkout',
      'Add SMS/WhatsApp repair status alerts',
      'Add multi-branch stock transfer support',
    ],
    gallery: [],
    featured: true,
    order: 6,
  },
  {
    id: 'project-07',
    slug: 'madrasha-system',
    coverMark: 'MS',
    title: 'Madrasha Management System',
    category: 'Business System',
    projectType: 'Institutional System',
    status: 'Completed',
    shortDescription:
      'A dedicated college administration and accounting platform for managing donations, expenses, students, and kitchen stock.',
    tagline:
      'A dedicated college administration and accounting platform for managing donations, expenses, students, and kitchen stock.',
    overview:
      'Madrasha Management System is a Laravel web application built to streamline institutional operations including donor & student tracking, income receipts, expense logs, bank account balances, meal sponsorships, and kitchen inventory management.',
    role: 'Full-Stack Developer — architected the database schema, income/expense/stock controllers, Blade views, PDF report generation, and feature tests.',
    process:
      'Gathered institutional accounting and kitchen tracking needs, modeled donors, students, bank accounts, meal sponsorships, and stock logs, implemented controllers and PDF reporting, and validated core workflows with automated feature tests.',
    highlights: [
      'Income & expense ledger with bank account tracking',
      'Printable donor receipts & PDF financial reports',
      'Kitchen stock inventory & consumption logs',
      'Meal sponsorship tracking',
    ],
    features: [
      'Financial overview dashboard',
      'Donor & student management',
      'Categorized income and expense records',
      'Stock-in/stock-out audit logs linked to expenses',
      'Printable receipts and downloadable PDF reports',
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    improvements: [
      'Add student attendance and academic records module',
      'Add automated monthly donor summary emails',
      'Add role-based multi-user access levels',
    ],
    gallery: [],
    featured: true,
    order: 7,
  },
  {
    id: 'project-08',
    slug: 'kantale-diaries',
    coverMark: 'KD',
    title: 'Kantale Diaries',
    category: 'Web Application',
    projectType: 'Tourism & CMS Platform',
    status: 'In Progress',
    shortDescription:
      "A visual tourism and local discovery platform showcasing Kantale's destinations, culture, hotels, and restaurants.",
    tagline:
      "A visual tourism and local discovery platform showcasing Kantale's destinations, culture, hotels, and restaurants.",
    overview:
      "Kantale Diaries is a React and Supabase-powered editorial tourism website with a full built-in admin CMS, designed to highlight Kantale's travel destinations, heritage stories, dining spots, and stays.",
    role: 'Full-Stack Developer — built the responsive public editorial UI, interactive galleries, video hero, Supabase integration, and protected admin CMS dashboard.',
    process:
      'Planned the visual storytelling experience, built reusable React sections (video background, coverflow carousel, culture story gallery, travel magazine spread), and implemented a protected admin panel to manage all content dynamically.',
    highlights: [
      'Cinematic video hero & coverflow carousel',
      'Editorial travel magazine spread & culture gallery',
      'Protected full-stack Admin CMS via Supabase',
    ],
    features: [
      'Destinations, hotels & restaurants directories',
      'Interactive photo galleries & travel blog',
      'Dedicated managers for blog, culture, destinations, hotels, restaurants & media',
      'Authentication & protected admin routes',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Supabase', 'CSS'],
    improvements: [
      'Replace temporary placeholder media with original photography',
      'Add interactive map pins for destinations and restaurants',
      'Optimize image lazy-loading for mobile',
    ],
    gallery: [],
    featured: true,
    order: 8,
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getFeaturedProjects = (): readonly Project[] =>
  projects.filter((p) => p.featured);
