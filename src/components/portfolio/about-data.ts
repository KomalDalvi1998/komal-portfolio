import { projects } from './projects';

// Links are limited to evidence in the existing case-study contributions.
export const aboutSkills = [
  { name: 'Figma', summary: 'UI design, prototyping and design systems.', evidence: 'Figma', projectIds: ['learnly', 'ira', 'aurea', 'nira'] },
  { name: 'UI/UX Design', summary: 'User research, flows and interfaces.', evidence: 'UI/UX', projectIds: ['learnly', 'ira', 'aurea', 'nira'] },
  { name: 'Product Design', summary: 'Product thinking and feature planning.', evidence: 'Product Design', projectIds: ['learnly', 'ira'] },
  { name: 'AI Workflows', summary: 'AI-assisted research, ideation and building.', evidence: 'AI', projectIds: ['learnly', 'ira', 'aurea', 'nira'] },
  { name: 'HTML/CSS', summary: 'Responsive frontend implementation.', evidence: 'HTML', projectIds: ['learnly', 'ira', 'aurea', 'nira'] },
  { name: 'JavaScript', summary: 'Basic interactions and frontend logic.', evidence: 'JavaScript', projectIds: ['learnly', 'ira', 'aurea', 'nira'] },
  { name: 'React', summary: 'Fundamentals and component-based development.', evidence: 'Owner-confirmed Learnly use', projectIds: ['learnly'] },
  { name: 'Automation Testing', summary: 'Selenium, Java and TestNG.', evidence: '', projectIds: [] },
];
export function projectsForSkill(name: string) {
  const skill = aboutSkills.find(item => item.name === name);
  return projects.filter(project => skill?.projectIds.includes(project.id));
}
export const aboutAiTools = [
  { name: 'ChatGPT', icon: 'openai', description: 'Brainstorming, research, feature planning, content and debugging support.' },
  { name: 'Lovable', icon: 'lovable', description: 'Rapid UI prototyping, page structure and early product exploration.' },
  { name: 'Cursor', icon: 'cursor', description: 'Code assistance, implementation support and troubleshooting.' },
  { name: 'Google Gemini', icon: 'googlegemini', description: "Explored for Ira's AI assistant. Gemini integration is currently in progress." },
];
export const aboutWorkflow = [
  ['Discover & Define', 'Clarify the problem, goals and user needs.'],
  ['Explore with AI', 'Research options, generate ideas and validate directions.'],
  ['Design & Plan', 'Create user flows, wireframes and UI in Figma.'],
  ['Build Faster', 'Use implementation tools and AI assistance to build and refine.'],
  ['Test & Improve', 'Test features, fix issues and improve the experience.'],
];
