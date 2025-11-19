export type Project = {
  id: string;
  name: string;
  client: string;
  status: 'In Progress' | 'Completed' | 'On Hold' | 'Planning';
  progress: number;
  lead: {
    name: string;
    initials: string;
    avatarUrl: string;
  };
  dueDate: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  estimatedCost: number;
  imageId: string;
};

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  initials: string;
  avatarUrl: string;
};

export const projects: Project[] = [
  {
    id: 'PROJ-001',
    name: 'Downtown Office Renovation',
    client: 'Innovate Corp.',
    status: 'In Progress',
    progress: 65,
    lead: {
      name: 'Alex Johnson',
      initials: 'AJ',
      avatarUrl: 'https://picsum.photos/seed/101/40/40',
    },
    dueDate: '2024-08-15',
  },
  {
    id: 'PROJ-002',
    name: 'Greenfield Residential Complex',
    client: 'Oasis Properties',
    status: 'Planning',
    progress: 10,
    lead: {
      name: 'Maria Garcia',
      initials: 'MG',
      avatarUrl: 'https://picsum.photos/seed/102/40/40',
    },
    dueDate: '2025-05-20',
  },
  {
    id: 'PROJ-003',
    name: 'Coastal Bridge Repair',
    client: 'City Transportation Dept.',
    status: 'In Progress',
    progress: 80,
    lead: {
      name: 'David Chen',
      initials: 'DC',
      avatarUrl: 'https://picsum.photos/seed/103/40/40',
    },
    dueDate: '2024-06-30',
  },
  {
    id: 'PROJ-004',
    name: 'Suburban Shopping Mall',
    client: 'Retail Ventures LLC',
    status: 'Completed',
    progress: 100,
    lead: {
      name: 'Alex Johnson',
      initials: 'AJ',
      avatarUrl: 'https://picsum.photos/seed/101/40/40',
    },
    dueDate: '2024-01-10',
  },
  {
    id: 'PROJ-005',
    name: 'Historic Theater Restoration',
    client: 'Preservation Society',
    status: 'On Hold',
    progress: 40,
    lead: {
      name: 'Maria Garcia',
      initials: 'MG',
      avatarUrl: 'https://picsum.photos/seed/102/40/40',
    },
    dueDate: '2024-09-01',
  },
];

export const services: Service[] = [
  {
    id: 'SVC-01',
    name: 'General Contracting',
    description:
      'Overall management of your construction project from start to finish, ensuring quality and timeliness.',
    estimatedCost: 250000,
    imageId: 'img-contracting',
  },
  {
    id: 'SVC-02',
    name: 'MEP Engineering',
    description:
      'Expert mechanical, electrical, and plumbing solutions for complex building systems.',
    estimatedCost: 120000,
    imageId: 'img-mep',
  },
  {
    id: 'SVC-03',
    name: 'Concrete & Masonry',
    description:
      'High-quality foundation, structural, and decorative concrete and masonry work.',
    estimatedCost: 85000,
    imageId: 'img-concrete',
  },
  {
    id: 'SVC-04',
    name: 'Interior Fit-Out',
    description:
      'Transforming interior spaces with high-quality finishing, fixtures, and furnishings.',
    estimatedCost: 150000,
    imageId: 'img-interior',
  },
  {
    id: 'SVC-05',
    name: 'Structural Steel',
    description:
      'Fabrication and erection of steel structures for buildings and industrial facilities.',
    estimatedCost: 320000,
    imageId: 'img-steel',
  },
  {
    id: 'SVC-06',
    name: 'Site Preparation',
    description:
      'Comprehensive site clearing, excavation, grading, and utility installation services.',
    estimatedCost: 75000,
    imageId: 'img-siteprep',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Alex Johnson',
    role: 'Senior Project Manager',
    initials: 'AJ',
    avatarUrl: 'https://picsum.photos/seed/101/40/40',
  },
  {
    id: 2,
    name: 'Maria Garcia',
    role: 'Lead Architect',
    initials: 'MG',
    avatarUrl: 'https://picsum.photos/seed/102/40/40',
  },
  {
    id: 3,
    name: 'David Chen',
    role: 'Site Superintendent',
    initials: 'DC',
    avatarUrl: 'https://picsum.photos/seed/103/40/40',
  },
];
