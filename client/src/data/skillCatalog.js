export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
export const CATALOG = {
  'Programming Languages': ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  'Web Development': ['HTML', 'CSS', 'React', 'Node.js', 'Express.js'],
  Database: ['SQL', 'MongoDB', 'MySQL'],
  'Technical Skills': ['Data Structures and Algorithms', 'Machine Learning', 'Artificial Intelligence', 'Cloud Computing', 'Cybersecurity', 'Statistics', 'Data Visualization', 'Linux', 'Networking', 'Git', 'Docker', 'CI/CD', 'Figma', 'User Research'],
  'Soft Skills': ['Communication', 'Problem Solving', 'Leadership', 'Teamwork', 'Time Management'],
  Other: [],
};
export const categoryOf = (name) => Object.keys(CATALOG).find((c) => CATALOG[c].some((s) => s.toLowerCase() === name.toLowerCase())) || 'Other';
export const INTERESTS = ['Web Development', 'Artificial Intelligence', 'Data', 'Cloud', 'Security', 'Design'];
