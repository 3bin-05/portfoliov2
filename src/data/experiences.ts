export type ExperienceFilter = 'current' | 'past' | 'internship';

export interface ExperienceDate {
  year: number;
  month?: number; // 1-12
}

export interface ExperienceOrganization {
  id: string;
  tabLabel: string;
  name: string;
  hasArrow?: boolean;
  badgeFront: string;
  badgeBack?: string;
  strapImageOffwhite?: string;
  strapImageDark?: string;
  website?: string;
  linkedinUrl?: string;
}

export interface ExperienceRole {
  id: string;
  orgId: string;
  title: string;
  type: 'role' | 'internship' | 'volunteering';
  status: 'current' | 'past';
  startDate?: ExperienceDate;
  endDate?: ExperienceDate;
  description: string;
  skills: string[];
  verified: boolean;
  verificationNote?: string;
}

const MONTH_NAMES = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
];

function formatDatePart(d: ExperienceDate): string {
  if (d.month && d.month >= 1 && d.month <= 12) {
    return `${MONTH_NAMES[d.month - 1]} ${d.year}`;
  }
  return `${d.year}`;
}

/**
 * Dynamically formats duration from verified start/end dates.
 * Avoids inventing month-level precision when only a year is known.
 */
export function formatExperienceDuration(role: ExperienceRole): string {
  if (!role.startDate) {
    return role.status === 'current' ? 'CURRENT ROLE' : 'EARLIER ROLE';
  }

  const startStr = formatDatePart(role.startDate);

  if (role.status === 'current') {
    const now = new Date();
    if (role.startDate.month) {
      const totalMonths =
        (now.getFullYear() - role.startDate.year) * 12 +
        (now.getMonth() + 1 - role.startDate.month) +
        1;
      if (totalMonths > 0) {
        const yrs = Math.floor(totalMonths / 12);
        const mos = totalMonths % 12;
        const spanParts: string[] = [];
        if (yrs > 0) spanParts.push(`${yrs} ${yrs === 1 ? 'YR' : 'YRS'}`);
        if (mos > 0) spanParts.push(`${mos} ${mos === 1 ? 'MO' : 'MOS'}`);
        return spanParts.length > 0
          ? `${startStr} – PRESENT · ${spanParts.join(' ')}`
          : `${startStr} – PRESENT`;
      }
    }
    return `${startStr} – PRESENT`;
  }

  if (!role.endDate) {
    return startStr;
  }

  if (
    role.endDate.year === role.startDate.year &&
    role.endDate.month === role.startDate.month
  ) {
    return startStr;
  }

  const endStr = formatDatePart(role.endDate);
  if (role.startDate.month && role.endDate.month) {
    const totalMonths =
      (role.endDate.year - role.startDate.year) * 12 +
      (role.endDate.month - role.startDate.month) +
      1;
    if (totalMonths > 0) {
      const yrs = Math.floor(totalMonths / 12);
      const mos = totalMonths % 12;
      const spanParts: string[] = [];
      if (yrs > 0) spanParts.push(`${yrs} ${yrs === 1 ? 'YR' : 'YRS'}`);
      if (mos > 0) spanParts.push(`${mos} ${mos === 1 ? 'MO' : 'MOS'}`);
      return spanParts.length > 0
        ? `${startStr} – ${endStr} · ${spanParts.join(' ')}`
        : `${startStr} – ${endStr}`;
    }
  }

  return `${startStr} – ${endStr}`;
}

