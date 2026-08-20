import { Cpu, Code2, Trophy, Rocket, Users, Lightbulb } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  section: 'hod' | 'faculty' | 'core';
  photo: string;
}

export interface EventItem {
  id: string;
  name: string;
  tagline: string;
  category: 'upcoming' | 'past';
  date: string;
  icon: LucideIcon;
  description: string;
  schedule: { time: string; title: string }[];
  gallery: string[];
  highlights: string[];
}

export interface Achievement {
  id: number;
  year: string;
  title: string;
  description: string;
  type: 'trophy' | 'medal' | 'code';
}

export const team: TeamMember[] = [
  { id: 1, name: 'Dr. A. Sharma', role: 'Head of Department', section: 'hod', photo: '' },
  { id: 2, name: 'Prof. R. Deshmukh', role: 'Faculty Coordinator', section: 'faculty', photo: '' },
  { id: 3, name: 'Aarav Patel', role: 'President', section: 'core', photo: '' },
  { id: 4, name: 'Sneha Iyer', role: 'Vice President', section: 'core', photo: '' },
  { id: 5, name: 'Rohan Mehta', role: 'Technical Lead', section: 'core', photo: '' },
  { id: 6, name: 'Ananya Joshi', role: 'Events Head', section: 'core', photo: '' },
  { id: 7, name: 'Karan Singh', role: 'PR & Outreach', section: 'core', photo: '' },
  { id: 8, name: 'Priya Nair', role: 'Design Lead', section: 'core', photo: '' },
  { id: 9, name: 'Vikram Rao', role: 'Treasurer', section: 'core', photo: '' },
];

export const events: EventItem[] = [
  {
    id: 'codeclash-2026',
    name: 'CodeClash 2026',
    tagline: 'The ultimate competitive programming showdown',
    category: 'upcoming',
    date: 'March 15, 2026',
    icon: Code2,
    description:
      'CodeClash is ITSA flagship competitive programming event, bringing together the brightest coders from across the state for a full day of algorithmic challenges, live debugging rounds, and a nail-biting finale.',
    schedule: [
      { time: '09:00 AM', title: 'Registration & Breakfast' },
      { time: '10:00 AM', title: 'Preliminary Round' },
      { time: '01:00 PM', title: 'Lunch Break' },
      { time: '02:00 PM', title: 'Semifinals' },
      { time: '04:30 PM', title: 'Grand Finale' },
      { time: '06:00 PM', title: 'Awards Ceremony' },
    ],
    gallery: [],
    highlights: ['Cash prizes worth Rs. 50,000', 'Live leaderboard', 'Mentorship from industry experts', 'Participation certificates for all'],
  },
  {
    id: 'hackverse-2026',
    name: 'HackVerse 2026',
    tagline: '36-hour hackathon building tomorrow today',
    category: 'upcoming',
    date: 'April 10, 2026',
    icon: Rocket,
    description:
      'HackVerse is a 36-hour overnight hackathon where teams build innovative solutions to real-world problems. With mentorship from top tech companies and unlimited coffee, this is where ideas come to life.',
    schedule: [
      { time: '09:00 AM', title: 'Opening Ceremony' },
      { time: '10:00 AM', title: 'Hacking Begins' },
      { time: '10:00 PM', title: 'Midnight Pizza Break' },
      { time: '10:00 PM+1', title: 'Hacking Continues' },
      { time: '10:00 PM+2', title: 'Final Submissions' },
      { time: '02:00 PM', title: 'Judging & Results' },
    ],
    gallery: [],
    highlights: ['36 hours of building', 'Industry mentor panels', 'Best hardware hack award', 'Recruitment opportunities'],
  },
  {
    id: 'tech-talk-ai',
    name: 'Tech Talk: The Future of AI',
    tagline: 'Industry leaders discuss the AI revolution',
    category: 'upcoming',
    date: 'February 20, 2026',
    icon: Cpu,
    description:
      'An evening of insightful talks by AI industry leaders, covering everything from large language models to ethical AI. Network with professionals and students alike.',
    schedule: [
      { time: '05:00 PM', title: 'Registration' },
      { time: '05:30 PM', title: 'Keynote: AI in 2026' },
      { time: '06:30 PM', title: 'Panel Discussion' },
      { time: '07:30 PM', title: 'Networking & Dinner' },
    ],
    gallery: [],
    highlights: ['Keynote from a leading AI researcher', 'Live Q&A session', 'Networking with professionals', 'Certificate of attendance'],
  },
  {
    id: 'web3-workshop-2025',
    name: 'Web3 & Blockchain Workshop',
    tagline: 'Hands-on intro to decentralized applications',
    category: 'past',
    date: 'November 12, 2025',
    icon: Cpu,
    description:
      'A two-day intensive workshop covering the fundamentals of blockchain, smart contracts, and building decentralized applications. Students built their first DApp by the end of day two.',
    schedule: [
      { time: 'Day 1 - 10:00 AM', title: 'Blockchain Fundamentals' },
      { time: 'Day 1 - 02:00 PM', title: 'Solidity Basics' },
      { time: 'Day 2 - 10:00 AM', title: 'Building Smart Contracts' },
      { time: 'Day 2 - 02:00 PM', title: 'DApp Deployment' },
    ],
    gallery: [],
    highlights: ['120+ participants', 'Built and deployed a DApp', 'Industry-recognized certification', 'Take-home project kit'],
  },
  {
    id: 'innovatia-2025',
    name: 'Innovatia 2025',
    tagline: 'Project showcase & tech exhibition',
    category: 'past',
    date: 'September 28, 2025',
    icon: Lightbulb,
    description:
      'Innovatia is ITSA annual project exhibition where students showcase their technical projects to faculty, industry judges, and peers. From IoT to machine learning, the best innovations are rewarded.',
    schedule: [
      { time: '10:00 AM', title: 'Project Setup' },
      { time: '11:00 AM', title: 'Judging Round 1' },
      { time: '01:00 PM', title: 'Public Exhibition' },
      { time: '04:00 PM', title: 'Awards & Closing' },
    ],
    gallery: [],
    highlights: ['50+ projects showcased', 'Industry expert judges', 'Best project award', 'Live demonstrations'],
  },
  {
    id: 'cybersec-ctf-2025',
    name: 'CyberSec CTF 2025',
    tagline: 'Capture the Flag cybersecurity challenge',
    category: 'past',
    date: 'August 15, 2025',
    icon: Trophy,
    description:
      'A thrilling Capture the Flag competition testing participants skills in cryptography, web exploitation, reverse engineering, and forensics. Teams raced against the clock to capture flags.',
    schedule: [
      { time: '09:00 AM', title: 'Briefing' },
      { time: '10:00 AM', title: 'CTF Begins' },
      { time: '02:00 PM', title: 'Lunch Break' },
      { time: '06:00 PM', title: 'Flag Submission Deadline' },
      { time: '07:00 PM', title: 'Results' },
    ],
    gallery: [],
    highlights: ['4 categories of challenges', 'Team-based competition', 'Prizes for top 3 teams', 'Mentorship from security experts'],
  },
];

