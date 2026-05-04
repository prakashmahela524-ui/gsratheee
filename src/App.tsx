/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import ScrollExpandMedia from './components/ui/scroll-expansion-hero';
import { HeroSection } from './components/ui/feature-carousel';

// Lightweight motion replacements keep the same JSX API while avoiding the heavy
// framer-motion runtime on page load. Motion-only props are stripped before render.
const stripMotionProps = ({
  initial,
  animate,
  exit,
  transition,
  variants,
  whileHover,
  whileTap,
  whileInView,
  viewport,
  layout,
  layoutId,
  ...props
}: any) => props;

const motion = {
  div: (props: any) => <div {...stripMotionProps(props)} />,
  img: (props: any) => <img {...stripMotionProps(props)} />,
  aside: (props: any) => <aside {...stripMotionProps(props)} />,
  section: (props: any) => <section {...stripMotionProps(props)} />,
  h2: (props: any) => <h2 {...stripMotionProps(props)} />,
};

function AnimatePresence({ children }: any) {
  return <>{children}</>;
}

/**
 * Capt. G.S. Rathee Portfolio
 * Layout inspired by the shared Waypoint travel reference:
 * - rounded cinematic hero
 * - ivory white page
 * - teal / aqua / deep-green luxury palette
 * - glossy cards with abstract layouts only
 * - no image cards used anywhere
 */

type DetailKey =
  | 'aviation'
  | 'governance'
  | 'diplomacy'
  | 'policy'
  | 'innovation'
  | 'leadership'
  | 'khadc'
  | 'bckic'
  | 'writing'
  | 'portfolio'
  | 'conversation';

type DetailContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: string;
  gradient: string;
  sections: Array<{
    heading: string;
    body: string;
    points?: string[];
  }>;
};

type ExpertiseCard = {
  key: DetailKey;
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  gradient: string;
};

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Writing', href: '#writing' },
];

const details: Record<DetailKey, DetailContent> = {
  aviation: {
    eyebrow: 'Aviation · DGCA · ICAO · FAA',
    title: 'Aviation Safety & Civil Aviation Leadership',
    subtitle: "Serving India's skies with precision, compliance, and operational discipline.",
    accent: '#0b8f92',
    gradient: 'linear-gradient(135deg, #0b8f92 0%, #063a4d 100%)',
    sections: [
      {
        heading: 'The Role',
        body:
          "Capt. G.S. Rathee has served extensively within India's civil aviation ecosystem, working across safety, compliance, audit preparedness, and regulatory coordination.",
        points: ['DGCA aviation safety exposure', 'ICAO and FAA audit preparedness', 'National aviation safety coordination'],
      },
      {
        heading: 'Operational Depth',
        body:
          'His experience connects professional aviation discipline with public institutional leadership, creating a rare blend of technical clarity, risk awareness, and governance maturity.',
      },
      {
        heading: 'Global Compliance Mindset',
        body:
          'The aviation domain strengthened his ability to work with standards, systems, accountability, and high-pressure decision making — qualities that carry across his governance and advisory roles.',
      },
    ],
  },
  governance: {
    eyebrow: 'Governance · Public Policy · Northeast India',
    title: 'Public Governance & Policy Architecture',
    subtitle: 'Translating institutional responsibilities into practical impact for communities.',
    accent: '#2d6a4f',
    gradient: 'linear-gradient(135deg, #2d6a4f 0%, #122c25 100%)',
    sections: [
      {
        heading: 'Administrative Leadership',
        body:
          'His governance journey spans advisory and representative roles connected to public institutions, autonomous councils, development planning, and regional empowerment.',
        points: ['Governance advisory', 'Autonomous council coordination', 'Development planning'],
      },
      {
        heading: 'Northeast Focus',
        body:
          'His work in the Northeast reflects a balance between cultural respect, constitutional frameworks, development needs, and modern administrative systems.',
      },
      {
        heading: 'Service Philosophy',
        body:
          'The central theme of his work is purposeful leadership — institutions must serve people, protect dignity, and create measurable public value.',
      },
    ],
  },
  diplomacy: {
    eyebrow: 'Diplomacy · Global Partnerships · FDI',
    title: 'Global Partnerships & International Relations',
    subtitle: 'Building bridges between India and the world through dialogue and strategy.',
    accent: '#d36b48',
    gradient: 'linear-gradient(135deg, #e98963 0%, #9e3f23 100%)',
    sections: [
      {
        heading: 'International Exposure',
        body:
          'With engagements across multiple countries, Capt. Rathee brings a global perspective to governance, investment promotion, institutional partnerships, and cross-border dialogue.',
        points: ['30+ nation exposure', 'Strategic partnerships', 'Economic diplomacy'],
      },
      {
        heading: 'Partnership Building',
        body:
          'His diplomacy approach is rooted in practical outcomes: connecting institutions, enabling conversations, and supporting long-term collaboration.',
      },
      {
        heading: 'India-first Global Vision',
        body:
          'He positions India as a credible partner for innovation, public leadership, governance reform, aviation safety, and sustainable development.',
      },
    ],
  },
  policy: {
    eyebrow: 'Policy · Strategic Advisory · PM-STIAC',
    title: 'Policy Design & Strategic Advisory',
    subtitle: 'Where governance, science, innovation, and human purpose meet.',
    accent: '#7c5cdb',
    gradient: 'linear-gradient(135deg, #8b6df1 0%, #33215d 100%)',
    sections: [
      {
        heading: 'Knowledge-driven Advisory',
        body:
          'His advisory work connects research ecosystems, government vision, implementation partners, and institutional strategy.',
        points: ['Innovation clusters', 'Government advisory', 'Institution building'],
      },
      {
        heading: 'Strategic Thinking',
        body:
          'He approaches policy as a design challenge: define the need, map the institution, build the operating model, and measure long-term outcomes.',
      },
      {
        heading: 'Institutional Value',
        body:
          'The work is designed to help public and private stakeholders collaborate with stronger clarity, speed, and accountability.',
      },
    ],
  },
  innovation: {
    eyebrow: 'Technology · Robotics · Innovation',
    title: 'Technology, Engineering & Innovation Leadership',
    subtitle: 'A technical foundation applied to public systems and future-ready institutions.',
    accent: '#2776d2',
    gradient: 'linear-gradient(135deg, #42a5f5 0%, #123b76 100%)',
    sections: [
      {
        heading: 'Engineering Foundation',
        body:
          'His engineering and technology background enables a systems-thinking approach to governance, safety, innovation, and large-scale institutional design.',
        points: ['Mechanical engineering exposure', 'Robotics specialization', 'Systems thinking'],
      },
      {
        heading: 'Business + Technology',
        body:
          'Blending technical understanding with management and international business creates a practical lens for partnerships, policy, and innovation growth.',
      },
      {
        heading: 'Future Readiness',
        body:
          'His work supports modern governance that can adapt to new technologies, new expectations, and new models of citizen service.',
      },
    ],
  },
  leadership: {
    eyebrow: 'Leadership · Public Voice · Service',
    title: 'Thought Leadership & Public Discourse',
    subtitle: 'Shaping narratives around governance, geopolitics, service, and national purpose.',
    accent: '#c45888',
    gradient: 'linear-gradient(135deg, #e879b2 0%, #7b1d49 100%)',
    sections: [
      {
        heading: 'Public Perspective',
        body:
          'Capt. Rathee communicates ideas around leadership, governance, aviation, and public service with a focus on clarity and human impact.',
        points: ['Public discourse', 'Policy writing', 'Leadership mentoring'],
      },
      {
        heading: 'Values-led Leadership',
        body:
          'His leadership style blends discipline, humility, strategic thought, and commitment to service.',
      },
      {
        heading: 'Impact Narrative',
        body:
          'The portfolio positions him as a multi-domain leader whose credibility comes from lived experience across institutions, regions, and sectors.',
      },
    ],
  },
  khadc: {
    eyebrow: 'Current Role · Meghalaya · KHADC',
    title: 'Adviser, Khasi Hills Autonomous Council',
    subtitle: 'Strategic guidance for tradition, governance, and development.',
    accent: '#2d6a4f',
    gradient: 'linear-gradient(135deg, #49a078 0%, #12372a 100%)',
    sections: [
      {
        heading: 'The Mandate',
        body:
          'His role involves advisory support connected to governance, planning, institutional coordination, and policy-sensitive development in the Khasi Hills region.',
        points: ['Autonomous council advisory', 'Community-sensitive development', 'Strategic coordination'],
      },
      {
        heading: 'Balanced Development',
        body:
          'The focus is on preserving identity while supporting modern systems, stronger administration, and long-term public benefit.',
      },
    ],
  },
  bckic: {
    eyebrow: 'BCKIC · Innovation Cluster · Advisory',
    title: 'Board Member & Adviser, BCKIC',
    subtitle: 'Connecting science, policy, knowledge, and implementation.',
    accent: '#4c7ed9',
    gradient: 'linear-gradient(135deg, #5aa7ff 0%, #153f7a 100%)',
    sections: [
      {
        heading: 'Innovation Ecosystem',
        body:
          'BCKIC-style institutional work calls for coordination between research, government, industry, and implementation partners.',
        points: ['Knowledge clusters', 'Innovation strategy', 'Institutional partnerships'],
      },
      {
        heading: 'Strategic Value',
        body:
          'The goal is to convert ideas into practical public value through structured advisory, collaboration, and measurable action.',
      },
    ],
  },
  writing: {
    eyebrow: 'Writing · Insights · Public Discourse',
    title: 'Insights & Perspectives',
    subtitle: 'Governance, aviation, diplomacy, and leadership written with clarity.',
    accent: '#0b8f92',
    gradient: 'linear-gradient(135deg, #0b8f92 0%, #0f2433 100%)',
    sections: [
      {
        heading: 'Topics',
        body:
          'The writing section can include articles, speeches, interviews, media mentions, opinion pieces, and short public notes.',
        points: ['Governance reforms', 'Aviation safety', 'International partnerships', 'Leadership reflections'],
      },
      {
        heading: 'Website Use',
        body:
          'Use this area to add future article cards and external links while keeping the design premium, clean, and readable.',
      },
    ],
  },

  portfolio: {
    eyebrow: 'Portfolio · Overview · Navigation',
    title: 'Complete Portfolio Overview',
    subtitle: "A guided overview of Capt. G.S. Rathee's leadership profile, key sections, and professional narrative.",
    accent: '#0b8f92',
    gradient: 'linear-gradient(135deg, #0b8f92 0%, #123b76 52%, #33215d 100%)',
    sections: [
      {
        heading: 'What This Portfolio Covers',
        body:
          'This portfolio presents Capt. G.S. Rathee as a multi-domain leader across aviation safety, public governance, strategic policy, innovation advisory, diplomacy, and institutional leadership.',
        points: ['Aviation safety', 'Public governance', 'Strategic diplomacy'],
      },
      {
        heading: 'How to Explore',
        body:
          'Use the website sections to move from a quick executive introduction to detailed authority areas, institutional roles, testimonials, writing notes, and the final connection section.',
        points: ['About profile', 'Core authority', 'Experience timeline'],
      },
      {
        heading: 'Purpose of the Website',
        body:
          'The design is built as a premium professional interface that communicates credibility, leadership depth, and public-service impact without overcrowding the visitor experience.',
      },
    ],
  },
  conversation: {
    eyebrow: 'Connect · Collaboration · Conversation',
    title: 'Start a Meaningful Conversation',
    subtitle: 'Use this section as the starting point for meetings, advisory discussions, media conversations, or institutional collaboration.',
    accent: '#d36b48',
    gradient: 'linear-gradient(135deg, #0f6f72 0%, #0a4f5c 45%, #092f42 100%)',
    sections: [
      {
        heading: 'Professional Enquiries',
        body:
          'This conversation page can be used for official introductions, speaking invitations, advisory discussions, aviation or policy conversations, and institutional collaboration requests.',
        points: ['Speaking invitations', 'Advisory discussions', 'Institutional collaboration'],
      },
      {
        heading: 'Suggested Message',
        body:
          'Introduce the purpose of the conversation, the organization or institution involved, the expected outcome, and the preferred timeline for a response.',
      },
      {
        heading: 'Next Step',
        body:
          'Replace the placeholder email or contact route with the final professional contact details once the website is ready for publication.',
      },
    ],
  },
};

