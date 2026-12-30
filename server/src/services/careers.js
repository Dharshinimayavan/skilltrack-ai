// skill:weight(1-3):requiredLevel(1-4), listed in learning order
const c = (id, title, description, salary, demand, experience, skills) => ({
  id, title, description, salary, demand, experience,
  skills: skills.split(',').map((s) => { const [name, weight, level] = s.split(':'); return { name, weight: +weight, level: +level }; }),
});
export const CAREERS = [
  c('fullstack', 'Full Stack Developer', 'Builds web apps end to end.', '₹5–15 LPA', 'High', 'Entry to mid', 'HTML:2:3,CSS:2:3,JavaScript:3:3,React:3:3,Node.js:3:3,Express.js:2:2,MongoDB:2:2,SQL:1:2'),
  c('frontend', 'Frontend Developer', 'Builds user interfaces.', '₹4–12 LPA', 'High', 'Entry', 'HTML:3:3,CSS:3:3,JavaScript:3:3,React:3:3,Problem Solving:1:2'),
  c('backend', 'Backend Developer', 'Builds APIs and data layers.', '₹5–14 LPA', 'High', 'Entry to mid', 'JavaScript:2:3,Node.js:3:3,Express.js:2:3,SQL:3:3,MongoDB:2:2,Data Structures and Algorithms:2:2'),
  c('java', 'Java Developer', 'Builds enterprise Java software.', '₹4–12 LPA', 'High', 'Entry', 'Java:3:3,Data Structures and Algorithms:3:3,SQL:2:3,MySQL:1:2,Problem Solving:2:3'),
  c('python', 'Python Developer', 'Builds services and automation in Python.', '₹4–12 LPA', 'High', 'Entry', 'Python:3:3,SQL:2:2,Data Structures and Algorithms:2:2,Problem Solving:2:3'),
  c('analyst', 'Data Analyst', 'Turns data into decisions.', '₹4–10 LPA', 'High', 'Entry', 'SQL:3:3,Python:2:2,Statistics:3:2,Data Visualization:2:2,Communication:2:3'),
  c('scientist', 'Data Scientist', 'Models data to predict outcomes.', '₹8–20 LPA', 'Medium', 'Mid', 'Python:3:3,Statistics:3:3,SQL:2:3,Machine Learning:3:3,Communication:1:2'),
  c('aiml', 'AI/ML Engineer', 'Ships machine learning systems.', '₹7–20 LPA', 'High', 'Entry to mid', 'Python:3:3,Data Structures and Algorithms:2:3,Machine Learning:3:3,Artificial Intelligence:3:2,Cloud Computing:1:2'),
  c('cloud', 'Cloud Engineer', 'Runs cloud infrastructure.', '₹5–15 LPA', 'High', 'Entry to mid', 'Linux:2:2,Networking:2:2,Cloud Computing:3:3,Python:1:2,Cybersecurity:1:2'),
  c('security', 'Cybersecurity Analyst', 'Protects systems and data.', '₹5–14 LPA', 'High', 'Entry', 'Networking:3:3,Linux:2:2,Cybersecurity:3:3,Python:1:2,Problem Solving:2:3'),
  c('uiux', 'UI/UX Designer', 'Designs usable products.', '₹4–12 LPA', 'Medium', 'Entry', 'Figma:3:3,User Research:3:2,HTML:1:2,CSS:1:2,Communication:2:3'),
  c('devops', 'DevOps Engineer', 'Automates build and release.', '₹6–18 LPA', 'High', 'Mid', 'Linux:3:3,Git:2:3,Docker:3:2,CI/CD:3:2,Cloud Computing:2:2'),
];
