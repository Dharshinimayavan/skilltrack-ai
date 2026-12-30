import { BrainCircuit, Compass, SearchCheck, Route, Gauge, TrendingUp, Code2, ChartColumn, Cloud, PenTool } from 'lucide-react';
// [skill, current level, required level, weight]
export const demoCareers = [
  { title: 'Frontend', skills: [['HTML', 3, 3, 3], ['CSS', 2, 3, 3], ['JavaScript', 1, 3, 3], ['React', 0, 3, 3], ['Problem Solving', 2, 2, 1]] },
  { title: 'Python', skills: [['Python', 1, 3, 3], ['SQL', 2, 2, 2], ['DSA', 0, 2, 2], ['Problem Solving', 2, 3, 2]] },
  { title: 'Java', skills: [['Java', 2, 3, 3], ['DSA', 0, 3, 3], ['SQL', 2, 3, 2], ['MySQL', 0, 2, 1], ['Problem Solving', 2, 3, 2]] },
];
export const features = [
  [BrainCircuit, 'AI Skill Analysis', 'See your strongest and weakest skills, with written feedback.'],
  [Compass, 'Smart Career Recommendations', 'Careers ranked against what you know, with the reason for each.'],
  [SearchCheck, 'Skill Gap Detection', 'Compare your level with the required level, skill by skill.'],
  [Route, 'Personalized Learning Roadmap', 'Learn in a sensible order, with time estimates.'],
  [Gauge, 'Career Readiness Score', 'A weighted score you can trace back to your skills.'],
  [TrendingUp, 'Progress Tracking', 'Mark topics complete and watch your progress build.'],
];
export const steps = [['Create Your Profile', 'Tell us your education, interests and goal.'], ['Add Your Skills', 'Rate each one from Beginner to Expert.'], ['Analyze Your Skills', 'Get scores, strengths and gaps.'], ['Discover Your Career Path', 'Pick a career and follow its roadmap.']];
export const categories = [
  [Code2, 'Development', ['Full Stack', 'Frontend', 'Backend', 'Java', 'Python']],
  [ChartColumn, 'Data and AI', ['Data Analyst', 'Data Scientist', 'AI/ML Engineer']],
  [Cloud, 'Cloud and security', ['Cloud Engineer', 'DevOps Engineer', 'Cybersecurity Analyst']],
  [PenTool, 'Design', ['UI/UX Designer']],
];
export const stats = [['12', 'career paths covered'], ['68%', 'of sample users found a skill gap'], ['3.5 hrs', 'sample weekly study time']];
export const testimonials = [
  ['The gap view showed me exactly what to study next.', 'Sample student, final year'],
  ['I stopped guessing which role suited my skills.', 'Sample graduate, job seeker'],
  ['The roadmap turned a big goal into small steps.', 'Sample student, second year'],
];
export const footer = {
  Product: [['Features', '/#features'], ['How It Works', '/#how'], ['Careers', '/#careers']],
  Account: [['Login', '/login'], ['Register', '/register']],
};
// Replace with your own profile links
export const socials = [['GitHub', 'https://github.com'], ['LinkedIn', 'https://linkedin.com'], ['Email', 'mailto:team@example.com']];
