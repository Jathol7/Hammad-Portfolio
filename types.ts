
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
  github: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
  color: string;
}

export enum Page {
  Home = '/',
  About = '/about',
  Skills = '/skills',
  Projects = '/projects',
  HireMe = '/hire-me',
  Contact = '/contact'
}