export const experienceOrganizations: ExperienceOrganization[] = [
  {
    id: 'ieee',
    tabLabel: 'IEEE SB SBCE',
    name: 'IEEE SB SBCE',
    badgeFront: '/Id/ieee_id_card.webp',
    strapImageOffwhite: '/badges/lanyard-ieee-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-ieee-dark.webp?v=10',
  },
  {
    id: 'mulearn-sbc',
    tabLabel: 'MULEARN SBC',
    name: 'MuLearn SBC',
    badgeFront: '/Id/tcha.webp',
    badgeBack: '/Id/tchb.webp',
    strapImageOffwhite: '/badges/lanyard-mulearn-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-mulearn-dark.webp?v=10',
  },
  {
    id: 'mulearn-foundation',
    tabLabel: 'MULEARN FOUNDATION',
    name: 'MuLearn Foundation',
    badgeFront: '/Id/mulearn_foundation_card.webp',
    strapImageOffwhite: '/badges/lanyard-mulearn-foundation-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-mulearn-foundation-dark.webp?v=10',
  },
  {
    id: 'purple',
    tabLabel: 'THE PURPLE MOVEMENT',
    name: 'The Purple Movement',
    badgeFront: '/Id/purple_card.webp',
    strapImageOffwhite: '/badges/lanyard-purple-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-purple-dark.webp?v=10',
  },
  {
    id: 'ieee-embs',
    tabLabel: 'IEEE EMBS PUNE',
    name: 'IEEE EMBS Pune Chapter',
    badgeFront: '/Id/ieee_embs_card.webp',
    strapImageOffwhite: '/badges/lanyard-ieee-embs-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-ieee-embs-dark.webp?v=10',
  },
  {
    id: 'tinkerhub',
    tabLabel: 'TINKERHUB SBCE',
    name: 'TinkerHub SBCE',
    badgeFront: '/Id/tinkerhub_card.webp',
    strapImageOffwhite: '/badges/lanyard-tinkerhub-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-tinkerhub-dark.webp?v=10',
  },
  {
    id: 'ksum',
    tabLabel: 'KSUM X IEDC',
    name: 'Huddle Global 2025',
    badgeFront: '/Id/ksum_card.webp',
    strapImageOffwhite: '/badges/lanyard-ksum-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-ksum-dark.webp?v=10',
  },
  {
    id: 'sbce',
    tabLabel: 'SBCE',
    name: 'HACKBELLS 3.0 Hackathon',
    badgeFront: '/Id/hackbells_card.webp',
    strapImageOffwhite: '/badges/lanyard-hackbells-offwhite.webp?v=10',
    strapImageDark: '/badges/lanyard-hackbells-dark.webp?v=10',
  },
];