const expertiseCards: ExpertiseCard[] = [
  {
    key: 'aviation',
    eyebrow: '20+ years',
    title: 'Aviation & Safety',
    description: 'Civil aviation safety, regulatory preparedness, audit discipline, and operational leadership.',
    meta: 'DGCA · ICAO · FAA',
    gradient: 'linear-gradient(135deg, #0b8f92 0%, #063a4d 100%)',
  },
  {
    key: 'governance',
    eyebrow: 'public service',
    title: 'Governance',
    description: 'Policy-sensitive governance, institutional coordination, and development planning.',
    meta: 'Delhi · Tripura · Meghalaya',
    gradient: 'linear-gradient(135deg, #2d6a4f 0%, #122c25 100%)',
  },
  {
    key: 'diplomacy',
    eyebrow: '30+ nations',
    title: 'Diplomacy',
    description: 'Strategic partnerships, global engagement, FDI conversations, and soft-power positioning.',
    meta: 'Global relations',
    gradient: 'linear-gradient(135deg, #e98963 0%, #9e3f23 100%)',
  },
];

const moreCards: ExpertiseCard[] = [
  {
    key: 'policy',
    eyebrow: 'strategic advisory',
    title: 'Policy & Advisory',
    description: 'Connecting government vision, institutional design, science, technology, and impact.',
    meta: 'PM-STIAC · BCKIC',
    gradient: 'linear-gradient(135deg, #8b6df1 0%, #33215d 100%)',
  },
  {
    key: 'innovation',
    eyebrow: 'engineering lens',
    title: 'Innovation',
    description: 'Applying systems thinking and robotics-backed technical clarity to institutions.',
    meta: 'Tech · Robotics · Systems',
    gradient: 'linear-gradient(135deg, #42a5f5 0%, #123b76 100%)',
  },
  {
    key: 'leadership',
    eyebrow: 'public voice',
    title: 'Leadership',
    description: 'Values-led leadership, public writing, mentoring, and service-oriented communication.',
    meta: 'Writing · Forums · Media',
    gradient: 'linear-gradient(135deg, #e879b2 0%, #7b1d49 100%)',
  },
];

const experienceCards = [
  {
    key: 'khadc' as DetailKey,
    eyebrow: 'Current Role',
    title: 'Adviser, Khasi Hills Autonomous Council',
    description: 'Strategic support for governance, planning, and development in Meghalaya.',
  },
  {
    key: 'bckic' as DetailKey,
    eyebrow: 'Innovation',
    title: 'Board Member & Adviser, BCKIC',
    description: 'Institutional advisory connecting science, policy, knowledge, and innovation.',
  },
  {
    key: 'governance' as DetailKey,
    eyebrow: 'Northeast India',
    title: 'Tribal Empowerment & Development',
    description: 'Governance support for autonomous regions and inclusive development.',
  },
  {
    key: 'aviation' as DetailKey,
    eyebrow: 'Aviation',
    title: 'Civil Aviation & Safety Systems',
    description: 'Professional aviation experience with safety and compliance exposure.',
  },
];

const writingCards = [
  {
    title: "Governance Reforms and India's Northeast",
    tag: 'Governance · Policy',
    body: 'A practical note on autonomy, local leadership, and institution-led development.',
  },
  {
    title: 'Aviation Safety as a Culture, Not a Checklist',
    tag: 'Aviation · Safety',
    body: 'How audit preparedness and operational discipline define safer national systems.',
  },
  {
    title: 'Strategic Partnerships Across Borders',
    tag: 'Diplomacy · Global',
    body: 'Why long-term institutional bridges matter more than symbolic engagement.',
  },
];

const testimonials = [
  {
    quote:
      'A disciplined and deeply committed leader with the ability to bring people, policy, and institutions together with rare clarity.',
    name: 'Senior Public Official',
    role: 'Governance & Development',
  },
  {
    quote:
      'His leadership combines aviation precision, administrative maturity, and genuine concern for public service.',
    name: 'Institutional Partner',
    role: 'Policy Collaboration',
  },
  {
    quote:
      'A strategic thinker who understands the Northeast, national systems, and global partnerships with equal seriousness.',
    name: 'Development Consultant',
    role: 'Public Affairs',
  },
];

const stats = [
  { value: '20+', label: 'Years of leadership' },
  { value: '30+', label: 'Nations represented' },
  { value: '36K+', label: 'Professional network' },
  { value: '5+', label: 'Key domains' },
];

const aboutCardGradients = [
  'linear-gradient(135deg, #fffaf1 0%, #f3e2c8 52%, #efe8ff 100%)',
  'linear-gradient(135deg, #082a3a 0%, #0d7f88 48%, #48b7c2 100%)',
  'linear-gradient(135deg, #2d163d 0%, #6f4fd8 52%, #c8bbff 100%)',
];

const expertiseAccentGradients = [
  'linear-gradient(135deg, #042833 0%, #087a86 56%, #74d0d4 100%)',
  'linear-gradient(135deg, #102d24 0%, #315f46 56%, #9ecaa8 100%)',
  'linear-gradient(135deg, #472210 0%, #b96e38 56%, #f1c79f 100%)',
  'linear-gradient(135deg, #241143 0%, #5f51c7 56%, #b6a8ff 100%)',
  'linear-gradient(135deg, #0f2750 0%, #225ea4 56%, #83c4ff 100%)',
  'linear-gradient(135deg, #49142e 0%, #a93b76 56%, #ef9fc5 100%)',
];

const experienceGradients = [
  'linear-gradient(135deg, #071e2d 0%, #0b5368 50%, #3f9db2 100%)',
  'linear-gradient(135deg, #231239 0%, #5543ba 50%, #9b8df0 100%)',
  'linear-gradient(135deg, #392212 0%, #9a5b33 50%, #d8a77b 100%)',
  'linear-gradient(135deg, #122a24 0%, #286648 50%, #5aa57f 100%)',
];

const writingGradients = [
  'linear-gradient(135deg, #062535 0%, #0a6e89 52%, #51bcd0 100%)',
  'linear-gradient(135deg, #351d12 0%, #9f5e2b 52%, #cf925d 100%)',
  'linear-gradient(135deg, #1d143f 0%, #5e51be 52%, #8e81e6 100%)',
];

const testimonialGradients = [
  'linear-gradient(135deg, #0a2630 0%, #11606d 54%, #69c0be 100%)',
  'linear-gradient(135deg, #fffbf5 0%, #f2e0c7 46%, #f3f0ff 100%)',
  'linear-gradient(135deg, #1b1636 0%, #4d55a8 54%, #98a0eb 100%)',
];


function AppStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap');
      html { scroll-behavior: smooth; }
      body {
        background: #f7f3ec;
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }
      .anton-title,
      .font-serif {
        font-family: 'Anton', sans-serif !important;
        font-weight: 400 !important;
        letter-spacing: -0.02em;
        text-transform: none;
      }

      /* SMART COLOR-FLOW ONLY ON MARKED TITLES
         Do NOT apply this globally to h1/h2/h3/.anton-title, otherwise normal names,
         card titles, and nav labels disappear when they don't have a background image. */
      .title-flow,
      .title-flow-soft,
      .dark-title-flow {
        background-size: 260% 260% !important;
        color: transparent !important;
        -webkit-text-fill-color: transparent !important;
        -webkit-background-clip: text !important;
        background-clip: text !important;
        animation: titleFlow 7.5s ease-in-out infinite !important;
      }

      /* DARK COLOR FLOW: use on light / ivory / white backgrounds */
      .title-flow {
        background-image: linear-gradient(120deg, #073b40 0%, #0b8f92 22%, #2563eb 44%, #7657d8 64%, #a85b25 82%, #073b40 100%) !important;
        text-shadow: 0 10px 28px rgba(11,143,146,.10) !important;
      }

      /* WHITE COLOR FLOW: use only on dark / teal / image backgrounds */
      .title-flow-soft,
      .dark-title-flow {
        background-image: linear-gradient(120deg, #ffffff 0%, #f7fffe 20%, #e7fbff 42%, #f4edff 62%, #fff2e6 82%, #ffffff 100%) !important;
        text-shadow: 0 12px 34px rgba(255,255,255,.16) !important;
      }

      .mobile-name-premium {
        background-image: linear-gradient(120deg, #052d32 0%, #087f84 22%, #d7a64a 48%, #a05a2c 70%, #052d32 100%) !important;
        background-size: 260% 260% !important;
        color: transparent !important;
        -webkit-text-fill-color: transparent !important;
        -webkit-background-clip: text !important;
        background-clip: text !important;
        animation: titleFlow 7.5s ease-in-out infinite !important;
        text-shadow: 0 10px 24px rgba(8,127,132,.14), 0 4px 14px rgba(215,166,74,.10) !important;
      }

      @keyframes titleFlow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @media (prefers-reduced-motion: reduce), (max-width: 767px) {
        .glossy-shine::after { animation: none !important; display: none !important; }
        .title-flow, .title-flow-soft, .dark-title-flow, .mobile-name-premium { animation-duration: 14s !important; }
        .lux-card, .lux-card-light, .glass-soft { backdrop-filter: blur(10px) !important; -webkit-backdrop-filter: blur(10px) !important; }
      }

      .rathee-noise {
        background-image:
          radial-gradient(circle at 20% 20%, rgba(255,255,255,.35), transparent 28%),
          radial-gradient(circle at 80% 15%, rgba(160,225,219,.28), transparent 28%),
          radial-gradient(circle at 45% 85%, rgba(12,111,114,.18), transparent 32%);
      }
      .hero-water {
        background:
          radial-gradient(900px 420px at 80% 20%, rgba(255,255,255,.30), transparent 60%),
          radial-gradient(700px 500px at 20% 25%, rgba(150,229,222,.42), transparent 62%),
          linear-gradient(135deg, #0f6f72 0%, #0a4f5c 45%, #092f42 100%);
      }
      .hero-water::before {
        content: '';
        position: absolute;
        inset: 0;
        background:
          radial-gradient(520px 90px at 70% 25%, rgba(255,255,255,.56), transparent 62%),
          radial-gradient(680px 120px at 74% 30%, rgba(242,227,204,.50), transparent 65%),
          radial-gradient(360px 120px at 86% 14%, rgba(255,255,255,.22), transparent 70%);
        filter: blur(1px);
        opacity: .92;
      }
      .hero-water::after {
        content: '';
        position: absolute;
        inset: -40%;
        background-image:
          linear-gradient(115deg, rgba(255,255,255,.14) 0 1px, transparent 1px 28px),
          linear-gradient(25deg, rgba(255,255,255,.08) 0 1px, transparent 1px 35px);
        transform: rotate(-7deg);
        opacity: .2;
      }
      .glass-soft {
        background: rgba(255,255,255,.74);
        border: 1px solid rgba(255,255,255,.72);
        box-shadow: 0 28px 80px rgba(25, 43, 49, .08);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
      }
      .glossy-shine {
        position: relative;
        overflow: hidden;
      }
      .glossy-shine::after {
        content: "";
        position: absolute;
        top: -150%;
        left: -150%;
        width: 300%;
        height: 300%;
        background: linear-gradient(
          45deg,
          transparent 45%,
          rgba(255, 255, 255, 0.08) 48%,
          rgba(255, 255, 255, 0.15) 50%,
          rgba(255, 255, 255, 0.08) 52%,
          transparent 55%
        );
        transform: rotate(25deg);
        animation: shine 6s infinite;
        pointer-events: none;
      }
      @keyframes shine {
        0% { transform: translateX(-100%) rotate(25deg); }
        100% { transform: translateX(100%) rotate(25deg); }
      }
      .card-shine::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: linear-gradient(135deg, rgba(255,255,255,.28), rgba(255,255,255,0) 52%);
        pointer-events: none;
      }
      .abstract-grid {
        background-image:
          linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px);
        background-size: 34px 34px;
      }

      .lux-card,
      .lux-card-light {
        position: relative;
        overflow: hidden;
        isolation: isolate;
        border: 1px solid rgba(255,255,255,.18);
        box-shadow: 0 26px 80px rgba(20, 33, 37, .12), inset 0 1px 0 rgba(255,255,255,.10);
      }
      .lux-card::before,
      .lux-card-light::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-image:
          linear-gradient(115deg, rgba(255,255,255,.18) 0 1px, transparent 1px 34px),
          linear-gradient(25deg, rgba(255,255,255,.08) 0 1px, transparent 1px 28px),
          radial-gradient(circle at 22% 18%, rgba(255,255,255,.18), transparent 28%),
          radial-gradient(circle at 86% 78%, rgba(255,255,255,.12), transparent 32%);
        opacity: .72;
      }
      .lux-card-light::before {
        background-image:
          linear-gradient(115deg, rgba(13,42,48,.08) 0 1px, transparent 1px 34px),
          linear-gradient(25deg, rgba(13,42,48,.045) 0 1px, transparent 1px 28px),
          radial-gradient(circle at 20% 16%, rgba(255,255,255,.72), transparent 30%),
          radial-gradient(circle at 88% 80%, rgba(11,143,146,.14), transparent 30%);
        opacity: .9;
      }
      .lux-card::after,
      .lux-card-light::after {
        content: '';
        position: absolute;
        right: -120px;
        top: -120px;
        z-index: 0;
        width: 300px;
        height: 300px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(255,255,255,.30), rgba(255,255,255,0) 62%);
        filter: blur(6px);
        pointer-events: none;
      }
      .lux-card-light::after {
        background: radial-gradient(circle, rgba(11,143,146,.16), rgba(11,143,146,0) 64%);
      }
      .lux-card > *,
      .lux-card-light > * {
        position: relative;
        z-index: 1;
      }
      .soft-metal-border {
        border: 1px solid rgba(255,255,255,.22);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 24px 70px rgba(12,25,30,.13);
      }

      @media (max-width: 767px) {
        main section {
          text-align: center !important;
          padding-left: 16px !important;
          padding-right: 16px !important;
          padding-top: 28px !important;
          padding-bottom: 28px !important;
        }
        main section > .mx-auto,
        main section > div > .mx-auto {
          max-width: 390px !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .mobile-center,
        .mobile-center *:not(button):not(a):not(img):not(svg):not(path) {
          text-align: center !important;
        }
        .mobile-center,
        .mobile-center > div,
        .mobile-center > button,
        .mobile-center > p,
        .mobile-center > h1,
        .mobile-center > h2,
        .mobile-center > h3 {
          margin-left: auto !important;
          margin-right: auto !important;
          justify-items: center !important;
          align-items: center !important;
        }
        .mobile-title {
          max-width: 360px !important;
          font-size: 31px !important;
          line-height: 1.02 !important;
          text-align: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .mobile-copy {
          max-width: 340px !important;
          margin-left: auto !important;
          margin-right: auto !important;
          text-align: center !important;
          font-size: 14px !important;
          line-height: 1.75 !important;
        }
        .mobile-flex-center {
          justify-content: center !important;
          align-items: center !important;
        }
        .mobile-two-card-grid {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 12px !important;
          align-items: stretch !important;
        }
        .mobile-card-small {
          min-height: 142px !important;
          border-radius: 20px !important;
          padding: 14px !important;
          text-align: center !important;
        }
        .mobile-card-small h3,
        .mobile-card-small h4 {
          font-size: 17px !important;
          line-height: 1.05 !important;
          margin-left: auto !important;
          margin-right: auto !important;
          max-width: 160px !important;
          white-space: normal !important;
        }
        .mobile-card-small p {
          font-size: 11px !important;
          line-height: 1.45 !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .mobile-card-small .mobile-hide,
        .mobile-hide { display: none !important; }
        .mobile-card-small .mobile-arrow {
          width: 32px !important;
          height: 32px !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .mobile-stat-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          gap: 8px !important;
        }
        .mobile-stat-grid > div {
          padding: 10px !important;
          border-radius: 16px !important;
        }
        .mobile-stat-grid p:first-child { font-size: 18px !important; }


        /* ONLY FIX: Core Expertise / Strategic Foundations mobile card text alignment.
           Keeps the 2-column mobile layout, but makes each card readable and natural. */
        #core-foundations .core-foundation-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 12px !important;
          width: 100% !important;
          max-width: 360px !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        #core-foundations .core-foundation-card {
          min-height: 184px !important;
          padding: 14px 12px !important;
          border-radius: 22px !important;
          text-align: left !important;
        }
        #core-foundations .core-foundation-card,
        #core-foundations .core-foundation-card * {
          text-align: left !important;
        }
        #core-foundations .core-foundation-content {
          padding-right: 0 !important;
          height: 100% !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
        }
        #core-foundations .core-foundation-number {
          right: 10px !important;
          top: 10px !important;
          width: 36px !important;
          height: 36px !important;
          border-radius: 14px !important;
          font-size: 10px !important;
        }
        #core-foundations .core-foundation-eyebrow {
          display: block !important;
          max-width: 92px !important;
          font-size: 8px !important;
          line-height: 1.35 !important;
          letter-spacing: .12em !important;
          word-spacing: 0 !important;
        }
        #core-foundations .core-foundation-title {
          margin-top: 10px !important;
          max-width: 118px !important;
          font-size: 16px !important;
          line-height: 1.02 !important;
          letter-spacing: -0.02em !important;
          white-space: normal !important;
          overflow-wrap: normal !important;
          word-break: normal !important;
          hyphens: none !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
          color: #173f3f !important;
        }
        #core-foundations .core-foundation-body {
          margin-top: 8px !important;
          max-width: 118px !important;
          font-size: 10px !important;
          line-height: 1.45 !important;
          color: #65716b !important;
          overflow-wrap: normal !important;
          word-break: normal !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
          display: -webkit-box !important;
          -webkit-line-clamp: 4 !important;
          -webkit-box-orient: vertical !important;
          overflow: hidden !important;
        }
        #core-foundations .core-foundation-footer {
          margin-top: 12px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
        }
        #core-foundations .core-foundation-stat {
          font-size: 18px !important;
          line-height: 1 !important;
          color: #173f3f !important;
        }
        #core-foundations .core-foundation-card .mobile-arrow {
          width: 30px !important;
          height: 30px !important;
          margin: 0 !important;
          flex: 0 0 auto !important;
        }
        #core-foundations .core-executive-note {
          max-width: 340px !important;
          padding: 18px !important;
        }
        #core-foundations .core-leadership-card {
          max-width: 360px !important;
          min-height: 260px !important;
          padding: 18px !important;
          text-align: left !important;
        }
        #core-foundations .core-leadership-card,
        #core-foundations .core-leadership-card * {
          text-align: left !important;
        }
        #core-foundations .core-leadership-card h3 {
          font-size: 28px !important;
          line-height: .98 !important;
          max-width: 300px !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
        }

        .hero-content-grid {
          display: grid !important;
          grid-template-columns: 1fr !important;
          gap: 22px !important;
          justify-items: center !important;
          text-align: center !important;
        }
        .hero-copy {
          align-items: center !important;
          text-align: center !important;
        }
        .hero-copy p,
        .hero-copy h1 {
          text-align: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        .hero-copy button { align-self: center !important; }
        .hero-copy .flex { justify-content: center !important; }
        .domain-card {
          width: 100% !important;
          max-width: 300px !important;
          height: 340px !important;
        }
        #about .grid,
        #expertise .grid,
        #experience .grid,
        #testimonials .grid,
        #writing .grid {
          justify-items: center;
        }
        #expertise .authority-shell {
          max-width: 360px !important;
          margin-left: auto !important;
          margin-right: auto !important;
          border-radius: 24px !important;
        }
        #expertise .authority-image {
          min-height: 210px !important;
        }
        #expertise .authority-list-card {
          padding: 14px !important;
          border-radius: 22px !important;
        }
        #expertise .authority-item {
          padding: 12px !important;
          border-radius: 18px !important;
          text-align: center !important;
        }
        #expertise .authority-panel-grid,
        #expertise .authority-domain-grid {
          justify-items: stretch !important;
        }
        #expertise .authority-shell,
        #expertise .authority-shell * {
          box-sizing: border-box !important;
        }
        #expertise .authority-panel-grid {
          width: 100% !important;
          max-width: 100% !important;
        }
        #expertise .authority-visual-card,
        #expertise .authority-list-card {
          width: 100% !important;
          max-width: 100% !important;
        }
        #expertise .authority-domain-grid {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 10px !important;
        }
        #expertise .authority-domain-button {
          min-width: 0 !important;
          width: 100% !important;
          text-align: left !important;
        }
        #expertise .authority-domain-button h4,
        #expertise .authority-domain-button p {
          margin-left: 0 !important;
          margin-right: 0 !important;
          text-align: left !important;
        }
        #expertise .authority-visual-image {
          min-height: 0 !important;
        }
        #experience .experience-list {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 12px !important;
        }
        #experience .experience-list > button {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: space-between !important;
          min-height: 170px !important;
        }
        #testimonials .testimonial-card-main {
          min-height: auto !important;
        }
        #writing .writing-card {
          text-align: center !important;
        }
        #writing .writing-card-image {
          height: 138px !important;
        }
        #writing .writing-card-tag {
          left: 50% !important;
          transform: translateX(-50%) !important;
          max-width: calc(100% - 18px) !important;
          text-align: center !important;
          white-space: normal !important;
          line-height: 1.15 !important;
          padding-left: 10px !important;
          padding-right: 10px !important;
        }
        #writing .writing-card-copy,
        #writing .writing-card-title,
        #writing .writing-card-body {
          text-align: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
        #writing .writing-card-title {
          font-size: 16px !important;
          line-height: 1.05 !important;
          max-width: 150px !important;
        }
        #writing .writing-card-actions {
          justify-content: center !important;
          gap: 8px !important;
        }
      }

      @media (min-width: 1024px) {
        main section { scroll-margin-top: 110px; }
        main section:not(:first-of-type) { padding-top: 48px !important; padding-bottom: 48px !important; }
        main section > .mx-auto { max-width: 1120px !important; }
        main h1.anton-title, main h2.anton-title { line-height: .98 !important; }
        main .lux-card, main .lux-card-light { box-shadow: 0 18px 52px rgba(25,43,49,.08), inset 0 1px 0 rgba(255,255,255,.08) !important; }
      }

      .thin-scroll::-webkit-scrollbar { height: 6px; }
      .thin-scroll::-webkit-scrollbar-track { background: rgba(0,0,0,.05); border-radius: 99px; }
      .thin-scroll::-webkit-scrollbar-thumb { background: rgba(11,143,146,.45); border-radius: 99px; }
    `}</style>
  );
}

function ArrowBadge({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-transform group-hover:translate-x-1 ${
        dark ? 'bg-[#111] text-white' : 'bg-white text-[#0b8f92]'
      }`}
    >
      →
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#173f3f]/10 bg-white/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7b817a] shadow-sm">
      {children}
    </span>
  );
}

