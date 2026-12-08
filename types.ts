export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  isTyping?: boolean;
}

export enum SenderType {
  USER = 'user',
  AI = 'ai'
}

// Место работы
export interface Experience {
  company: string;
  role: string;
  period: string;
  points: string[];
}

// Язык и уровень владения
export interface Language {
  name: string;
  level: string;
}

// Курс или сертификат
export interface Course {
  title: string;
  school: string;
}