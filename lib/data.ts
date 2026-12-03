export interface ExpertiseItem {
  label: string;
  href: string;
}

export interface VerticalItem {
  index: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  capabilities?: string[];
  ctaLabel: string;
  href: string;
}

export interface MetricItem {
  value: string;
  unit?: string;
  label: string;
}

export interface ValuePillar {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: "compass" | "drafting" | "package" | "factory" | "wrench";
}

export type ProjectTrack = "Geotrix Executed" | "Team Track Record";

export interface ProjectItem {
  id: string;
  name: string;
  location?: string;
  completion?: string;
  area?: string;
  system?: string;
  image: string;
  track: ProjectTrack;
  badge: "Geotrix Project" | "Team Reference";
}

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Expertise", href: "#expertise", hasDropdown: true },
  { label: "Projects", href: "#projects" },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Contact", href: "#contact" },
] as const;

export const EXPERTISE_DROPDOWN: ExpertiseItem[] = [
  { label: "Building Facades", href: "#expertise-facades" },
  { label: "Fenestration", href: "#expertise-facades" },
  { label: "Architectural Precast", href: "#expertise-precast" },
  { label: "Engineering Outsourcing", href: "#expertise-engineering" },
];

export const BUSINESS_VERTICALS: VerticalItem[] = [
  {
    index: "01",
    title: "BUILDING FACADES",
    summary:
      "Comprehensive facade and fenestration solutions covering architectural design assistance, engineering, fabrication, and installation to international standards.",
    image: "/images/vertical-facades.jpg",
    imageAlt: "Unitised glass curtain wall facade engineered by Geotrix",
    capabilities: [
      "Curtain wall systems",
      "Unitised facades",
      "Stick-built systems",
      "Skylights and canopies",
      "Free-form facades",
      "External cladding",
    ],
    ctaLabel: "Explore Building Facades",
    href: "#projects",
  },
  {
    index: "02",
    title: "ARCHITECTURAL PRECAST",
    summary:
      "Durable precast facade systems engineered for structural strength, dimensional consistency, and accelerated construction across bespoke architectural envelopes.",
    image: "/images/vertical-precast.jpg",
    imageAlt: "Contemporary architectural precast and louver facade",
    capabilities: [
      "UHPC",
      "GFRG",
      "GFRS",
      "Unitised GFRC facades",
      "Architectural theme works",
      "External pavers",
    ],
    ctaLabel: "Explore Precast Solutions",
    href: "#projects",
  },
  {
    index: "03",
    title: "ENGINEERING OUTSOURCING",
    summary:
      "Specialized facade engineering and technical design support built on decades of industry exposure, transforming complex architectural concepts into buildable, internationally compliant envelope systems.",
    image: "/images/vertical-engineering.jpg",
    imageAlt: "Commercial glass curtain wall building envelope",
    ctaLabel: "Explore Engineering Outsourcing",
    href: "#process",
  },
];

export const KEY_METRICS: MetricItem[] = [
  { value: "70+", label: "Projects Executed" },
  { value: "5.69", unit: "Lakh m²", label: "Facade Area Delivered" },
  { value: "0.30", unit: "Lakh m²", label: "Order Book Under Execution" },
  { value: "2011", label: "Established" },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    title: "Bespoke Product Portfolio",
    description:
      "Customized, innovation-led facade solutions tailored to each project's architectural and performance brief.",
  },
  {
    title: "Design-to-Delivery Capabilities",
    description:
      "End-to-end expertise spanning architectural design assistance, engineering, manufacturing, and site execution.",
  },
  {
    title: "Execution Excellence",
    description:
      "Proven track record focused on international quality standards, disciplined timelines, and precision engineering.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "Long-term partnerships built on transparent communication, service quality, and repeat client trust.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Architectural Design Assistance",
    description:
      "Supporting architects with technical expertise to transform design concepts into practical facade solutions.",
    iconName: "compass",
  },
  {
    step: "02",
    title: "Design & Engineering",
    description:
      "End-to-end facade solutions from concept development through structural detailing and final construction.",
    iconName: "drafting",
  },
  {
    step: "03",
    title: "Procurement",
    description:
      "Efficient coordination of design and procurement to ensure certified materials and timely execution.",
    iconName: "package",
  },
  {
    step: "04",
    title: "Manufacturing",
    description:
      "Precision fabrication at our Hosur facility using advanced machining, assembly, and quality control.",
    iconName: "factory",
  },
  {
    step: "05",
    title: "Installation & Maintenance",
    description:
      "Disciplined site installation and reliable post-completion maintenance for long-lasting facade performance.",
    iconName: "wrench",
  },
];