export const experienceRoles: ExperienceRole[] = [
  // IEEE SB SBCE — Current & Past
  {
    id: 'ieee-mdc',
    orgId: 'ieee',
    title: 'Development Coordinator',
    type: 'role',
    status: 'current',
    startDate: { year: 2025, month: 6 },
    description:
      'Direct membership lifecycle operations and cross-functional event committees across the student branch. Coordinate multi-tier technical programs, developer workshops, and department initiatives.',
    skills: ['Program Coordination', 'Operations', 'Leadership'],
    verified: false,
    verificationNote: 'Confirm exact start month and active term dates against LinkedIn.',
  },
  {
    id: 'ieee-subexecom',
    orgId: 'ieee',
    title: 'Program Coordination Team',
    type: 'role',
    status: 'past',
    description:
      'Collaborated on the IEEE Program Coordination Team, supporting multi-tier technical programs, developer workshops, and driving campus tech engagement.',
    skills: ['Program Coordination', 'Operations', 'Campus Tech'],
    verified: false,
    verificationNote: 'Official title and date range pending LinkedIn confirmation.',
  },

  // MuLearn SBC — Current & Past
  {
    id: 'mulearn-sbc-ta',
    orgId: 'mulearn-sbc',
    title: 'Technical Associate',
    type: 'role',
    status: 'current',
    startDate: { year: 2025, month: 8 },
    description:
      'Lead technical development pipelines and mentor peers campus-wide across Sree Buddha College of Engineering, lifting technical literacy and community engagement.',
    skills: ['Figma', 'UI/UX Design', 'Technical Pipelines'],
    verified: false,
    verificationNote: 'Confirm exact start month and current status against LinkedIn.',
  },
  {
    id: 'mulearn-sbc-uiux',
    orgId: 'mulearn-sbc',
    title: 'UI/UX IG Lead SBC',
    type: 'role',
    status: 'past',
    description:
      'Organized multiple UI/UX and front-end prototyping bootcamps in Figma, lifting technical literacy and engagement. Crafted intuitive digital experiences and led user-centered design initiatives.',
    skills: ['Figma', 'UI/UX Design', 'Bootcamps'],
    verified: false,
    verificationNote: 'Official title and date range pending LinkedIn confirmation.',
  },

  // MuLearn Foundation
  {
    id: 'mulearn-foundation-core',
    orgId: 'mulearn-foundation',
    title: 'UI/UX Core Team Member',
    type: 'role',
    status: 'current',
    startDate: { year: 2023, month: 6 },
    description:
      'Part of the UI/UX Core Team, designing intuitive digital platforms, prototypes, and scalable design systems. Conduct UX reviews and facilitate design workshops across statewide community chapters, fostering peer learning and creative problem-solving since June 2023.',
    skills: ['Figma', 'UX Design (UED)', 'Core Team'],
    verified: false,
    verificationNote: 'Retained from existing repo; confirm designation, start date, and current status on LinkedIn.',
  },

  // The Purple Movement
  {
    id: 'purple-uiux',
    orgId: 'purple',
    title: 'UI/UX Developer',
    type: 'role',
    status: 'current',
    startDate: { year: 2025, month: 8 },
    description:
      'Designing intuitive user interfaces, design assets, and digital touchpoints for community-driven initiatives. Bridging UI/UX design with front-end prototyping to build engaging digital products while collaborating with creative teams in Thiruvananthapuram to elevate brand identity and digital outreach.',
    skills: ['Figma', 'UI Design', 'Front-End'],
    verified: false,
    verificationNote: 'Confirm official title and current/past status against LinkedIn.',
  },

  // IEEE EMBS Pune Chapter — Internship
  {
    id: 'ieee-embs-intern',
    orgId: 'ieee-embs',
    title: 'Research Intern',
    type: 'internship',
    status: 'past',
    startDate: { year: 2026, month: 5 },
    endDate: { year: 2026, month: 7 },
    description:
      'Researched and built data-driven predictive models for the "Smart Pharmacy" healthcare project. Forecasted medicine demand patterns to prevent stock-outs of life-saving drugs through inventory solutions, and designed and developed front-end analytics dashboards to visualize real-time predictive insights.',
    skills: ['Predictive Analytics', 'Front-End Design', 'Vibe Coding'],
    verified: true,
  },

  // TinkerHub SBCE — Past Role
  {
    id: 'tinkerhub-tech',
    orgId: 'tinkerhub',
    title: 'Tech Team Member',
    type: 'role',
    status: 'past',
    startDate: { year: 2025, month: 9 },
    endDate: { year: 2026, month: 1 },
    description:
      'Core member of the TinkerHub SBCE Tech Team driving open maker culture and student developer initiatives. Crafted UI designs and interactive mockups in Figma for campus workshops and coding sprints, and mentored peers at Sree Buddha College of Engineering Pattoor on modern web tooling and UI design.',
    skills: ['Figma', 'UI Design', 'Community'],
    verified: false,
    verificationNote: 'Confirm official designation and exact dates against LinkedIn.',
  },

  // KSUM x IEDC — Volunteering (Huddle Global 2025)
  {
    id: 'ksum-huddle-2025',
    orgId: 'ksum',
    title: 'Volunteer',
    type: 'volunteering',
    status: 'past',
    startDate: { year: 2025, month: 12 },
    endDate: { year: 2025, month: 12 },
    description:
      'Volunteered at Huddle Global 2025, assisting with event coordination and execution. Networked with startup founders, entrepreneurs, and technology leaders across Kerala, gaining insights into innovation, entrepreneurship, and community building.',
    skills: ['Networking', 'Managing', 'Leadership'],
    verified: true,
  },

  // SBCE — Volunteering (HACKBELLS 3.0)
  {
    id: 'sbce-hackbells',
    orgId: 'sbce',
    title: 'Volunteer',
    type: 'volunteering',
    status: 'past',
    startDate: { year: 2026, month: 2 },
    endDate: { year: 2026, month: 2 },
    description:
      'Volunteered to coordinate the 24-hour regional student hackathon at Sree Buddha College of Engineering. Connected with developers, designers, and tech enthusiasts while gaining practical exposure to event management, technical support, and community engagement.',
    skills: ['Event Coordination', 'Leadership', 'Team Work'],
    verified: true,
  },
];

export function getRolesForFilter(filter: ExperienceFilter): ExperienceRole[] {
  if (filter === 'internship') {
    return experienceRoles.filter((r) => r.type === 'internship');
  }
  if (filter === 'current') {
    return experienceRoles.filter((r) => r.status === 'current' && r.type !== 'internship');
  }
  return experienceRoles.filter((r) => r.status === 'past' && r.type !== 'internship');
}
