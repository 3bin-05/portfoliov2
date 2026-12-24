import terracode480Avif from '@/assets/scrollstack/opt/terracode-480.avif';
import terracode960Avif from '@/assets/scrollstack/opt/terracode-960.avif';
import terracode480Webp from '@/assets/scrollstack/opt/terracode-480.webp';
import terracode960Webp from '@/assets/scrollstack/opt/terracode-960.webp';

import prism480Avif from '@/assets/scrollstack/opt/prism-480.avif';
import prism960Avif from '@/assets/scrollstack/opt/prism-960.avif';
import prism480Webp from '@/assets/scrollstack/opt/prism-480.webp';
import prism960Webp from '@/assets/scrollstack/opt/prism-960.webp';

import astra480Avif from '@/assets/scrollstack/opt/astra-480.avif';
import astra960Avif from '@/assets/scrollstack/opt/astra-960.avif';
import astra480Webp from '@/assets/scrollstack/opt/astra-480.webp';
import astra960Webp from '@/assets/scrollstack/opt/astra-960.webp';

import brainhack480Avif from '@/assets/scrollstack/opt/brainhack-480.avif';
import brainhack960Avif from '@/assets/scrollstack/opt/brainhack-960.avif';
import brainhack480Webp from '@/assets/scrollstack/opt/brainhack-480.webp';
import brainhack960Webp from '@/assets/scrollstack/opt/brainhack-960.webp';

import unnaturals480Avif from '@/assets/scrollstack/opt/unnaturals-480.avif';
import unnaturals960Avif from '@/assets/scrollstack/opt/unnaturals-960.avif';
import unnaturals480Webp from '@/assets/scrollstack/opt/unnaturals-480.webp';
import unnaturals960Webp from '@/assets/scrollstack/opt/unnaturals-960.webp';

export interface JourneyMilestone {
  year: string;
  title: string;
  story: string;
  links?: { label: string; href: string }[];
}

export interface AchievementRecord {
  id: string;
  eventName: string;
  award: string;
  category: string;
  isHackathon: boolean;
  organizer?: string;
  organizerConfirmed?: boolean;
  date?: string;
  projectName?: string;
  participationType: 'Solo' | 'Team';
  teamName?: string;
  teamMembers?: string[];
  summary: string;
  reflection: string;
  mainImage?: string;
  mainImageAvifSrcSet?: string;
  mainImageWebpSrcSet?: string;
  mainImageAlt?: string;
  additionalImages?: { src: string; alt: string }[];
  certificateUrl?: string;
  eventWebsiteUrl?: string;
  linkedinUrl?: string;
  projectUrl?: string;
}

export interface BeyondWinningRecord {
  id: string;
  title: string;
  type: 'Participation' | 'Volunteering' | 'Community Involvement' | 'Event Organization';
  context?: string;
  date?: string;
  paragraphs: string[];
}

export interface ExploringArea {
  id: string;
  title: string;
  paragraphs: string[];
  technologies?: string[];
  relatedProjects?: string[];
}

export interface BeyondTechItem {
  id: string;
  title: string;
  paragraphs: string[];
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: '2023',
    title: 'Where it all started',
    story:
      'I began my B.Tech in Computer Science and Engineering at Sree Buddha College of Engineering. Like most students starting out, I was still figuring out what interested me the most. My first year was about building foundations, exploring programming and discovering how much there was to learn beyond the syllabus.',
  },
  {
    year: '2024',
    title: 'Exploring beyond the classroom',
    story:
      'I started becoming more comfortable with programming through Python, C and practical learning experiences. I explored different technologies, participated in internships and training programs, and began getting involved with technical student communities. It was also when I started understanding the value of learning with people rather than always learning alone.',
    links: [
      {
        label: 'The Joy of Computing using Python (NPTEL)',
        href: '/Certificates/The Joy of Computing using Python.pdf',
      },
    ],
  },
  {
    year: '2025',
    title: 'Finding my interest in design',
    story:
      'My interest in UI/UX became more serious as I explored Figma, frontend development and the process of designing digital experiences. Through student communities and personal projects, I started moving beyond simply making things look good and became increasingly interested in how people actually use the things we build.',
    links: [
      {
        label: 'Google UX / Coursera Certificate',
        href: '/Certificates/Coursera.pdf',
      },
    ],
  },
  {
    year: '2026',
    title: 'Building beyond interfaces',
    story:
      'This was the year I really started exploring what lies beneath an application\'s interface. I worked with backend APIs, databases, machine learning models, local language models and security-related projects. Hackathons became a significant part of my college experience, and working with different teams taught me how to turn ideas into functional products under real constraints. I also began taking on more responsibilities within technical communities while continuing to explore software development independently.',
    links: [
      {
        label: 'IEEE EMBS Internship Certificate',
        href: '/Certificates/EMBS.pdf',
      },
    ],
  },
  {
    year: '2027 & Beyond',
    title: 'Still figuring it out',
    story:
      'As I approach graduation, I want to deepen my understanding of software engineering, full-stack development and the systems that power modern applications. There are still many technologies I want to explore and many problems I want to solve. The goal isn\'t to know everything. It\'s to keep becoming better at learning, building and adapting.',
  },
];