export const SPOTLIGHT_PROJECT = {
  name: "Bangalore International Airport – Terminal 2",
  location: "Bengaluru, India",
  area: "103K m²",
  system: "Unitised and stick-built hybrid system",
  status: "Completed",
  image: "/images/project-bial-t2.jpg",
  imageAlt: "Bangalore International Airport Terminal 2 architectural facade",
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "prestige-tech-cloud",
    name: "Prestige Tech Cloud",
    location: "Bengaluru",
    completion: "Jan 2024",
    image: "/images/project-prestige-tech-cloud.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "capital-twin-peak",
    name: "Capital Twin Peak",
    location: "Colombo",
    completion: "Mar 2023",
    area: "45K m²",
    system: "Unitised windows & curtain wall",
    image: "/images/project-capital-twin-peak.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "zoho",
    name: "Zoho",
    completion: "Mar 2026",
    system: "Unitised system (1.6 Ton panel)",
    image: "/images/project-zoho.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "dr-agarwals",
    name: "Dr. Agarwals",
    completion: "Jun 2025",
    system: "Granite facade dry cladding",
    image: "/images/project-dr-agarwals.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "conrad-bangalore",
    name: "Conrad Bangalore",
    location: "Bengaluru",
    completion: "Mar 2018",
    image: "/images/project-conrad-bangalore.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "sheraton-bangalore",
    name: "Sheraton Bangalore",
    location: "Bengaluru",
    completion: "Mar 2016",
    image: "/images/project-sheraton-bangalore.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "ford-chennai",
    name: "Ford Chennai",
    location: "Chennai",
    completion: "Mar 2019",
    image: "/images/project-ford-chennai.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "trade-tower-bangalore",
    name: "Trade Tower Bangalore",
    location: "Bengaluru",
    completion: "Mar 2017",
    image: "/images/project-trade-tower.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "netapp-bangalore",
    name: "NetApp Bangalore",
    location: "Bengaluru",
    completion: "Mar 2017",
    image: "/images/project-netapp-bangalore.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "cts-chennai",
    name: "CTS Chennai",
    location: "Chennai",
    completion: "Mar 2015",
    image: "/images/project-cts-chennai.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "prestige-metropolitan",
    name: "Prestige Metropolitan",
    completion: "Mar 2023",
    image: "/images/project-prestige-tech-cloud.jpg",
    track: "Geotrix Executed",
    badge: "Geotrix Project",
  },
  {
    id: "prestige-polygon",
    name: "Prestige Polygon",
    location: "Chennai",
    completion: "Mar 2011 (Permasteelisa Track Record)",
    image: "/images/about-facade.jpg",
    track: "Team Track Record",
    badge: "Team Reference",
  },
];

export const MANUFACTURING_CAPABILITIES = [
  "Machining",
  "Panel assembly",
  "Sheet metal works",
  "Steel fabrication",
  "Bracket fabrication",
  "Storage and material handling",
  "Packing and dispatch",
  "Quality control capabilities",
] as const;

export const CORPORATE_CONTACT = {
  company: "GEOTRIX PRIVATE LIMITED",
  family: "A HRS Aluglaze Family",
  headOffice: {
    label: "Head Office",
    address:
      "6th Floor Office, 601 W-1, New York Timber Street, Opp. P.S.P House, B/h. S.G. Highway, Ambli, Ahmedabad, Gujarat 380058, India",
    phone: "+91 79 26306595",
  },
  facility: {
    label: "Manufacturing Facility",
    address:
      "85/2A & 85/2B, Eluvapalli Village, Hosur Bagalur Main Road, NH 207, Hosur – 635103, Tamil Nadu, India",
    phone: "+91 4344 248700",
  },
  singapore: {
    label: "Singapore Office",
    name: "Geotrix Pte Ltd.",
    address: "209, New Changi Road, #03-631, Singapore 460209",
  },
} as const;
