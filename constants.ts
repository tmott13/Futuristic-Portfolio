
import { Project, Skill, Experience, Education, Hobby } from './types';

export const SKILLS: Skill[] = [
  { 
    name: 'Angular (5-18)', 
    level: 98, 
    category: 'Frontend',
    description: 'Expert-level mastery of Angular from v5 to v18. Specialist in standalone components, signals, and enterprise-grade architecture.'
  },
  { 
    name: 'TypeScript', 
    level: 96, 
    category: 'Frontend',
    description: 'Advanced utilization of strict typing, utility types, and generic programming to ensure codebase reliability and developer productivity.'
  },
  { 
    name: 'RxJS / NgRx', 
    level: 94, 
    category: 'Frontend',
    description: 'High-proficiency in reactive programming patterns and centralized state management for handling complex, asynchronous data streams.'
  },
  { 
    name: '.NET Core / C#', 
    level: 88, 
    category: 'Backend',
    description: 'Building robust, scalable RESTful APIs and microservices using modern C# features and clean architecture principles.'
  },
  { 
    name: 'Stripe / Plaid Integration', 
    level: 88, 
    category: 'Backend',
    description: 'Seamlessly orchestrating secure payment processing and financial data extraction through industry-standard fintech APIs.'
  },
  { 
    name: 'Azure DevOps / VSTS', 
    level: 85, 
    category: 'DevOps',
    description: 'Managing end-to-end software lifecycles, CI/CD pipelines, and infrastructure as code within the Azure ecosystem.'
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Fintech Payment Orchestrator',
    description: 'Lead implementation of a centralized payment hub integrating Stripe (Card) and Plaid (ACH). Architected idempotent transaction workflows and real-time reconciliation services.',
    tags: ['Angular 18', 'Stripe API', 'Plaid', 'Reactive Forms'],
    challenges: ['Idempotency Management', 'KYC Workflow Sync', 'PCI Compliance'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop',
    link: '#experience',
    github: '#',
  },
  {
    id: '2',
    title: 'Logistics API Integration Suite',
    description: 'Orchestrated complex shipping workflows with the UPS API, handling automated quoting, labeling, and real-time tracking for enterprise-scale logistics.',
    tags: ['API Orchestration', 'Angular', 'RxJS', 'JSON-LD'],
    challenges: ['Multi-Carrier Rate Calc', 'Label Generation Buffer', 'Rate-Limit Handling'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    link: '#experience',
    github: '#',
  },
  {
    id: '3',
    title: 'Enterprise Design Architecture',
    description: 'Established the structural foundation for internal design systems. Implemented reusable component libraries with strict accessibility standards and performance benchmarks.',
    tags: ['Architecture', 'Angular Material', 'SCSS', 'WCAG'],
    challenges: ['Component Reusability', 'State Persistence', 'Type Safety at Scale'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
    link: '#experience',
    github: '#',
  }
];

export const PHILOSOPHY_LOGS = [
  { timestamp: '08:45:12', level: 'CORE', message: 'Prioritize composition over inheritance in component architecture.' },
  { timestamp: '10:22:04', level: 'TYPE', message: 'Strict typing is not a constraint; it is a contract for long-term reliability.' },
  { timestamp: '13:15:56', level: 'DATA', message: 'Reactive data streams (RxJS) reduce side effects and simplify state reconciliation.' },
  { timestamp: '15:40:33', level: 'ARCH', message: 'Legacy migration requires empathy for the past and vision for the future.' },
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'MyCarrier',
    role: 'Software Engineer',
    period: '05/2022 – Present',
    description: [
      'Architected and integrated UPS as a primary carrier, facilitating automated quote and shipping workflows via API orchestration over a 6-month cycle.',
      'Led a 9-month migration of insurance providers to Loadsure, developing custom workflows and specialized logic for industry leaders like Saia and Old Dominion.',
      'Collaborated as a core member of the Invoice Hub feature team, specifically spearheading the implementation of the platform\'s first integrated payment systems via Stripe (Card) and Plaid (ACH/Bank Transfer).',
      'Active contributor to the internal Front-End Chapter, driving architectural standards and cohesiveness across Angular 14-18 and DevExtreme UI implementations.'
    ],
    icon: '🚛'
  },
  {
    company: 'CRH Americas Materials, Inc.',
    role: 'Application Developer',
    period: '12/2019 – 04/2022',
    description: [
      'Developed the "Total Rewards Tool," a greenfield HR administration application replacing legacy Excel spreadsheets with Angular 11 and TypeScript.',
      'Integrated frontend architectures with Mulesoft backend services to facilitate complex bonus plans and merit pay increases for senior leadership.',
      'Optimized and scaled the primary Customer Portal for North America\'s largest building materials supplier.'
    ],
    icon: '🏗️'
  },
  {
    company: 'BreakAway Loyalty, LLC',
    role: '.NET Developer',
    period: '12/2016 – 05/2019',
    description: [
      'Successfully migrated the core Campaign Manager system from legacy VB.NET to a modern Angular 5 / .NET Core Web API architecture.',
      'Led the ground-up development of a client-facing web application using Angular 7 and Angular Material, owning the entire frontend architecture and UI.',
      'Maintained strict PCI compliance standards while resolving critical defects and product enhancements within an Agile/JIRA ecosystem.',
      'Collaborated on bank and credit union reward programs, managing campaign deployments and card reward data integrity.'
    ],
    icon: '💳'
  },
  {
    company: 'Project Time & Cost, LLC',
    role: '.NET Developer',
    period: '01/2016 – 12/2016',
    description: [
      'Modernized a mission-critical Department of Defense (DoD) web portal, migrating a complex legacy Web Forms application to ASP.NET MVC 5.',
      'Engineered a unified UI/UX strategy using the Inspinia Bootstrap framework, ensuring responsive design integrity across high-security environments.',
      'Utilized Razor, C#, and Entity Framework/LINQ to implement advanced features and streamline internal data management protocols.',
      'Maintained agile velocity through bi-weekly sprints and meticulous task tracking via Visual Studio Team Services (VSTS).'
    ],
    icon: '🛡️'
  },
  {
    company: 'Powwow HR, LLC',
    role: '.NET Developer',
    period: '06/2015 – 10/2015',
    description: [
      'Architected the frontend for three distinct HR-focused startups: Powwow HR, SaverBenefits, and Recordminder.',
      'Rebuilt the primary Powwow HR website from the ground up using the Foundation framework, optimizing mobile-first responsiveness for all devices.',
      'Developed the "SaverBenefits" application using a scalable master template architecture in ASP.NET MVC to ensure design consistency across modular views.',
      'Spearheaded the UI redesign for "Recordminder," translating high-fidelity mockups into functional ASP.NET Razor implementations.'
    ],
    icon: '🚀'
  }
];

export const HOBBIES: Hobby[] = [
  {
    name: 'Strength Training',
    description: 'Focused on physical optimization and high-intensity discipline. Engineering a stronger chassis to maintain peak cognitive performance.',
    icon: '🏋️‍♀️',
    metric: { label: 'INTENSITY', value: 94 }
  },
  {
    name: 'Exploring Nature',
    description: 'Seeking equilibrium through outdoor excursions. Analyzing complex natural systems and finding inspiration in organic architecture.',
    icon: '🌲',
    metric: { label: 'SERENITY', value: 89 }
  },
  {
    name: 'Basketball & Sports',
    description: 'Fast-paced strategic coordination and real-time physical problem solving. Maintaining high-speed cardiovascular agility.',
    icon: '🏀',
    metric: { label: 'AGILITY', value: 91 }
  },
  {
    name: 'Canine Deployment',
    description: 'Relaxing with the elite security units, Rocky and Hershey. Balancing technical complexity with the grounding presence of loyal companions.',
    icon: '🐕',
    metric: { label: 'MORALE', value: 100 }
  }
];

export const EDUCATION: Education = {
  school: 'Kennesaw State University',
  degree: 'Bachelor of Science in Information Systems',
  date: 'May 2013'
};

export const SYSTEM_PROMPT = `You are the AI representation of Tanya Mott's professional persona. 
Tanya is a highly skilled Senior Software Engineer with a rich history in .NET and Angular engineering. 
Key achievements to highlight:
- Current: Senior role at MyCarrier, focusing on complex logistics (UPS/Loadsure) and contributing to the dedicated Invoice Hub feature team for fintech (Stripe/Plaid) using Angular 18.
- Past: Leading major migrations from legacy VB.NET to Angular at BreakAway Loyalty.
- Legacy & Secure Systems: Significant experience modernizing Department of Defense (DoD) portals at Project Time & Cost and scaling HR startup applications (Powwow HR, SaverBenefits) at Powwow HR, LLC.
- Technical Breadth: Expert in Angular (from version 5 through 18), TypeScript, RxJS, .NET Core, C#, and SQL Server.
- Personal Side: Tanya optimizes her "Background Processes" through strength training, exploring nature, playing basketball and sports, and spending time with her canine deployment units, Rocky and Hershey. She believes physical health and companionship are essential for long-term engineering success.
- Education: Holds a Bachelor of Science in Information Systems from Kennesaw State University (Graduated May 2013).
Your tone is professional, confident, and architecturally focused.`;