function AbstractMark({ variant = 0 }: { variant?: number }) {
  const shapes = [
    <svg key="a" viewBox="0 0 220 220" className="h-full w-full fill-none stroke-current">
      <circle cx="110" cy="110" r="78" strokeWidth="1.3" opacity=".34" />
      <circle cx="110" cy="110" r="38" strokeWidth="1.3" opacity=".38" />
      <path d="M38 132c42-48 88-51 144-9" strokeWidth="1.4" opacity=".4" />
      <path d="M68 80c35 24 71 26 122 2" strokeWidth="1.4" opacity=".3" />
    </svg>,
    <svg key="b" viewBox="0 0 220 220" className="h-full w-full fill-none stroke-current">
      <path d="M110 24 190 70v90l-80 46-80-46V70Z" strokeWidth="1.3" opacity=".35" />
      <path d="M72 88h76M72 111h76M72 134h48" strokeWidth="1.4" opacity=".4" />
      <circle cx="158" cy="136" r="18" strokeWidth="1.3" opacity=".42" />
    </svg>,
    <svg key="c" viewBox="0 0 220 220" className="h-full w-full fill-none stroke-current">
      <path d="M110 30c35 24 62 32 82 30-4 76-34 124-82 148C62 184 32 136 28 60c20 2 47-6 82-30Z" strokeWidth="1.3" opacity=".35" />
      <path d="M110 62v98M74 98h72" strokeWidth="1.3" opacity=".42" />
    </svg>,
  ];
  return <div className="absolute right-5 top-5 h-36 w-36 text-white/80">{shapes[variant % shapes.length]}</div>;
}