export const achievements: Achievement[] = [
  { id: 1, year: '2025', title: 'Smart India Hackathon Winners', description: 'Team CodeForge won the national-level Smart India Hackathon, beating 200+ teams across India with their disaster management platform.', type: 'trophy' },
  { id: 2, year: '2025', title: 'ACM ICPC Regional Finalists', description: 'Two ITSA teams advanced to the ACM ICPC Asia Regional Finals, placing in the top 20 among 500+ competing teams.', type: 'code' },
  { id: 3, year: '2024', title: 'Best Student Chapter Award', description: 'ITSA was recognized as the Best Student Chapter among all PCCOE technical clubs for outstanding events and community impact.', type: 'medal' },
  { id: 4, year: '2024', title: 'Google Summer of Code Selections', description: 'Five ITSA members were selected for Google Summer of Code, contributing to open-source projects globally.', type: 'code' },
  { id: 5, year: '2023', title: 'National Hackathon Champions', description: 'Team InnovateIT clinched first place at the National Tech Hackathon with their AI-powered agricultural assistant.', type: 'trophy' },
  { id: 6, year: '2023', title: 'Research Paper Published', description: 'Three ITSA members co-authored a research paper on edge computing, published in an IEEE international conference.', type: 'code' },
  { id: 7, year: '2022', title: 'Inter-College Coding Cup', description: 'ITSA secured the Inter-College Coding Cup for the second consecutive year, dominating the algorithmic contest.', type: 'trophy' },
];

export const galleryQueries = [
  'coding competition hackathon',
  'tech conference presentation',
  'students working computers',
  'robotics technology showcase',
  'team collaboration meeting',
  'award ceremony trophy',
  'workshop seminar students',
  'computer lab programming',
  'networking event technology',
  'project exhibition tech',
  'cybersecurity competition',
  'college campus technology',
];

export const galleryImages: { url: string; title: string; span: string }[] = [
  { url: 'https://images.pexels.com/photos/6424590/pexels-photo-6424590.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'CodeClash 2025', span: 'row-span-2' },
  { url: 'https://images.pexels.com/photos/34774349/pexels-photo-34774349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Tech Talk AI', span: '' },
  { url: 'https://images.pexels.com/photos/9159076/pexels-photo-9159076.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'HackVerse Kickoff', span: '' },
  { url: 'https://images.pexels.com/photos/5380607/pexels-photo-5380607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'CyberSec CTF', span: 'row-span-2' },
  { url: 'https://images.pexels.com/photos/29180747/pexels-photo-29180747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Innovatia Showcase', span: '' },
  { url: 'https://images.pexels.com/photos/6424583/pexels-photo-6424583.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Web3 Workshop', span: '' },
  { url: 'https://images.pexels.com/photos/6532364/pexels-photo-6532364.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Award Night', span: 'row-span-2' },
  { url: 'https://images.pexels.com/photos/1181260/pexels-photo-1181260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Team Building Day', span: '' },
  { url: 'https://images.pexels.com/photos/9275222/pexels-photo-9275222.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Project Demo', span: '' },
  { url: 'https://images.pexels.com/photos/5530515/pexels-photo-5530515.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Coding Sprint', span: '' },
  { url: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Mentorship Session', span: '' },
  { url: 'https://images.pexels.com/photos/36801081/pexels-photo-36801081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Annual Gala', span: 'row-span-2' },
];
