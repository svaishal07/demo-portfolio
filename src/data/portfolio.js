export const PORTFOLIO_DATA = {
  name: 'Vaishal Sekar S',
  monogram: 'VS',
  role: 'Software Engineer & Product Designer',
  availability: 'Available for select projects',
  headline: 'Building crisp, resilient interfaces for the modern web.',
  bio: 'I specialize in React, TypeScript, and design systems—turning complex product ideas into fast, accessible, and thoughtfully crafted software.',
  location: 'San Francisco, CA',
  email: 'hello@vaishalsekar.dev',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    x: 'https://x.com',
  },
  projects: [
    {
      id: 'pulse-analytics',
      title: 'Pulse Analytics',
      category: 'Web Apps',
      year: '2026',
      description:
        'Real-time product telemetry dashboard with sub-second query filtering, custom chart primitives, and keyboard-first navigation.',
      tags: ['React', 'TypeScript', 'WebSockets', 'D3'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'monolith-ui',
      title: 'Monolith UI',
      category: 'Tools',
      year: '2025',
      description:
        'Zero-runtime accessible component library built with CSS variables and WAI-ARIA primitives, weighing under 12 kB gzipped.',
      tags: ['React', 'CSS Modules', 'A11y', 'Vite'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'ledger-flow',
      title: 'LedgerFlow',
      category: 'Web Apps',
      year: '2025',
      description:
        'Minimalist invoicing and cash-flow tracker for independent studios with automated PDF generation and multi-currency support.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'clip-palette',
      title: 'ClipPalette',
      category: 'Tools',
      year: '2024',
      description:
        'Command-palette color contrast auditor and token exporter for design engineers working across Figma and Tailwind.',
      tags: ['React', 'Color Science', 'CLI'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
  ],
  experience: [
    {
      role: 'Senior Frontend Engineer',
      company: 'Linearity Labs',
      period: '2024 — Present',
      summary:
        'Led the core web studio architecture, cutting initial bundle size by 38% and shipping a unified design system across four products.',
    },
    {
      role: 'Frontend Engineer',
      company: 'Vanguard Cloud',
      period: '2022 — 2024',
      summary:
        'Built real-time observability views and interactive log explorers handling 50k+ streaming events per second.',
    },
    {
      role: 'UI Engineer',
      company: 'Studio North',
      period: '2020 — 2022',
      summary:
        'Partnered with early-stage founders to ship high-craft marketing sites, interactive prototypes, and customer portals.',
    },
  ],
  skills: [
    {
      group: 'Frontend',
      items: ['React', 'TypeScript', 'Next.js', 'CSS / Tailwind', 'Motion'],
    },
    {
      group: 'Backend & Data',
      items: ['Node.js', 'PostgreSQL', 'REST & GraphQL', 'Redis'],
    },
    {
      group: 'Craft & Tooling',
      items: ['Design Systems', 'Accessibility', 'Vite', 'Figma', 'Testing'],
    },
  ],
};

