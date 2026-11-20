export type Project = {
  id: string;
  title: string;
  company: string;
  category: string;
  description: string;
  problem: string;
  approach: string;
  impact: string;
  tech: string[];
  highlights: string[];
  flow?: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'async-pdf',
    title: 'Resumable PDF Exports',
    company: 'EBM-Papst',
    category: 'Cloud · Background jobs',
    description: 'Big product catalogues now turn into PDFs without timing out, and keep going even if the page is reloaded.',
    problem: 'Long PDF downloads kept running into time limits, and each export was capped at 100 product rows.',
    approach: 'I moved exporting out of a single web request and into background jobs that can pause, resume, and recover. A long export continues with the user’s fresh sign-in, which is never stored.',
    impact: 'Each export can now cover up to 300 product rows, up from 100, with at most 3 exports running at once to keep things steady.',
    tech: ['Angular', 'TypeScript', 'AWS Lambda', 'DynamoDB', 'S3', 'API Gateway', 'AWS CDK'],
    highlights: [
      'Every export has a clear status: queued, processing, waiting, completed, failed, or cancelled.',
      'Asking for the same export twice reuses the PDF that was already made.',
      'Sign-in tokens are never saved in the database or in file storage.',
      'Exports recover in the background after a page reload or a new session.',
      'Old records and files are cleaned up automatically (DynamoDB TTL and S3 lifecycle rules).',
    ],
    flow: ['Angular', 'API Gateway', 'DynamoDB', 'Lambda', 'S3', 'Download'],
    featured: true,
  },
  {
    id: 'calculation',
    title: 'Bulk Product Calculations',
    company: 'EBM-Papst',
    category: 'Cloud · High-volume workflows',
    description: 'Many product calculations at once, without overloading the system.',
    problem: 'Calculating one product per request created sudden bursts of traffic in a high-volume workflow.',
    approach: 'I redesigned the workflow to group the work in two levels, across the Angular app and AWS Lambda, so the number of simultaneous calls stays under control.',
    impact: 'If one calculation fails, the rest still complete. A full service outage (HTTP 503) is never shown as a misleading “no result”.',
    tech: ['Angular', 'TypeScript', 'AWS Lambda', 'REST APIs'],
    highlights: [
      'Product batches feed controlled Lambda batches.',
      'Results come back in the right order, even when calculations run side by side.',
      'A single failure is contained; a full outage is handled explicitly.',
    ],
    flow: ['Product batch', 'Lambda batches', 'Calculations', 'Ordered results'],
  },
  {
    id: 'replacement',
    title: 'Finding the Right Replacement Product',
    company: 'EBM-Papst',
    category: 'Enterprise application',
    description: 'Helps marketing teams around the world find a suitable replacement from existing product data.',
    problem: 'Global Marketing teams needed a dependable way to find suitable replacement products from existing product data.',
    approach: 'I built an enterprise application that connects an Angular front end with AWS services and REST APIs.',
    impact: 'An application used globally by Marketing to find suitable replacement products.',
    tech: ['Angular', 'TypeScript', 'AWS', 'REST APIs'],
    highlights: ['A user-facing application supported by cloud services.', 'Product discovery built on existing product data.'],
  },
  {
    id: 'assets',
    title: 'Company Asset Tracking',
    company: 'EBM-Papst',
    category: 'Operational efficiency',
    description: 'Moves employee asset tracking out of manual routines and into one online tool.',
    problem: 'Tracking employee assets depended on manual work.',
    approach: 'I moved employee asset tracking online using Angular, REST APIs, and AWS.',
    impact: 'Manual operational work dropped by about 80%.',
    tech: ['Angular', 'TypeScript', 'REST APIs', 'AWS'],
    highlights: ['Employee asset tracking, online.', 'About 80% less manual operational work.'],
  },
  {
    id: 'banking',
    title: 'Enterprise Banking Features',
    company: 'Intellect Design Arena',
    category: 'Banking',
    description: 'Steady, dependable improvements to a web banking application used by Emirates National Bank.',
    problem: 'An enterprise web banking application needed ongoing Angular feature development and enhancements.',
    approach: 'I owned each Change Request from start to finish: understanding the requirement, building, testing, getting approval, and integrating it.',
    impact: 'Delivered Angular features while working with teams across the project and helping troubleshoot technical issues.',
    tech: ['Angular', 'TypeScript'],
    highlights: ['End-to-end ownership of Change Requests.', 'Close collaboration with stakeholders in other teams.', 'Hands-on help with technical troubleshooting.'],
  },
  {
    id: 'payments',
    title: 'Payment Operations Dashboard',
    company: 'Surfboard Payments',
    category: 'Payments · API performance',
    description: 'An internal dashboard that cut manual work in payment handling and KYC checks.',
    problem: 'Internal payment operations relied on manual processing and inefficient data exchange.',
    approach: 'I built and maintained an internal dashboard supporting payment workflows and KYC automation, and made the data exchange behind it leaner.',
    impact: '45% less manual processing time, 30% better data accuracy, 50% smaller API payloads, and 20% better API performance.',
    tech: ['Angular', 'TypeScript', 'REST APIs'],
    highlights: ['Support for payment workflows and KYC automation.', 'Less manual processing and leaner API data exchange.'],
  },
  {
    id: 'plotza',
    title: 'Plotza: Plot Listings Platform',
    company: 'Client project',
    category: 'Full-stack · End to end',
    description: 'A plot listing platform in the spirit of 99acres, built for a client: visitors browse plots and get contact details, and admins manage everything.',
    problem: 'The client needed a dependable place to list plots, where people could find a plot and reach the right person, and where the team could manage plots and users on its own.',
    approach: 'I built it full stack with React and Express.js: a listing experience for visitors, and an admin side to manage plots and users. I also handled deployment, hosting, and the database, and I keep the application running.',
    impact: 'A working platform where admins manage plots and users, and visitors can open a plot and get the contact details to follow up.',
    tech: ['React', 'Express.js', 'Database', 'Deployment', 'Hosting'],
    highlights: [
      'Plot listings that visitors can browse and open.',
      'Visitors can view a plot and get its contact details.',
      'An admin side to manage plots and users.',
      'Deployment, hosting, and the database handled and maintained end to end.',
    ],
    flow: ['Visitor', 'React app', 'Express API', 'Database', 'Contact details'],
  },
];

export const exportLimits = { originalRows: 100, capacityRows: 300, maxConcurrentJobs: 3, persistAuthTokens: false };

export const impactMetrics = [
  { value: 80, suffix: '%', label: 'Less manual work', source: 'Company asset tracking' },
  { value: 45, suffix: '%', label: 'Less manual processing', source: 'Payment operations dashboard' },
  { value: 30, suffix: '%', label: 'Better data accuracy', source: 'Payment operations dashboard' },
  { value: 50, suffix: '%', label: 'Smaller API payloads', source: 'Payment operations dashboard' },
  { value: 20, suffix: '%', label: 'Better API performance', source: 'Payment operations dashboard' },
  { value: 300, prefix: '100 → ', suffix: '', label: 'Product rows per PDF export', source: 'Resumable PDF exports' },
  { value: 3, suffix: '', label: 'Exports running at once, at most', source: 'A deliberate limit to keep things steady' },
];
