import { NavItem, ContentMap, ServiceData } from './types';

// Navigation Structure
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    children: [
      { label: 'About Zyron', path: '/about/zyron' },
      { label: 'Vision & Mission', path: '/about/vision' },
      { label: 'Our Expertise', path: '/about/expertise' },
    ],
  },
  {
    label: 'Services',
    children: [
      { label: 'Design Services', path: '/services/design' },
      { label: 'FPGA & Emulation', path: '/services/fpga' },
      { label: 'Training Services', path: '/services/training' },
      { label: 'Strategy Planning', path: '/services/strategy' },
    ],
  },
  {
    label: 'Features',
    children: [
      { label: 'In-Depth Understanding', path: '/features/understanding' },
      { label: 'Reusability', path: '/features/reusability' },
      { label: 'Advanced Methodologies', path: '/features/methodologies' },
    ],
  },
  { label: 'Contact', path: '/contact' },
];

// Content Database
export const PAGE_CONTENT: ContentMap = {
  // ABOUT SECTION
  '/about/zyron': {
    title: 'About Zyron',
    subtitle: 'Pioneering Semiconductor Excellence',
    heroImage: 'https://picsum.photos/seed/zyronhero/1920/600',
    sections: [
      {
        title: 'Who We Are',
        content: 'Zyron Semiconductors is a premier private limited company dedicated to delivering cutting-edge semiconductor solutions. We bridge the gap between complex silicon challenges and innovative functional reality. Our team comprises industry veterans with decades of experience in VLSI, FPGA, and Embedded Systems.',
        image: 'https://picsum.photos/seed/team/800/600',
        type: 'standard'
      },
      {
        title: 'Our Journey',
        content: 'Founded with a passion for precision, Zyron has grown from a boutique design house to a full-scale verification and implementation partner for global tech giants.',
        type: 'timeline',
        listItems: [
          '2018: Founded in Bangalore',
          '2020: Expanded to FPGA Prototyping',
          '2022: Partnered with Global Tier-1 OEMs',
          '2024: Launched Advanced AI Chip Design Unit'
        ]
      }
    ]
  },
  '/about/vision': {
    title: 'Vision & Mission',
    subtitle: 'Guiding Principles for a Digital Future',
    heroImage: 'https://picsum.photos/seed/vision/1920/600',
    sections: [
      {
        title: 'Our Vision',
        content: 'To be the global benchmark in semiconductor design services, empowering the world through efficient, scalable, and intelligent silicon solutions.',
        image: 'https://picsum.photos/seed/eye/800/600',
        reverse: true,
      },
      {
        title: 'Our Mission',
        content: 'We are committed to accelerating client innovation by providing error-free, high-performance chip designs through rigorous verification and advanced methodologies.',
        image: 'https://picsum.photos/seed/mission/800/600',
      }
    ]
  },
  '/about/expertise': {
    title: 'Our Expertise',
    subtitle: 'Mastery in Silicon Engineering',
    heroImage: 'https://picsum.photos/seed/expert/1920/600',
    sections: [
      {
        title: 'Core Competencies',
        content: 'We specialize in the end-to-end design flow. From architectural definition to physical implementation, our expertise covers the entire spectrum.',
        type: 'grid',
        listItems: [
          'SoC Verification (UVM/SystemVerilog)',
          'RTL Design & Integration',
          'Low Power Design',
          'Analog & Mixed Signal Layout'
        ]
      }
    ]
  },

  // SERVICES SECTION
  '/services/design': {
    title: 'Design Services',
    subtitle: 'Concept to Silicon',
    heroImage: 'https://picsum.photos/seed/design/1920/600',
    sections: [
      {
        title: 'ASIC & SoC Design',
        content: 'Our design services cover the complete lifecycle. We handle complex IP integration, clock domain crossing (CDC) analysis, and linting to ensure a clean netlist handover.',
        image: 'https://picsum.photos/seed/asic/800/600',
      }
    ]
  },
  '/services/fpga': {
    title: 'FPGA & Emulation',
    subtitle: 'Rapid Prototyping & Verification',
    heroImage: 'https://picsum.photos/seed/fpga/1920/600',
    sections: [
      {
        title: 'Emulation Services',
        content: 'Accelerate your firmware development with our FPGA-based emulation platforms. We support Xilinx and Intel FPGA workflows for pre-silicon validation.',
        image: 'https://picsum.photos/seed/circuit/800/600',
        reverse: true
      }
    ]
  },
  '/services/training': {
    title: 'Training Services',
    subtitle: 'Empowering the Next Gen Engineers',
    heroImage: 'https://picsum.photos/seed/train/1920/600',
    sections: [
      {
        title: 'Corporate & Individual Training',
        content: 'We offer specialized courses in SystemVerilog, UVM, and Python scripting for Verification. Our labs are equipped with industry-standard tools.',
        image: 'https://picsum.photos/seed/classroom/800/600',
      }
    ]
  },
  '/services/strategy': {
    title: 'Strategy Planning',
    subtitle: 'Consulting for Chip Success',
    heroImage: 'https://picsum.photos/seed/strategy/1920/600',
    sections: [
      {
        title: 'Roadmap Development',
        content: 'We help startups and enterprises define their silicon roadmap, balancing performance, power, and area (PPA) trade-offs effectively.',
        image: 'https://picsum.photos/seed/chess/800/600',
        reverse: true
      }
    ]
  },

  // FEATURES SECTION
  '/features/understanding': {
    title: 'In-Depth Understanding',
    subtitle: 'Deep Dive into Protocols',
    heroImage: 'https://picsum.photos/seed/deep/1920/600',
    sections: [
      {
        title: 'Protocol Expertise',
        content: 'Our team possesses profound knowledge of standard interface protocols including PCIe Gen5/6, USB4, DDR5, and AXI/AHB interconnects.',
        image: 'https://picsum.photos/seed/chips/800/600',
      }
    ]
  },
  '/features/reusability': {
    title: 'Reusability',
    subtitle: 'Modular VIPs and Environments',
    heroImage: 'https://picsum.photos/seed/reuse/1920/600',
    sections: [
      {
        title: 'Plug-and-Play Verification',
        content: 'We build highly reusable Verification IPs (VIPs) that can be ported across different projects, saving up to 40% of verification time.',
        image: 'https://picsum.photos/seed/lego/800/600',
        reverse: true
      }
    ]
  },
  '/features/methodologies': {
    title: 'Advanced Methodologies',
    subtitle: 'Beyond Standard Flows',
    heroImage: 'https://picsum.photos/seed/method/1920/600',
    sections: [
      {
        title: 'Formal & Static Verification',
        content: 'We employ Formal Verification techniques to catch corner-case bugs that simulation often misses. Our methodology includes extensive coverage-driven closure.',
        image: 'https://picsum.photos/seed/math/800/600',
      }
    ]
  },
};

// Home Page specific data
export const HOME_SERVICES: ServiceData[] = [
  {
    id: 's1',
    title: 'ASIC Design',
    description: 'Comprehensive RTL to GDSII flow for next-gen SoCs.',
    iconName: 'Cpu',
    image: 'https://picsum.photos/seed/asic1/400/300',
  },
  {
    id: 's2',
    title: 'FPGA Prototyping',
    description: 'Accelerated verification using high-end FPGA platforms.',
    iconName: 'Layers',
    image: 'https://picsum.photos/seed/fpga1/400/300',
  },
  {
    id: 's3',
    title: 'Verification',
    description: 'Zero-bug silicon mission with advanced UVM methodologies.',
    iconName: 'CheckCircle',
    image: 'https://picsum.photos/seed/verify1/400/300',
  },
  {
    id: 's4',
    title: 'Physical Design',
    description: 'Optimizing Power, Performance, and Area (PPA) for layout.',
    iconName: 'Zap',
    image: 'https://picsum.photos/seed/phys1/400/300',
  },
];