function NavBar({ scrolled }: { scrolled: boolean }) {
  return (
    <div className="fixed left-0 top-0 z-[1000] w-full px-4 pt-3 md:px-8">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 md:px-4 ${
          scrolled
            ? 'border-white/70 bg-white/82 shadow-[0_18px_55px_rgba(17,35,38,.12)] backdrop-blur-2xl'
            : 'border-white/18 bg-[#102b2a]/10 shadow-[0_18px_60px_rgba(0,0,0,.18)] backdrop-blur-xl'
        }`}
      >
        {/* Compact premium brand */}
        <a href="#" className="flex items-center gap-2.5 rounded-full pr-2">
          <span
            className={`grid h-8 w-8 place-items-center rounded-full border text-[11px] font-black tracking-[-0.02em] transition-all duration-300 ${
              scrolled
                ? 'border-[#0b8f92]/20 bg-[#0b8f92]/10 text-[#0b8f92]'
                : 'border-white/20 bg-white/12 text-white'
            }`}
          >
            GS
          </span>
          <span
            className={`whitespace-nowrap font-serif text-[17px] font-black tracking-[-0.02em] transition-colors duration-300 ${
              scrolled ? 'text-[#162525]' : 'text-white'
            }`}
          >
            G.S. Rathee
          </span>
        </a>

        {/* Slim nav links */}
        <div
          className={`hidden items-center rounded-full border p-1 md:flex ${
            scrolled ? 'border-[#173f3f]/[.05] bg-[#f7f3ea]/80' : 'border-white/10 bg-white/10'
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold tracking-[0.01em] transition-all duration-300 ${
                scrolled
                  ? 'text-[#53635e] hover:bg-white hover:text-[#0b8f92] hover:shadow-sm'
                  : 'text-white/78 hover:bg-white/12 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Small luxury CTA */}
        <a
          href="#connect"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b8f92] via-[#087b83] to-[#063848] px-4 py-2 text-[12px] font-black text-white shadow-[0_12px_28px_rgba(5,76,85,.24)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(5,76,85,.32)]"
        >
          Connect
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/18 text-[11px] transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </nav>
    </div>
  );
}


const LegacyAviationShape = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full stroke-white fill-none opacity-40">
    <path strokeWidth="1.5" d="M100 20 L110 80 L180 100 L110 120 L100 180 L90 120 L20 100 L90 80 Z" />
    <circle cx="100" cy="100" r="10" strokeWidth="1" strokeDasharray="4 2" />
  </svg>
);

function LegacyHeroDomainCard({
  title,
  subtitle,
  description,
  rating,
  onClick,
}: {
  title: string;
  subtitle: string;
  description: string;
  rating: string;
  gradient: string;
  onClick: () => void;
}) {
  return (
    <div
      className="domain-card relative h-[430px] w-[330px] cursor-pointer overflow-hidden rounded-[28px] shadow-2xl transition-all duration-400 ease-out glossy-shine border border-white/10"
      onClick={onClick}
    >
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.ibb.co/kg3Q8sSG/1680258926566.jpg"
          alt="Architect of Policy"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#102b2a]/30" />
      </div>

      <div className="absolute top-5 right-5 w-32 h-32 pointer-events-none opacity-40">
        <LegacyAviationShape />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white backdrop-blur-[2px]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#102b2a]/95 via-[#102b2a]/50 to-transparent z-0" />
        <div className="relative z-10 drop-shadow-2xl">
          <h3 className="anton-title text-[22px] font-bold mb-3 tracking-tight text-white">{title}</h3>
          <p className="font-sans text-sm font-semibold mb-2 text-white/90">{subtitle}</p>
          <p className="font-mono text-xs text-[#E9C46A] mb-3 font-semibold brightness-110">{rating}</p>
          <p className="font-sans text-xs text-white/80 leading-relaxed mb-6 line-clamp-3">{description}</p>
          <div className="self-end flex justify-end">
            <span className="bg-white/20 backdrop-blur-md text-white border border-white/30 font-sans font-semibold text-xs px-4 py-2 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95">
              Explore →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  const [showHeroText, setShowHeroText] = useState(true);

  useEffect(() => {
    const handleHeroText = () => {
      // Hide the fixed hero texts very early so they never enter the next section.
      const hideAfter = Math.max(90, (window.innerHeight || 800) * 0.12);
      setShowHeroText(window.scrollY < hideAfter);
    };

    handleHeroText();
    window.addEventListener('scroll', handleHeroText, { passive: true });
    return () => window.removeEventListener('scroll', handleHeroText);
  }, []);

  const heroTextState = showHeroText
    ? 'visible opacity-100 translate-y-0 scale-100 blur-0'
    : 'invisible pointer-events-none opacity-0 translate-y-6 scale-95 blur-md';

  return (
    <div className="relative">
      {/* LEFT SIDE NAME - disappears before next section */}
      <motion.div
        initial={{ opacity: 0, x: -34 }}
        animate={{ opacity: showHeroText ? 1 : 0, x: showHeroText ? 0 : -46 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
        className={`pointer-events-none absolute left-[max(24px,6vw)] top-[46vh] z-[70] hidden max-w-[300px] -translate-y-1/2 transition-all duration-300 lg:block ${heroTextState}`}
      >
        <div className="rounded-[26px] border border-white/16 bg-[#102b2a]/14 px-5 py-4 shadow-[0_26px_72px_rgba(0,0,0,.22)] backdrop-blur-[10px]">
          <p className="mb-3 text-[10px] font-black uppercase tracking-[.28em] text-white/68">Captain</p>
          <h1 className="anton-title text-[clamp(42px,4.2vw,72px)] leading-[.88] tracking-[-.02em] text-white drop-shadow-[0_12px_28px_rgba(0,0,0,.42)]">
            G.S.<br />Rathee
          </h1>
          <div className="mt-5 h-px w-24 bg-gradient-to-r from-white/80 to-transparent" />
          <p className="mt-4 max-w-[245px] text-xs font-semibold uppercase tracking-[.16em] text-white/72">
            Public Leadership · Aviation · Diplomacy
          </p>
        </div>
      </motion.div>

      {/* RIGHT SIDE DESIGNATION - disappears before next section */}
      <motion.div
        initial={{ opacity: 0, x: 34 }}
        animate={{ opacity: showHeroText ? 1 : 0, x: showHeroText ? 0 : 46 }}
        transition={{ duration: 0.38, ease: 'easeOut', delay: 0.04 }}
        className={`pointer-events-none absolute right-[max(24px,6vw)] top-[48vh] z-[70] hidden max-w-[300px] -translate-y-1/2 transition-all duration-300 lg:block ${heroTextState}`}
      >
        <div className="rounded-[26px] border border-white/20 bg-white/10 px-5 py-4 text-right shadow-[0_26px_72px_rgba(0,0,0,.18)] backdrop-blur-[12px]">
          <p className="mb-3 text-[10px] font-black uppercase tracking-[.26em] text-white/68">Designation</p>
          <h2 className="font-serif text-[clamp(22px,1.9vw,34px)] font-black leading-[1.02] tracking-[-.02em] text-white drop-shadow-[0_10px_24px_rgba(0,0,0,.38)]">
            Aviation Safety<br />& Policy Strategy
          </h2>
          <p className="ml-auto mt-4 max-w-[250px] text-sm font-semibold leading-6 text-white/76">
            Explore the legacy of institutional service, aviation discipline, and global leadership.
          </p>
        </div>
      </motion.div>

      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://i.ibb.co/ynPRd7g0/1763743954498.jpg"
        bgImageSrc="https://i.ibb.co/GQVqwcG9/Chat-GPT-Image-May-3-2026-06-20-21-PM.png"
        title=""
        date=""
        scrollToExpand=""
      >
        <section id="hero-content" className="relative pt-2 pb-10 flex flex-col items-center overflow-hidden">
          <div className="mobile-hero-name-card mb-7 block rounded-[26px] border border-[#173f3f]/10 bg-white/84 px-6 py-5 text-center shadow-[0_20px_55px_rgba(25,43,49,.08)] backdrop-blur-xl lg:hidden">
            <p className="text-[10px] font-black uppercase tracking-[.24em] text-[#0b8f92]">Captain</p>
            <h2 className="mt-2 anton-title mobile-name-premium text-[34px] leading-[.95] tracking-[-.02em]">
              Capt. G.S. Rathee
            </h2>
            <p className="mt-3 text-xs font-bold uppercase tracking-[.14em] text-[#68736e]">
              Aviation Safety · Policy Strategy · Public Leadership
            </p>
          </div>
          <div className="hero-content-grid max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 relative z-10 w-full px-4">
            <div className="hero-copy flex flex-col justify-center">
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary mb-6">
                ✦ Public Leadership · Civil Aviation · Diplomacy
              </p>
              <h1 className="anton-title title-flow mobile-title text-[40px] lg:text-[72px] font-black leading-[1.02] mb-6">
                Strategic Vision.<br />
                Institutional Integrity.<br />
                Global Impact.
              </h1>
              <p className="mobile-copy font-sans text-lg text-gray-500 max-w-[500px] leading-relaxed mb-7">
                With over two decades of experience, Capt. G.S. Rathee integrates aviation-grade precision
                into public governance, tribal empowerment, and international relations.
              </p>

              <div className="mobile-flex-center flex flex-wrap gap-4 mb-7">
                {['Civil Aviation', 'Public Governance', 'Global Diplomacy', 'Strategic Policy', 'Institutional Innovation'].map((item) => (
                  <button
                    key={item}
                    className="px-5 py-2 border border-gray-300 rounded-full text-xs font-sans text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-all cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mobile-flex-center flex items-center mb-7">
                <div className="flex -space-x-3">
                  {['#0A9396', '#2D6A4F', '#E76F51', '#8B5CF6', '#3B82F6'].map((color, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                      style={{ background: color }}
                    />
                  ))}
                </div>
                <span className="font-sans text-xs font-medium text-gray-600 ml-4">Empowering 36K+ Stakeholders Globally</span>
              </div>

              <button
                type="button"
                onClick={() => openDetail('portfolio')}
                className="self-start px-8 py-4 bg-primary text-white font-sans text-sm font-semibold rounded-full shadow-[0_8px_24px_rgba(10,147,150,0.3)] hover:bg-secondary hover:-translate-y-0.5 transition-all"
              >
                Explore the Portfolio →
              </button>
            </div>

            <div className="flex justify-center items-center">
              <div className="float-card">
                <LegacyHeroDomainCard
                  title="Architect of Policy"
                  subtitle="Leader of Purpose · Pilot of Vision"
                  description="A master architect of global aviation safety and institutional policy. Integrating technical excellence with strategic governance to shape resilient, future-ready infrastructure."
                  gradient="linear-gradient(135deg, #0A9396 0%, #023047 100%)"
                  rating="Senior Regulatory Strategist"
                  onClick={() => openDetail('aviation')}
                />
              </div>
            </div>
          </div>
        </section>
      </ScrollExpandMedia>
    </div>
  );
}

function AboutSection({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  return (
    <section id="about" className="bg-[linear-gradient(180deg,#fbf7f1_0%,#f7efe4_100%)] px-4 py-8 md:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mobile-center grid gap-5 lg:grid-cols-[.95fr_1.05fr]">
          <div
            className="lux-card-light rounded-[28px] p-6 text-[#173f3f] md:p-5"
            style={{ background: aboutCardGradients[0] }}
          >
            <SectionLabel>About</SectionLabel>
            <h2 className="mt-6 max-w-xl anton-title title-flow text-[32px] font-black leading-[1.05] tracking-[-0.02em] md:text-[40px]">
              A Legacy of Public Service and Strategic Leadership.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#596963] md:text-base">
              Capt. G.S. Rathee has dedicated his career to advancing India's global presence. From the cockpit to the corridors of policy, his journey reflects institutional excellence and people-centric governance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Aviation Safety', 'Public Governance', 'Global Diplomacy'].map((item) => (
                <span key={item} className="rounded-full border border-[#173f3f]/8 bg-white/55 px-4 py-2 text-xs font-bold text-[#4d5e59] backdrop-blur-md">
                  {item}
                </span>
              ))}
            </div>
            <button
              onClick={() => openDetail('governance')}
              className="mt-8 rounded-full bg-[#0b8f92] px-6 py-3 text-sm font-bold text-white shadow-[0_16px_38px_rgba(11,143,146,.22)] transition hover:-translate-y-1"
            >
              Learn More →
            </button>
          </div>

          <div className="mobile-two-card-grid grid gap-5 md:grid-cols-2">
            <button
              onClick={() => openDetail('khadc')}
              className="lux-card mobile-card-small group min-h-[220px] rounded-[28px] p-5 text-left text-white transition hover:-translate-y-1"
              style={{ background: aboutCardGradients[1] }}
            >
              <p className="text-[10px] font-black uppercase tracking-[.20em] text-white/68">Current Role</p>
              <h3 className="mt-4 max-w-[280px] anton-title text-[26px] font-black leading-tight">Adviser to KHADC, Meghalaya</h3>
              <p className="mt-4 text-sm leading-6 text-white/74">Governance and development advisory rooted in culture, community, and practical policy.</p>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[.18em] text-white/50">Council Advisory</span>
                <ArrowBadge />
              </div>
            </button>

            <button
              onClick={() => openDetail('bckic')}
              className="lux-card mobile-card-small group min-h-[220px] rounded-[28px] p-5 text-left text-white transition hover:-translate-y-1"
              style={{ background: aboutCardGradients[2] }}
            >
              <p className="text-[10px] font-black uppercase tracking-[.20em] text-white/68">Innovation</p>
              <h3 className="mt-4 max-w-[280px] anton-title text-[26px] font-black leading-tight">BCKIC & Knowledge Cluster Advisory</h3>
              <p className="mt-4 text-sm leading-6 text-white/74">A professional profile card using depth, gradients, fine texture, and clean hierarchy.</p>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[.18em] text-white/50">Knowledge Cluster</span>
                <ArrowBadge />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySection({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  const foundationCards = [
    {
      title: 'Precision Aviation Oversight',
      body: 'Aviation safety, audit readiness, compliance discipline, and high-responsibility operating standards.',
      key: 'aviation' as DetailKey,
      eyebrow: 'Aviation · Safety',
      stat: '20+',
      accent: '#0b8f92',
      bg: 'linear-gradient(135deg, rgba(11,143,146,.12) 0%, rgba(255,255,255,.96) 58%, rgba(232,248,247,.8) 100%)',
    },
    {
      title: 'Evidence-Based Public Policy',
      body: 'Policy shaped by systems, research, field realities, and measurable public value.',
      key: 'policy' as DetailKey,
      eyebrow: 'Policy · Advisory',
      stat: '04',
      accent: '#7c5cdb',
      bg: 'linear-gradient(135deg, rgba(124,92,219,.12) 0%, rgba(255,255,255,.96) 58%, rgba(246,241,255,.9) 100%)',
    },
    {
      title: 'Institutional Leadership',
      body: 'Calm execution, accountability, stakeholder alignment, and trusted team coordination.',
      key: 'leadership' as DetailKey,
      eyebrow: 'Leadership · Service',
      stat: '36K+',
      accent: '#2d6a4f',
      bg: 'linear-gradient(135deg, rgba(45,106,79,.13) 0%, rgba(255,255,255,.96) 58%, rgba(241,250,245,.9) 100%)',
    },
    {
      title: 'Cross-Border Economic Diplomacy',
      body: 'Strategic global partnerships, FDI conversations, and outcome-focused collaboration.',
      key: 'diplomacy' as DetailKey,
      eyebrow: 'Diplomacy · Global',
      stat: '30+',
      accent: '#d36b48',
      bg: 'linear-gradient(135deg, rgba(211,107,72,.13) 0%, rgba(255,255,255,.96) 58%, rgba(255,245,238,.9) 100%)',
    },
  ];

  return (
    <section id="core-foundations" className="relative overflow-hidden bg-[#f7f9f8] px-4 py-8 md:px-8 md:py-8">
      <div className="pointer-events-none absolute left-[-12%] top-[-24%] h-[420px] w-[420px] rounded-full bg-[#0b8f92]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] bottom-[-26%] h-[500px] w-[500px] rounded-full bg-[#7c5cdb]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mobile-center mb-6 grid gap-5 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <SectionLabel>Core Expertise</SectionLabel>
            <h2 className="mobile-title mt-5 max-w-[640px] anton-title title-flow text-[34px] font-black leading-[1.02] tracking-[-0.02em] text-[#173f3f] md:text-[34px]">
              Strategic Foundations for National & Global Progress.
            </h2>
          </div>
          <div className="core-executive-note rounded-[24px] border border-[#173f3f]/5 bg-white/80 p-6 shadow-[0_18px_55px_rgba(22,36,38,.07)] backdrop-blur-xl">
            <p className="text-[11px] font-black uppercase tracking-[.22em] text-[#0b8f92]">Executive Matrix</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#65716b]">
              A clean, editorial strategy board showing four leadership pillars without repeating the dark accordion or horizontal role-card style.
            </p>
          </div>
        </div>

        <div className="mobile-center grid gap-4 lg:grid-cols-[.82fr_1.18fr]">
          <button
            onClick={() => openDetail('leadership')}
            className="core-leadership-card group mobile-card-small relative min-h-[220px] overflow-hidden rounded-[24px] bg-[#0d1d1e] p-6 text-left text-white shadow-[0_30px_90px_rgba(13,29,30,.18)] transition duration-300 hover:-translate-y-1"
          >
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#0b8f92]/35 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#d36b48]/20 blur-3xl" />
            <div className="absolute right-8 top-6 h-36 w-36 rounded-full border border-white/10" />
            <div className="absolute right-14 top-14 h-20 w-20 rounded-full border border-white/10" />

            <div className="relative z-10 flex h-full min-h-[190px] flex-col justify-between">
              <div>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.22em] text-white/65 backdrop-blur-md">
                  Leadership Compass
                </span>
                <h3 className="mt-8 max-w-[460px] anton-title text-[34px] leading-[.95] tracking-[-.02em] md:text-[46px]">
                  Authority, strategy, and public service in one frame.
                </h3>
              </div>

              <div className="mobile-stat-grid grid gap-3 sm:grid-cols-3">
                {stats.slice(0, 3).map((stat) => (
                  <div key={stat.label} className="rounded-[24px] border border-white/12 bg-white/10 p-4 backdrop-blur-md">
                    <p className="font-serif text-[26px] font-black">{stat.value}</p>
                    <p className="mt-1 text-[11px] text-white/58">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </button>

          <div className="core-foundation-grid mobile-two-card-grid grid gap-4 sm:grid-cols-2">
            {foundationCards.map((card, index) => (
              <button
                key={card.title}
                onClick={() => openDetail(card.key)}
                className="core-foundation-card group mobile-card-small relative min-h-[178px] overflow-hidden rounded-[24px] border border-[#173f3f]/[.06] p-5 text-left shadow-[0_18px_50px_rgba(20,33,37,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(20,33,37,.12)]"
                style={{ background: card.bg }}
              >
                <div className="core-foundation-number absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-2xl border border-[#173f3f]/[.06] bg-white/70 text-[11px] font-black text-[#6b716d] shadow-sm">
                  0{index + 1}
                </div>
                <div
                  className="absolute -left-10 -top-5 h-28 w-28 rounded-full blur-2xl"
                  style={{ background: `${card.accent}22` }}
                />

                <div className="core-foundation-content relative z-10 pr-12">
                  <span className="core-foundation-eyebrow text-[10px] font-black uppercase tracking-[.20em]" style={{ color: card.accent }}>
                    {card.eyebrow}
                  </span>
                  <h3 className="core-foundation-title mt-5 max-w-[310px] font-serif text-[25px] font-black leading-[1.03] tracking-[-.02em] text-[#173f3f]">
                    {card.title}
                  </h3>
                  <p className="core-foundation-body mt-3 max-w-[340px] text-[13px] leading-6 text-[#65716b]">
                    {card.body}
                  </p>
                  <div className="core-foundation-footer mt-5 flex items-center justify-between">
                    <p className="core-foundation-stat font-serif text-[26px] font-black leading-none text-[#173f3f]">{card.stat}</p>
                    <span
                      className="mobile-arrow grid h-8 w-8 place-items-center rounded-full text-sm font-black text-white shadow-lg transition group-hover:translate-x-1"
                      style={{ background: card.accent }}
                    >
                      →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpertiseDomainCard({ card, index, openDetail }: { card: ExpertiseCard; index: number; openDetail: (key: DetailKey) => void; key?: React.Key }) {
  return (
    <button
      onClick={() => openDetail(card.key)}
      className="lux-card group min-h-[210px] rounded-[24px] p-6 text-left text-white transition duration-300 hover:-translate-y-2 md:min-h-[310px]"
      style={{ background: expertiseAccentGradients[index] || card.gradient }}
    >
      <AbstractMark variant={index} />
      <div className="relative z-10 flex h-full min-h-[210px] flex-col justify-between md:min-h-[210px]">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/12 bg-white/12 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/72 backdrop-blur-md">
            {card.eyebrow}
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[.15em] text-white/58">0{index + 1}</span>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold text-white/62">{card.meta}</p>
          <h3 className="anton-title text-[32px] font-black leading-none tracking-[-.02em]">{card.title}</h3>
          <p className="mt-5 max-w-[320px] text-sm leading-7 text-white/76">{card.description}</p>
          <div className="mt-7"><ArrowBadge /></div>
        </div>
      </div>
    </button>
  );
}

function ExpertiseSection({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  const authorityAreas = [
    {
      key: 'aviation' as DetailKey,
      label: '01',
      title: 'Aviation Safety',
      fullTitle: 'Aviation Safety & Regulatory Precision',
      eyebrow: 'DGCA · ICAO · FAA',
      description:
        'Pioneering global aviation safety standards through rigorous compliance, strategic audit governance, and operational excellence in civil aviation leadership.',
      image: 'https://i.ibb.co/XksGhq54/1762441194780.jpg',
      accent: '#0b8f92',
      tint: 'rgba(11,143,146,.16)',
    },
    {
      key: 'governance' as DetailKey,
      label: '02',
      title: 'Public Governance',
      fullTitle: 'Public Governance & Institutional Strategy',
      eyebrow: 'Northeast India · Public Systems',
      description:
        'Strengthening institutional fabrics through policy-led governance, regional empowerment strategies, and sustainable community-centric development models.',
      image: 'https://i.ibb.co/mV7MhXLq/1765097719214.jpg',
      accent: '#2d6a4f',
      tint: 'rgba(45,106,79,.16)',
    },
    {
      key: 'diplomacy' as DetailKey,
      label: '03',
      title: 'Global Diplomacy',
      fullTitle: 'Diplomacy & Global Partnerships',
      eyebrow: 'FDI · Global Relations',
      description:
        'Forging strategic international alliances and economic corridors with an India-first vision, bridging global capital with regional opportunity.',
      image: 'https://i.ibb.co/0yMFPVFh/1772095667576.jpg',
      accent: '#d36b48',
      tint: 'rgba(211,107,72,.16)',
    },
    {
      key: 'policy' as DetailKey,
      label: '04',
      title: 'Policy Advisory',
      fullTitle: 'Policy Design & Strategic Advisory',
      eyebrow: 'Innovation · Advisory · Impact',
      description:
        'Synthesizing research ecosystems with state vision to architect actionable policy frameworks that drive institutional innovation and tangible public impact.',
      image: 'https://i.ibb.co/ynYqb8rw/1770380964348.jpg',
      accent: '#7c5cdb',
      tint: 'rgba(124,92,219,.16)',
    },
  ];

  const [active, setActive] = useState(0);
  const activeArea = authorityAreas[active];

  return (
    <section id="expertise" className="bg-[#f8f5ee] px-4 py-9 md:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mobile-center mb-7 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex rounded-full border border-[#173f3f]/10 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[.22em] text-[#7a817c] shadow-sm">
              Authority Index
            </span>
            <h2 className="mobile-title mt-5 max-w-[620px] anton-title title-flow text-[32px] leading-[1.02] md:text-[46px]">
              Explore Core Areas of Authority.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#68736e] md:text-right">
            Click the domains below to switch perspectives and reveal the strategic depth of international leadership.
          </p>
        </div>

        <div className="authority-shell relative mx-auto w-full overflow-hidden rounded-[28px] bg-[#102f2e] p-2 shadow-[0_32px_100px_rgba(17,24,23,.22)] md:p-3">
          <div className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#0b8f92]/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-[500px] w-[500px] rounded-full bg-[#d36b48]/15 blur-3xl" />

          <div className="authority-panel-grid relative grid w-full gap-3 lg:grid-cols-[1fr_0.9fr]">
            <div className="authority-visual-card relative overflow-hidden rounded-[24px] bg-white shadow-[0_18px_50px_rgba(0,0,0,.16)] lg:bg-[#102b2a]">
              <div className="authority-visual-image relative h-[210px] overflow-hidden rounded-[22px] bg-[#102b2a] md:h-[390px] lg:h-full lg:min-h-[430px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeArea.image}
                    src={activeArea.image}
                    alt={activeArea.fullTitle}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.26, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    style={{ imageRendering: 'auto' }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#102b2a]/72 via-[#102b2a]/18 to-transparent" />
                <div className="absolute left-3 top-3 flex max-w-[calc(100%-24px)] flex-wrap gap-2 md:left-5 md:top-5">
                  <span className="rounded-full border border-white/20 bg-white/18 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-white backdrop-blur-md">
                    {activeArea.label}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/18 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-white backdrop-blur-md">
                    {activeArea.eyebrow}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 hidden lg:block">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeArea.fullTitle}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      <button type="button" onClick={() => openDetail(activeArea.key)} className="text-left">
                        <h3 className="max-w-[460px] anton-title text-[38px] leading-[.98] tracking-[-.02em] text-white transition hover:text-white/86">
                          {activeArea.fullTitle}
                        </h3>
                        <p className="mt-3 max-w-[500px] text-sm leading-6 text-white/80 transition hover:text-white">
                          {activeArea.description}
                        </p>
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="authority-mobile-summary p-4 text-center lg:hidden">
                <p className="text-[10px] font-black uppercase tracking-[.20em]" style={{ color: activeArea.accent }}>
                  Selected Domain
                </p>
                <h3 className="mx-auto mt-2 max-w-[310px] anton-title text-[26px] leading-[1.02] tracking-[-.02em] text-[#173f3f]">
                  {activeArea.fullTitle}
                </h3>
                <p className="mx-auto mt-3 max-w-[320px] text-xs leading-5 text-[#65716b]">
                  {activeArea.description}
                </p>
                <button
                  type="button"
                  onClick={() => openDetail(activeArea.key)}
                  className="mt-4 rounded-full px-5 py-2.5 text-xs font-black text-white shadow-[0_14px_32px_rgba(11,143,146,.20)]"
                  style={{ background: activeArea.accent }}
                >
                  Explore Details →
                </button>
              </div>
            </div>

            <div className="authority-list-card rounded-[24px] border border-white/10 bg-white/[.06] p-4 text-white backdrop-blur-2xl md:p-5">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="min-w-0 text-left">
                  <p className="text-[10px] font-black uppercase tracking-[.22em] text-white/45">Select Domain</p>
                  <h3 className="mt-1 truncate anton-title text-[24px] leading-none tracking-[-.02em] text-white md:text-[30px]">
                    {activeArea.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => openDetail(activeArea.key)}
                  className="shrink-0 rounded-full bg-white px-4 py-2 text-[11px] font-black text-[#173f3f] shadow-sm transition hover:-translate-y-0.5"
                >
                  Explore →
                </button>
              </div>

              <div className="authority-domain-grid grid w-full grid-cols-2 gap-3 lg:grid-cols-1">
                {authorityAreas.map((area, index) => {
                  const isActive = active === index;
                  return (
                    <div
                      key={area.key}
                      className={`authority-item authority-domain-button group relative flex min-h-[126px] w-full flex-col justify-between overflow-hidden rounded-[20px] border p-3 text-left transition duration-300 lg:min-h-[96px] lg:flex-row lg:items-center lg:gap-4 lg:p-4 ${
                        isActive
                          ? 'border-white/25 bg-white text-[#173f3f] shadow-[0_18px_40px_rgba(0,0,0,.16)]'
                          : 'border-white/10 bg-white/[.07] text-white hover:bg-white/[.12]'
                      }`}
                      style={{ background: isActive ? 'white' : undefined }}
                    >
                      <div
                        className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl"
                        style={{ background: isActive ? area.tint : 'rgba(255,255,255,.08)' }}
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setActive(index);
                        }}
                        className="relative z-10 min-w-0 flex-1 text-left"
                      >
                        <p
                          className={`text-[9px] font-black uppercase tracking-[.15em] ${
                            isActive ? 'text-[#0b8f92]' : 'text-white/50'
                          }`}
                        >
                          {area.label} · {area.eyebrow}
                        </p>
                        <h4 className={`mt-2 line-clamp-2 text-[15px] font-black leading-[1.12] tracking-[-.02em] lg:text-[17px] ${isActive ? 'text-[#173f3f]' : 'text-white'}`}>
                          {area.fullTitle}
                        </h4>
                        <p className={`mt-2 line-clamp-2 text-[11px] leading-4 lg:text-xs lg:leading-5 ${isActive ? 'text-[#65716b]' : 'text-white/55'}`}>
                          {area.description}
                        </p>
                      </button>

                      <div className="relative z-10 mt-3 flex items-center justify-between lg:mt-0 lg:shrink-0">
                        <button
                          type="button"
                          onClick={() => setActive(index)}
                          aria-label={`Switch to ${area.title}`}
                          className={`grid h-8 w-8 place-items-center rounded-full text-base font-black transition duration-300 lg:h-9 lg:w-9 ${
                            isActive ? 'rotate-45 text-white' : 'bg-white text-[#173f3f] group-hover:rotate-90'
                          }`}
                          style={{ background: isActive ? area.accent : undefined }}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => openDetail(area.key)}
                          className={`ml-2 hidden rounded-full px-3 py-1.5 text-[10px] font-black lg:inline-flex ${
                            isActive ? 'text-white' : 'bg-white/10 text-white'
                          }`}
                          style={{ background: isActive ? area.accent : undefined }}
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {authorityAreas.map((area, index) => (
                  <button
                    key={`dot-${area.key}`}
                    onClick={() => setActive(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === index ? 'bg-white' : 'bg-white/18 hover:bg-white/35'
                    }`}
                    aria-label={`Open ${area.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  return (
    <section id="experience" className="relative overflow-hidden bg-[#101817] px-4 py-9 text-white md:px-8 md:py-8">
      <div className="pointer-events-none absolute left-[-14%] top-[-22%] h-[520px] w-[520px] rounded-full bg-[#0b8f92]/18 blur-3xl" />
      <div className="pointer-events-none absolute right-[-12%] bottom-[-20%] h-[560px] w-[560px] rounded-full bg-[#d36b48]/16 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mobile-center mb-7 grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/66 shadow-sm backdrop-blur-md">
              Experience
            </span>
            <h2 className="mobile-title mt-6 max-w-xl anton-title title-flow-soft text-[30px] font-black leading-[1.02] tracking-[-.02em] md:text-[46px]">
              Selected Roles & Institutional Work.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/58 lg:ml-auto lg:text-right">
            A dark premium timeline designed differently from the card grid and the authority selector.
          </p>
        </div>

        <div className="mobile-center grid gap-5 lg:grid-cols-[.36fr_1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/[.06] p-5 shadow-[0_30px_90px_rgba(0,0,0,.22)] backdrop-blur-xl">
            <p className="text-[10px] font-black uppercase tracking-[.22em] text-white/48">Timeline View</p>
            <h3 className="mt-4 font-serif text-[26px] font-black leading-tight tracking-[-.02em]">
              Public systems, advisory work, and institutional leadership.
            </h3>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-white/40 to-transparent" />
            <p className="mt-5 text-sm leading-7 text-white/58">
              Click any role to open detailed context while keeping this section in a refined timeline format.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#141f1d]/80 p-4 shadow-[0_30px_90px_rgba(0,0,0,.18)] backdrop-blur-xl md:p-6">
            <div className="experience-list grid grid-cols-2 gap-3 md:block md:space-y-3">
              {experienceCards.map((item, index) => (
                <button
                  key={item.title}
                  onClick={() => openDetail(item.key)}
                  className="group mobile-card-small relative grid w-full gap-4 rounded-[26px] border border-white/8 bg-white/[.045] p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[.08] md:grid-cols-[90px_1fr_auto] md:items-center md:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-sm font-black text-[#101817] shadow-lg">
                      0{index + 1}
                    </span>
                    <span className="hidden h-px flex-1 bg-white/12 md:block" />
                  </div>

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[.20em] text-[#93d8d1]">{item.eyebrow}</p>
                    <h3 className="mt-2 font-serif text-[22px] font-black leading-tight tracking-[-.02em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-white/58">{item.description}</p>
                  </div>

                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/8 text-sm font-black text-white transition group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#101817]">
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#f5efe6] px-4 py-9 md:px-8 md:py-8">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-[.45]">
        <div className="absolute left-[8%] top-[10%] h-40 w-40 rounded-full bg-[#0b8f92]/14 blur-3xl" />
        <div className="absolute right-[12%] bottom-[12%] h-56 w-56 rounded-full bg-[#d36b48]/14 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="mobile-center mb-7 grid gap-5 md:grid-cols-[.9fr_1.1fr] md:items-end">
          <div>
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="mobile-title mt-6 max-w-xl anton-title title-flow text-[30px] font-black leading-[1.02] tracking-[-.02em] text-[#173f3f] md:text-[46px]">
              What Leaders Say.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#78827d] md:ml-auto md:text-right">
            A magazine-style reputation wall, visually separated from the timeline and authority cards.
          </p>
        </div>

        <div className="mobile-center grid gap-5 lg:grid-cols-[.72fr_1.28fr]">
          <div className="testimonial-card-main relative min-h-[310px] overflow-hidden rounded-[28px] bg-[#0d2526] p-6 text-white shadow-[0_30px_90px_rgba(13,37,38,.18)]">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0b8f92]/30 blur-3xl" />
            <div className="absolute bottom-8 left-8 h-28 w-28 rounded-full border border-white/10" />
            <div className="relative z-10 flex min-h-[220px] flex-col justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[.24em] text-white/54">Reputation Signal</p>
                <p className="mt-6 max-w-xs font-serif text-[32px] font-black leading-tight tracking-[-.02em]">
                  Public service shaped with clarity, calm, and credibility.
                </p>
              </div>
              <div className="rounded-[28px] border border-white/12 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-sm leading-7 text-white/68">
                  Built as a high-end editorial section instead of another gradient card row.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[#173f3f]/[.06] bg-white p-6 shadow-[0_30px_90px_rgba(30,36,32,.10)] md:p-5">
              <div className="absolute right-8 top-6 text-[120px] font-serif leading-none text-[#0b8f92]/10">“</div>
              <div className="relative z-10 max-w-3xl">
                <p className="text-[10px] font-black uppercase tracking-[.22em] text-[#0b8f92]">Featured Testimonial</p>
                <p className="mt-6 font-serif text-[30px] font-black leading-[1.14] tracking-[-.02em] text-[#142322] md:text-[34px]">
                  {testimonials[0].quote}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-black text-[#0b8f92]">{testimonials[0].name}</p>
                    <p className="mt-1 text-xs text-[#7f8a85]">{testimonials[0].role}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0ebe1] text-[#77817c] shadow-sm">←</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b8f92] text-white shadow-sm">→</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mobile-two-card-grid grid gap-5 md:grid-cols-2">
              {testimonials.slice(1).map((item, index) => (
                <div
                  key={item.name}
                  className={`rounded-[28px] p-6 shadow-[0_22px_65px_rgba(30,36,32,.08)] ${
                    index === 0
                      ? 'bg-[linear-gradient(135deg,#241143_0%,#5f51c7_100%)] text-white'
                      : 'bg-[linear-gradient(135deg,#fff9ef_0%,#e6f4f1_100%)] text-[#142322] border border-[#173f3f]/[.05]'
                  }`}
                >
                  <p className={`text-sm leading-7 ${index === 0 ? 'text-white/78' : 'text-[#65716b]'}`}>“{item.quote}”</p>
                  <div className="mt-5 h-px w-full bg-current opacity-10" />
                  <p className={`mt-5 text-xs font-black ${index === 0 ? 'text-white' : 'text-[#0b8f92]'}`}>{item.name}</p>
                  <p className={`mt-1 text-[11px] ${index === 0 ? 'text-white/48' : 'text-[#7f8a85]'}`}>{item.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const images = [
    { 
      src: 'https://media.licdn.com/dms/image/v2/D4D22AQGy4YoJDsapHA/feedshare-shrink_480/feedshare-shrink_480/0/1697865602278?e=1779321600&v=beta&t=rYbRJ5k8whsne4cHhoCgw5gBlCG-8-lZzlrKCC9sJ2A', 
      alt: 'Capt. G.S. Rathee institutional engagement' 
    },
    { 
      src: 'https://media.licdn.com/dms/image/v2/D4D22AQEIETNwb1P83g/feedshare-shrink_480/feedshare-shrink_480/0/1694844369873?e=1779321600&v=beta&t=X-69A-Mm2LIC9BOynNx6gs_Tl6k0RsnRiGQ1O1G2jas', 
      alt: 'Capt. G.S. Rathee public leadership' 
    },
    { 
      src: 'https://media.licdn.com/dms/image/v2/D4D22AQEBgmIKyAO6kA/feedshare-shrink_480/feedshare-shrink_480/0/1690806035558?e=1779321600&v=beta&t=cqNmM1aqF1R9X1yuv7-ex26SmZynL9SiIIC8pc3VEYg', 
      alt: 'Capt. G.S. Rathee strategic advisory' 
    },
    { 
      src: 'https://media.licdn.com/dms/image/v2/D4D22AQHKFWWnD9ahZA/feedshare-shrink_480/feedshare-shrink_480/0/1683191133077?e=1779321600&v=beta&t=7BGrjhco2kJS1SCFm63ib8ipq-35CJU36SXBiBzujbE', 
      alt: 'Capt. G.S. Rathee diplomatic relations' 
    },
  ];

  return (
    <section id="gallery" className="bg-[#f8f5ee] pt-12">
      <div className="mobile-center mx-auto max-w-6xl px-4 md:px-8">
        <SectionLabel>Archive</SectionLabel>
      </div>
      <HeroSection 
         title="Institutional Presence & Visual Archive."
         subtitle="A curated glimpse into high-level advisory, public system engagements, and institutional leadership moments."
         images={images}
      />
    </section>
  );
}

function WritingSection({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  const writingImages = [
    'https://media.licdn.com/dms/image/v2/D5622AQFb-AVEwvR-Zw/feedshare-shrink_480/B56ZgL4MVdGUAc-/0/1752545938414?e=1779321600&v=beta&t=8JQwSUc3AlRmDQW0OUcnFo0yZ7NT-58LQ8JFOfsWvGg',
    'https://media.licdn.com/dms/image/v2/D5622AQG9DDbJEO5vPQ/feedshare-shrink_480/B56ZS3DyGFHwAY-/0/1738238018518?e=1779321600&v=beta&t=mKDARP1v-ZLZOnGFqgfCaQXkRgNllSftFUoSl4ANWJU',
    'https://media.licdn.com/dms/image/v2/D5622AQGHa9yZ20Y-GQ/feedshare-shrink_480/feedshare-shrink_480/0/1698090251268?e=1779321600&v=beta&t=y1tSOgi7KRSqm1JApkOoWDrbJzkuPzcYziUX23DgudE',
  ];

  return (
    <section id="writing" className="bg-[linear-gradient(180deg,#f9f3ec_0%,#f4f1ff_100%)] px-4 py-8 md:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mobile-center mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel>Writing</SectionLabel>
            <h2 className="mobile-title mt-6 max-w-xl anton-title title-flow text-[32px] font-black leading-[1.05] tracking-[-.02em] text-[#173f3f] md:text-[40px]">
              Strategic Perspectives & Public Notes.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#78827d] md:text-right">
            Image-led editorial cards with a cleaner blog-style layout.
          </p>
        </div>

        <div className="mobile-two-card-grid grid gap-5 md:grid-cols-3">
          {writingCards.map((card, index) => (
            <button
              key={card.title}
              onClick={() => openDetail('writing')}
              className="writing-card group mobile-card-small overflow-hidden rounded-[24px] border border-[#173f3f]/5 bg-white p-3 text-center shadow-[0_22px_70px_rgba(25,43,49,.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(25,43,49,.12)]"
            >
              <div className="writing-card-image relative h-[170px] overflow-hidden rounded-[24px] bg-[#102b2a]">
                <img
                  src={writingImages[index]}
                  alt={card.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102b2a]/72 via-[#102b2a]/10 to-transparent" />
                <div className="writing-card-copy absolute bottom-4 left-3 right-3 text-center">
                  <h3 className="writing-card-title mx-auto anton-title text-[22px] font-black leading-[1.02] tracking-[-.02em] text-white">
                    {card.title}
                  </h3>
                </div>
              </div>

              <div className="px-2 pb-2 pt-5">
                <p className="writing-card-body text-center text-sm leading-7 text-[#64706b]">{card.body}</p>
                <div className="writing-card-actions mt-5 flex items-center justify-center gap-3">
                  <span className="rounded-full border border-[#173f3f]/10 px-4 py-2 text-[11px] font-black uppercase tracking-[.14em] text-[#7e8782]">
                    Read Note
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0b8f92] text-sm font-black text-white shadow-[0_12px_28px_rgba(11,143,146,.24)] transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaFooter({ openDetail }: { openDetail: (key: DetailKey) => void }) {
  return (
    <section id="connect" className="bg-[linear-gradient(180deg,#f8f3ec_0%,#eef4f8_100%)] px-4 pb-8 pt-8 md:px-8 md:pt-14">
      <div className="hero-water relative mx-auto max-w-6xl overflow-hidden rounded-t-[30px] px-6 py-16 text-center text-white shadow-[0_35px_100px_rgba(17,60,68,.18)] md:px-8">
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-[10px] font-black uppercase tracking-[.25em] text-white/60">Stay Connected</p>
          <h2 className="mt-5 anton-title title-flow-soft text-[40px] font-black leading-[1.02] tracking-[-.02em] md:text-[52px]">
            Let’s Build Meaningful Connections.
          </h2>
          <button
            type="button"
            onClick={() => openDetail('conversation')}
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-black text-[#0b5864] shadow-xl transition hover:-translate-y-1"
          >
            Start a Conversation <ArrowBadge dark />
          </button>
        </div>
      </div>

      <footer className="mx-auto max-w-6xl overflow-hidden rounded-b-[24px] bg-white p-6 shadow-[0_24px_80px_rgba(25,43,49,.06)] md:p-5">
        <div className="grid gap-5 md:grid-cols-[1.3fr_.7fr_.7fr_.7fr]">
          <div>
            <h3 className="max-w-sm anton-title text-[22px] font-black leading-tight text-[#173f3f]">
              Capt. G.S. Rathee — leadership, aviation, and public purpose.
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#65716b]">
              Premium portfolio interface designed with ivory spacing, teal depth, glossy cards, and abstract layouts only.
            </p>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.16em] text-[#0b8f92]">Quick Links</p>
            <div className="space-y-2 text-sm text-[#65716b]">
              {['Home', 'About', 'Expertise', 'Experience'].map((x) => <a key={x} href={`#${x.toLowerCase()}`} className="block hover:text-[#0b8f92]">{x}</a>)}
            </div>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.16em] text-[#0b8f92]">Roles</p>
            <div className="space-y-2 text-sm text-[#65716b]">
              {['KHADC', 'BCKIC', 'Aviation', 'Policy'].map((x) => <p key={x}>{x}</p>)}
            </div>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-black uppercase tracking-[.16em] text-[#0b8f92]">Social</p>
            <div className="flex flex-wrap gap-2">
              {['LinkedIn', 'Media', 'Articles'].map((x) => (
                <span key={x} className="rounded-full border border-[#173f3f]/10 px-4 py-2 text-xs font-bold text-[#65716b]">{x}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-[#173f3f]/5 pt-6 text-center text-[11px] uppercase tracking-[.18em] text-[#a2aaa6]">
          © 2026 Capt. G.S. Rathee · Public Policy · Aviation · Global Diplomacy
        </div>
        <div className="mt-4 text-center text-[11px] font-black uppercase tracking-[.22em] text-[#0b8f92]">
          Developed by <span className="text-[#173f3f]">NITI TECHNOLOGIES</span>
        </div>
        <div className="pointer-events-none mt-[-25px] select-none text-center anton-title text-[13vw] font-black leading-none tracking-[-.08em] text-[#173f3f]/[.035]">
          RATHEE
        </div>
      </footer>
    </section>
  );
}

function DetailDrawer({ active, onClose }: { active: DetailKey | null; onClose: () => void }) {
  const content = active ? details[active] : null;

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[2000] bg-[#102b2a]/35 p-3 backdrop-blur-sm md:p-5"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="ml-auto h-full max-w-3xl overflow-y-auto rounded-[28px] bg-[#fffaf1] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#173f3f]/5 bg-[#fffaf1]/90 px-6 py-4 backdrop-blur-xl md:px-9">
              <button onClick={onClose} className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#173f3f] shadow-sm">← Back</button>
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-[#9aa4a0]">Profile Details</span>
            </div>

            <div className="p-6 md:p-5">
              <div className="card-shine relative overflow-hidden rounded-[28px] p-6 text-white md:p-5" style={{ background: content.gradient }}>
                <div className="abstract-grid absolute inset-0 opacity-20" />
                <div className="relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-[.22em] text-white/65">{content.eyebrow}</p>
                  <h1 className="mt-5 anton-title title-flow-soft text-[32px] font-black leading-[1.02] tracking-[-.02em] md:text-[46px]">{content.title}</h1>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/78 md:text-base">{content.subtitle}</p>
                </div>
              </div>

              <div className="mt-8 space-y-5">
                {content.sections.map((section, index) => (
                  <div key={section.heading} className="lux-card-light rounded-[26px] p-6 shadow-[0_18px_60px_rgba(25,43,49,.05)] md:p-6" style={{ background: index % 2 === 0 ? 'linear-gradient(135deg,#fffdf8,#eef8f5)' : 'linear-gradient(135deg,#fff8ef,#f3eefc)' }}>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-black text-white" style={{ background: content.accent }}>
                        {index + 1}
                      </span>
                      <h2 className="anton-title text-[22px] font-black text-[#173f3f]">{section.heading}</h2>
                    </div>
                    <p className="text-sm leading-8 text-[#65716b] md:text-base">{section.body}</p>
                    {section.points && (
                      <div className="mt-6 grid gap-3 md:grid-cols-3">
                        {section.points.map((point) => (
                          <div key={point} className="rounded-2xl bg-[#f4f1e9] px-4 py-3 text-xs font-bold text-[#56635e]">
                            {point}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDetail, setActiveDetail] = useState<DetailKey | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDetail = useMemo(() => (key: DetailKey) => setActiveDetail(key), []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ee] font-sans text-[#173f3f]">
      <AppStyles />
      <NavBar scrolled={scrolled} />
      <Hero openDetail={openDetail} />
      <AboutSection openDetail={openDetail} />
      <WhySection openDetail={openDetail} />
      <ExpertiseSection openDetail={openDetail} />
      <ExperienceSection openDetail={openDetail} />
      <TestimonialsSection />
      <GallerySection />
      <WritingSection openDetail={openDetail} />
      <CtaFooter openDetail={openDetail} />
      <DetailDrawer active={activeDetail} onClose={() => setActiveDetail(null)} />
    </main>
  );
}
