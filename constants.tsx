
import { Project, Skill } from './types';

export const SKILLS: Skill[] = [
  { name: 'HTML5', level: 80, icon: 'fa-brands fa-html5', color: 'text-orange-600' },
  { name: 'CSS3', level: 75, icon: 'fa-brands fa-css3-alt', color: 'text-blue-600' },
  { name: 'JavaScript', level: 65, icon: 'fa-brands fa-js', color: 'text-yellow-600' },
  { name: 'React JS', level: 60, icon: 'fa-brands fa-react', color: 'text-cyan-600' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Just Life Clear Dubai',
    description: 'A UAE based Maintainance & Cleaning Home/Offices Services. ',
    image: '/images/JLC-Project.png',
    tech: ['React JS', 'Tailwind CSS', 'TypeScript'],
    link: 'https://www.justlifecleardubai.com/',
    github: '#'
  },
  {
    id: 2,
    title: 'Apex Route Consultants',
    description: 'A Pakistan based consultancy firm. ',
    image: '/images/ARC-Project.png',
    tech: ['React JS', 'TypeScript', 'Tailwind CSS', 'SMTP'],
    link: 'https://www.apexrouteconsultants.com/',
    github: '#'
  }
];

export const PERSONAL_INFO = {
  name: 'Hammad Arshad',
  role: 'Junior Software Engineer',
  email: 'hammadarshad470@gmail.com',
  location: 'Lahore, Pakistan',
  tagline: 'Building robust, scalable frontend systems with precision and performance at the core.',
  about: `I am a specialized Software Engineer focusing on the React ecosystem. With over 1 year of industry experience, I bridge the gap between complex backend requirements and intuitive user experiences. My development philosophy is rooted in clean architecture, performance optimization, and accessibility.`,
  experience: '1 Year Industry Experience'
};
