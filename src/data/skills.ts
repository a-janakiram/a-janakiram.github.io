export const skillGroups = [
  // `level` (0–100) is how much of the line fills on each Toolkit card. These are starting values: set them to your own.
  { name: 'Frontend', level: 90, summary: 'The parts people see and click.', technologies: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Figma'] },
  { name: 'Cloud & Backend', level: 80, summary: 'The services that store, process, and deliver data.', technologies: ['Node.js', 'Express.js', 'Strapi', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'EventBridge', 'CloudWatch'] },
  { name: 'Architecture', level: 75, summary: 'How the pieces are connected and deployed.', technologies: ['REST APIs', 'AWS CDK', 'CloudFormation'] },
  { name: 'Testing', level: 65, summary: 'Checking that things keep working as they change.', technologies: ['Jest'] },
  { name: 'Security', level: 60, summary: 'Sign-in and privacy consent.', technologies: ['Keycloak', 'Cookiebot'] },
  { name: 'Tools', level: 85, summary: 'Everyday collaboration, tracking, and analytics.', technologies: ['Git', 'GitLab', 'GitHub', 'GitHub Copilot', 'Agile/Scrum', 'Google Tag Manager', 'Google Analytics'] },
  { name: 'AI-assisted development', level: 85, summary: 'Building faster with AI pair programmers and prompt-driven tools.', technologies: ['Vibe coding', 'GitHub Copilot', 'Prompt-driven development'] },
  { name: 'Multilingual apps', level: 80, summary: 'Products that speak their users’ language, so one application can serve people across languages and regions.', technologies: ['Multilingual application development'] },
];

export const tickerTechnologies = [
  'Angular',
  'TypeScript',
  'Node.js',
  'AWS Lambda',
  'React',
  'DynamoDB',
  'REST APIs',
  'GitHub Copilot',
  'AI-assisted development',
];

export const principles = [
  { title: 'Plan for growth.', text: 'Build for the people who will use it next year, not only today.', icon: 'scale' },
  { title: 'Expect things to go wrong.', text: 'Decide in advance what happens when something fails, so people get a clear answer instead of a surprise.', icon: 'failure' },
  { title: 'Check, don’t guess.', text: 'Logs, metrics, and tests show what is really happening before anything gets changed.', icon: 'measure' },
  { title: 'Keep it simple for people.', text: 'However complicated the system underneath, using it should feel easy.', icon: 'simple' },
];
