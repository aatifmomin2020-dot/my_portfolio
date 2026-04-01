export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: 'ML' | 'Web' | 'Other';
  github?: string;
  demo?: string;
  image: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Language' | 'ML' | 'Web' | 'Tool';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'spam-detection',
    title: 'Email/SMS Spam Detection System',
    description: 'Developed a text classification model to detect spam vs. ham messages using NLP preprocessing and TF-IDF feature extraction.',
    tech: ['Python', 'NLP', 'Scikit-learn', 'TF-IDF'],
    category: 'ML',
    github: 'https://github.com/aatifmomin2020-dot/atif-s_project_spamOrHam',
    image: 'https://blog.kickbox.com/content/images/2021/12/spam-gbb341c803_1920.jpg'
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommendation System',
    description: 'Built a personalized movie recommender using content-based filtering with similarity metrics.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    category: 'ML',
    github: 'https://github.com/aatifmomin2020-dot/movie-Recommendation-system',
    image: 'https://miro.medium.com/1*t98V5s6uNKVNEde5ZYQemw.jpeg'
  } ,
  {
    id: 'hackathon',
    title: 'Autonomous-Enterprise-Agent',
    description: 'Built a personalized movie recommender using content-based filtering with similarity metrics.',
    tech: ['python','react','TypeScript','tailwind CSS','logic layer'],
    category: 'Web',
    github: 'https://github.com/aatifmomin2020-dot/Autonomous-Enterprise-Agent',
    image: 'https://wizr.ai/wp-content/uploads/2025/06/Autonomous-AI-Agents-Transform-Enterprise-wide-1024x582.webp'
  },
  {
    
    id: 'hackathon',
    title: 'autonomous AI scientist',
    description: 'Built a personalized movie recommender using content-based filtering with similarity metrics.',
    tech: ['python','streamlit','API key'],
    category: 'Web',
    github: 'https://github.com/aatifmomin2020-dot/Gemini-3-Hackathon',
    image: 'https://scitechdaily.com/images/AI-Scientist-Assistant-Art-Concept.jpg'
  
  }
  
  
];

export const SKILLS: Skill[] = [
  { name: 'C++', level: 90, category: 'Language' },
  { name: 'Python', level: 95, category: 'Language' },
  { name: 'C', level: 85, category: 'Language' },
  { name: 'JavaScript', level: 80, category: 'Language' },
  { name: 'Pandas', level: 90, category: 'ML' },
  { name: 'NumPy', level: 85, category: 'ML' },
  { name: 'Scikit-learn', level: 88, category: 'ML' },
  { name: 'TensorFlow', level: 75, category: 'ML' },
  { name: 'PyTorch', level: 70, category: 'ML' },
  { name: 'HTML/CSS', level: 90, category: 'Web' },
  { name: 'React', level: 85, category: 'Web' },
  { name: 'Git', level: 90, category: 'Tool' },
  { name: 'Docker', level: 75, category: 'Tool' },
  { name: 'AWS', level: 70, category: 'Tool' },
  { name: 'MongoDB', level: 80, category: 'Tool' },
  { name: 'SQL', level: 85, category: 'Tool' }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'GstarIndia',
    role: 'Software & Automation Intern',
    period: 'Recent',
    description: [
      'Gained hands-on experience in API integration, automation, and real-world business communication systems.',
      'Worked on automated message broadcasting, scheduling, and delivery tracking.'
    ]
  },
  {
    company: 'Codveda Technologies',
    role: 'Python Intern',
    period: 'Recent',
    description: [
      'Built nine projects with Python and other tools.',
      'Strengthened core programming fundamentals and logic.'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: 'Google Analytics Certification', issuer: 'Google' },
  { title: 'Generative AI', issuer: 'Microsoft' },
  { title: 'Joy of Computing Using Python', issuer: 'IIT Madras (NPTEL)' }
];