export const achievementsList: AchievementRecord[] = [
  {
    id: 'terracode-2026',
    eventName: 'TERRACODE 2026',
    award: '2nd Place / Runner-up',
    category: 'Website Development Competition',
    isHackathon: true,
    organizerConfirmed: false,
    projectName: 'SolarWise',
    participationType: 'Solo',
    summary:
      'TERRACODE started as an unexpected distraction from studying for my semester examinations. I took the entire project from initial idea and architecture to its final implementation and visual polish on my own, resulting in SolarWise — a solar energy advisory platform.',
    reflection:
      'Securing second place was a reminder that sometimes the best opportunities are the ones we stumble across unexpectedly. It also gave me more confidence in my ability to take ownership of an entire product.',
    mainImage: terracode960Webp,
    mainImageAvifSrcSet: `${terracode480Avif} 480w, ${terracode960Avif} 960w`,
    mainImageWebpSrcSet: `${terracode480Webp} 480w, ${terracode960Webp} 960w`,
    mainImageAlt: 'TERRACODE 2026 — 2nd Place for SolarWise',
    eventWebsiteUrl: 'https://foss-terracode.vercel.app',
  },
  {
    id: 'prism-26',
    eventName: "Prism '26",
    award: '2nd Place',
    category: '24-Hour Hackathon',
    isHackathon: true,
    organizer: 'College of Engineering Aranmula',
    organizerConfirmed: true,
    participationType: 'Team',
    summary:
      'Prism was another opportunity to step outside my comfort zone and experience what it takes to build a solution within a limited amount of time. Working in a competitive environment taught me the importance of making practical technical decisions and focusing on what actually needs to be delivered.',
    reflection:
      'Every hackathon brings a different set of challenges, and this experience added another meaningful chapter to my journey as a developer.',
    mainImage: prism960Webp,
    mainImageAvifSrcSet: `${prism480Avif} 480w, ${prism960Avif} 960w`,
    mainImageWebpSrcSet: `${prism480Webp} 480w, ${prism960Webp} 960w`,
    mainImageAlt: "Prism '26 — 2nd Place at College of Engineering Aranmula",
    certificateUrl: '/Hackathons/prism.pdf',
  },
  {
    id: 'astra-26',
    eventName: "Astra '26",
    award: '2nd Place',
    category: 'Hackathon',
    isHackathon: true,
    organizer: 'Carmel Polytechnic College, Punnapra',
    organizerConfirmed: true,
    date: 'September 2026',
    participationType: 'Team',
    teamName: 'Team Aimless',
    teamMembers: ['Ebin Reji', 'Vaishnav S', 'Adhithyan S. Pillai', 'Ananthu Mohan'],
    summary:
      'Astra was one of those hackathons where things didn\'t always go according to plan. Between brainstorming, development, last-minute changes and a challenging final judging session, there were moments when we genuinely thought we wouldn\'t make it.',
    reflection:
      'We had already started discussing what we would do differently next time when Team Aimless was called for second place. More than the result itself, Astra reminded me that a good team and persistence can make a difference even when the outcome feels uncertain.',
    mainImage: astra960Webp,
    mainImageAvifSrcSet: `${astra480Avif} 480w, ${astra960Avif} 960w`,
    mainImageWebpSrcSet: `${astra480Webp} 480w, ${astra960Webp} 960w`,
    mainImageAlt: "Astra '26 — 2nd Place at Carmel Polytechnic College, Punnapra",
    certificateUrl: '/Hackathons/Astra26.pdf',
  },
  {
    id: 'brainhack-26',
    eventName: "BrainHack '26",
    award: '3rd Place',
    category: 'Hackathon',
    isHackathon: true,
    organizer: 'College of Engineering, Adoor',
    organizerConfirmed: true,
    date: 'August 2026',
    projectName: 'TalentPilot AI',
    participationType: 'Team',
    teamName: 'Team Aimless',
    teamMembers: ['Ebin Reji', 'Vaishnav S', 'Jagan JP', 'Ananthu B. David'],
    summary:
      'My first-ever hackathon began with a random call from a friend asking whether I wanted to participate. What followed was a weekend of brainstorming, debating ideas, scrapping concepts, building TalentPilot AI and learning how to work under real time constraints.',
    reflection:
      'BrainHack gave me more than an achievement to add to my résumé. It gave me the confidence to take on unfamiliar challenges and reminded me that some of the best experiences begin with a simple question: why not?',
    mainImage: brainhack960Webp,
    mainImageAvifSrcSet: `${brainhack480Avif} 480w, ${brainhack960Avif} 960w`,
    mainImageWebpSrcSet: `${brainhack480Webp} 480w, ${brainhack960Webp} 960w`,
    mainImageAlt: "BrainHack '26 — 3rd Place at College of Engineering, Adoor",
    certificateUrl: '/Hackathons/Brainhack26.pdf',
  },
  {
    id: 'unnatural-disasters',
    eventName: 'The Unnatural Disasters',
    award: '1st Place',
    category: 'Group Discussion & Scenario-Based Problem-Solving',
    isHackathon: false,
    organizer: 'IEEE SB SBCE',
    organizerConfirmed: true,
    date: 'October 2026',
    participationType: 'Team',
    teamMembers: ['Ebin Reji', 'Vaishnav S', 'Athulya Nair'],
    summary:
      'Unlike software hackathons, The Unnatural Disasters was about thinking on our feet, communicating clearly and defending our decisions across disaster-response scenarios, unexpected constraints and a cross-questioning round.',
    reflection:
      'Having attended a placement training session shortly before, it was satisfying to put what I had learned into practice — and winning a Dairy Milk chocolate as the first-place prize somehow made it even more memorable.',
    mainImage: unnaturals960Webp,
    mainImageAvifSrcSet: `${unnaturals480Avif} 480w, ${unnaturals960Avif} 960w`,
    mainImageWebpSrcSet: `${unnaturals480Webp} 480w, ${unnaturals960Webp} 960w`,
    mainImageAlt: 'The Unnatural Disasters — 1st Place at IEEE SB SBCE',
  },
];

