
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  challenges: string[];
  image: string;
  link: string;
  github: string;
}

export interface Skill {
  name: string;
  level: number;
  description: string;
  category: 'Frontend' | 'Backend' | 'DevOps' | 'AI/ML';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  icon: string;
}

export interface Education {
  school: string;
  degree: string;
  date: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Hobby {
  name: string;
  description: string;
  icon: string;
  metric: { label: string; value: number };
}
