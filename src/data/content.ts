import {
  MessagesSquare,
  SlidersHorizontal,
  ListChecks,
  Award,
  Clock,
  CalendarDays,
  FileText,
  Repeat,
  Globe,
  Smartphone,
  Gauge,
  AppWindow,
  Megaphone,
  Cpu,
  Cloud,
  Package,
  Users,
  GraduationCap,
  Boxes,
  Contact,
  Truck,
  type LucideIcon,
} from 'lucide-react';

export interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const pillars: Pillar[] = [
  {
    icon: MessagesSquare,
    title: 'Consultative Approach',
    description:
      'We bring in all our experience to work closely with you, ensuring a world-class solution. We guide you on best practices for long-term benefit.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Flexibility',
    description:
      'Extensive experience in multiple domains and in-depth tech knowledge helps us deliver value beyond contractual commitments. We are highly flexible in our approach.',
  },
  {
    icon: ListChecks,
    title: 'Process',
    description:
      'Our team strictly follows the SDLC process, coding best practices, and rigorous QA before User Acceptance Testing.',
  },
  {
    icon: Award,
    title: 'Experience',
    description:
      'Our management team comprises industry veterans with over 2 decades in the IT industry, ready to tackle any challenging project.',
  },
];

export interface PricingModel {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const pricingModels: PricingModel[] = [
  {
    icon: Clock,
    title: 'Time & Material',
    description:
      'Dedicated resources billed based on hours/days spent at an agreed hourly/daily price.',
  },
  {
    icon: CalendarDays,
    title: 'Monthly Quote',
    description: 'Resources assigned on monthly contracts and charged on a monthly basis.',
  },
  {
    icon: FileText,
    title: 'Fixed Price Quote',
    description:
      'Fixed quote and timelines provided based on project scope, covering all SDLC phases.',
  },
  {
    icon: Repeat,
    title: 'Subscription Based',
    description:
      'Available for our Solutions like Learning Management System and Inventory Management System on a per-user subscription.',
  },
];

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Ideation',
    description: 'Discuss scope and finalize the requirement document.',
  },
  {
    step: 2,
    title: 'UI/UX Design',
    description: 'Create world-class, catchy designs that grab attention.',
  },
  {
    step: 3,
    title: 'Development',
    description: 'Develop and test software as per the agreed scope.',
  },
  {
    step: 4,
    title: 'Go Live',
    description: 'Deploy to production environment or Cloud to make it live.',
  },
  {
    step: 5,
    title: 'Maintenance',
    description: 'Regular support and maintenance to ensure zero issues.',
  },
];

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  { icon: Globe, title: 'Website Development', description: 'Modern, responsive websites built with the latest technologies for performance and SEO.' },
  { icon: Smartphone, title: 'Mobile App Development', description: 'Native and cross-platform mobile apps for iOS and Android with seamless UX.' },
  { icon: Gauge, title: 'Mobile App Optimization', description: 'Performance tuning, battery optimization, and crash reduction for existing mobile apps.' },
  { icon: AppWindow, title: 'Web App Development', description: 'Scalable web applications with rich interfaces and robust backend architecture.' },
  { icon: Megaphone, title: 'Digital Marketing Services', description: 'SEO, SMM, and PPC campaigns to boost your online presence and drive conversions.' },
  { icon: Cpu, title: 'IoT Solutions', description: 'End-to-end IoT integration connecting devices, sensors, and cloud analytics platforms.' },
  { icon: Cloud, title: 'Cloud Services', description: 'Cloud migration, architecture, and management on AWS, Azure, and Google Cloud.' },
  { icon: Package, title: 'Product Engineering Services', description: 'Development, Verification, Support & Sustenance for full product lifecycles.' },
  { icon: Users, title: 'Manpower Services', description: 'Hire Dedicated Developers, Offshore Development Centre, Freelance Web Development.' },
];

export interface Solution {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const solutions: Solution[] = [
  { icon: GraduationCap, title: 'Learning Management System', description: 'Comprehensive LMS for courses, assessments, certifications, and learner tracking.' },
  { icon: Boxes, title: 'Inventory Management System', description: 'Real-time inventory tracking, order management, and warehouse optimization.' },
  { icon: Contact, title: 'CRM System', description: 'Manage leads, customers, pipelines, and relationships in one unified platform.' },
  { icon: Truck, title: 'Fleet Management System', description: 'Track vehicles, routes, fuel, and maintenance schedules with live GPS insights.' },
];

export interface TechCategory {
  name: string;
  items: string[];
}

export const techCategories: TechCategory[] = [
  {
    name: 'Mobile',
    items: ['Android', 'iOS (Objective C)', 'iOS (Swift)', 'React Native', 'Ionic', 'Flutter'],
  },
  {
    name: 'Programming Languages',
    items: ['Node.js', 'Python', 'PHP (Laravel, CakePHP, CodeIgniter, Yii, Drupal, Zend, Magento)', 'Dot Net (MVC)', 'JavaSpring'],
  },
  {
    name: 'Cloud',
    items: ['AWS', 'Azure', 'Google Cloud'],
  },
  {
    name: 'Web',
    items: ['Javascript', 'JQuery', 'HTML5', 'CSS3', 'Bootstrap', 'Angular', 'React JS', 'Material Design'],
  },
  {
    name: 'Database',
    items: ['MongoDB', 'MySQL', 'Postgres', 'SQL Server', 'Oracle', 'Redis', 'Memcache', 'Cassandra'],
  },
];

export const mobileOptClients = [
  'LiquidPay', 'Singtel DASH', 'OKX', 'Crypto.com', 'DBS', 'DBS PayLah', 'StraitsX',
];

export const webDevClients = [
  'Ecopol', 'Thakral One', 'Smartlab', 'Carousell', 'Seeing is Believing', 'Proofperfect',
  'Lovelyloop', 'Wizlogix', 'Kctex', '3hours', 'Echleon', 'Minergyresources',
  'Vanda Analytics', 'AfPower', 'SIAS', 'Swiss Kubik', 'Strafor', 'Xibo', 'Sri Sivan Temple',
];

// Deterministic gradient color pairs for client logo placeholders
export const clientGradients = [
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-red-500',
  'from-purple-500 to-pink-600',
  'from-cyan-500 to-blue-600',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',
  'from-violet-500 to-purple-600',
  'from-green-500 to-emerald-600',
  'from-sky-500 to-cyan-600',
  'from-fuchsia-500 to-purple-600',
  'from-red-500 to-rose-600',
  'from-teal-500 to-green-600',
  'from-indigo-500 to-blue-600',
  'from-yellow-500 to-amber-600',
  'from-pink-500 to-rose-600',
  'from-cyan-500 to-teal-600',
  'from-blue-500 to-violet-600',
  'from-emerald-500 to-green-600',
  'from-orange-500 to-amber-600',
];