export const beyondWinningList: BeyondWinningRecord[] = [
  {
    id: 'vyuham-26',
    title: "Vyuham '26",
    type: 'Participation',
    context: 'Digital University Kerala',
    paragraphs: [
      'Attending Vyuham at Digital University Kerala was a valuable experience even though we didn\'t walk away with a win. The hackathon, CTF challenges and conversations with other participants reminded me that there is always something new to learn.',
      'What made the experience even more interesting were the opportunities and conversations that came afterwards, including an unexpected visit to Technopark and meeting people I had wanted to connect with. Sometimes the most meaningful parts of an event are the ones you never planned for.',
    ],
  },
  {
    id: 'kraft-night-26',
    title: "Kraft Night '26",
    type: 'Participation',
    context: 'TKM College of Engineering',
    paragraphs: [
      'Participating in Kraft Night at TKM was another opportunity to explore new challenges, collaborate and experience the excitement of building things in a competitive environment.',
      'Not every attempt ends with a prize, but every experience helps me understand what I can do better the next time.',
    ],
  },
  {
    id: 'huddle-global-2025',
    title: 'Huddle Global 2025',
    type: 'Volunteering',
    context: 'KSUM x IEDC',
    date: 'DEC 2025',
    paragraphs: [
      'Volunteering at Huddle Global 2025 gave me an opportunity to experience Kerala\'s startup and technology ecosystem from a different perspective.',
      'Being surrounded by entrepreneurs, innovators, volunteers and people working on remarkable ideas was a reminder that technology is ultimately about people and the things they bring together. The conversations, teamwork and connections were just as valuable as the event itself.',
    ],
  },
  {
    id: 'hackbells-3',
    title: 'HackBells 3.0',
    type: 'Event Organization',
    context: 'Sree Buddha College of Engineering',
    date: 'FEB 2026',
    paragraphs: [
      'Being part of HackBells 3.0 as a volunteer allowed me to experience technical events from the organizing side. Helping make an event possible offers a different kind of learning compared with participating in it.',
    ],
  },
  {
    id: 'community-experiences',
    title: 'Student Communities',
    type: 'Community Involvement',
    context: 'IEEE · μLearn · TinkerHub',
    paragraphs: [
      'Through IEEE, μLearn and other student communities, I have had opportunities to meet people with completely different interests, work together on initiatives and contribute to experiences that encourage students to learn beyond academics.',
      'These communities have been an important part of my personal and technical growth.',
    ],
  },
];

export const exploringList: ExploringArea[] = [
  {
    id: 'fullstack',
    title: 'Full-stack software development',
    paragraphs: [
      'I\'m increasingly interested in the complete journey of building an application — from understanding the problem and designing the interface to developing the backend, connecting the database and deploying the final product.',
      'I\'ve worked with frontend technologies such as React and TypeScript, and I\'m continuing to strengthen my understanding of APIs, backend systems, authentication, databases and application architecture.',
    ],
    technologies: ['React', 'TypeScript', 'REST APIs', 'Authentication', 'Databases'],
  },
  {
    id: 'backend',
    title: 'Backend engineering',
    paragraphs: [
      'Understanding what happens behind an application\'s interface has become one of my main interests. I\'m currently exploring how backend services communicate, how data is managed, how systems handle multiple users and how applications can be made more reliable and scalable.',
    ],
    technologies: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Firebase', 'PostgreSQL'],
  },
  {
    id: 'applied-ai',
    title: 'Applied AI and machine learning',
    paragraphs: [
      'What interests me about AI is the possibility of turning intelligence into something genuinely useful. I\'ve experimented with machine learning models, local language models, retrieval-augmented generation, intelligent agents and AI-powered applications.',
      'I\'m particularly interested in how these technologies can be integrated into practical software products rather than existing only as isolated experiments.',
    ],
    relatedProjects: ['TalentPilot AI', 'Smart Pharmacy'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX and product design',
    paragraphs: [
      'Design remains one of the most important parts of how I approach software. Even as I explore more technical areas, I still enjoy working with interfaces, typography, interaction patterns and the decisions that determine how people experience a product.',
      'I want the things I build to be understandable, thoughtful and enjoyable to use.',
    ],
    relatedProjects: ['SolarWise'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    paragraphs: [
      'Working on projects involving malicious URL detection introduced me to another side of software development: understanding how systems can fail, how threats can be identified and how technology can be built with security in mind.',
      'I\'m interested in learning more about application security, threat detection and secure engineering practices.',
    ],
    relatedProjects: ['DarkNetra'],
  },
];

export const beyondTechList: BeyondTechItem[] = [
  {
    id: 'football',
    title: 'Football',
    paragraphs: [
      'Football has always been something I enjoy outside technology. Whether it\'s discussing players, comparing teams, experimenting with formations or getting overly invested in a random football debate with friends, it\'s one of those interests that never really gets boring.',
      'Sometimes even that ends up turning into a software idea. Apparently, switching off completely isn\'t something I\'m particularly good at.',
    ],
  },
  {
    id: 'two-wheels',
    title: 'Two wheels and the occasional detour',
    paragraphs: [
      'There\'s something refreshing about getting away from a screen, taking my bike out and simply enjoying the road.',
      'Not everything needs to have a destination, a deadline or a perfectly planned outcome. Sometimes taking a small detour is the experience itself.',
    ],
  },
  {
    id: 'people-conversations',
    title: 'People and conversations',
    paragraphs: [
      'Many of the experiences I value have come from meeting people through college, communities, technical events and unexpected opportunities.',
      'I enjoy conversations with people who are curious about different things, sharing ideas, hearing their perspectives and discovering how differently people approach the same problem. Some of the most memorable moments have happened when there was no particular plan in the first place.',
    ],
  },
  {
    id: 'building-just-because',
    title: 'Building things just because',
    paragraphs: [
      'Not every project I build needs to solve a massive problem or become a successful product. Sometimes I build something simply because I wondered whether it was possible.',
      'That curiosity has led me to experiment with everything from small games and utility applications to more ambitious software ideas. I think there\'s a certain joy in creating something purely because you wanted to see it exist.',
    ],
  },
  {
    id: 'collecting-experiences',
    title: 'Collecting experiences',
    paragraphs: [
      'Whether it\'s a hackathon with friends, an unexpected conversation, a college memory or a random ride, I want to keep making the most of the experiences that come my way.',
      'Technology is a big part of my journey, but it\'s the people and memories along the way that make the journey worth remembering.',
    ],
  },
];
