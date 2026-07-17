/**
 * Single source of truth for site copy.
 * Verbatim from fredy-sabuni-website-content.md (v3) — no contractions,
 * facts as written. Edit here to update any page.
 */

export const site = {
  name: "Fredy Sabuni",
  title: "Fredy Sabuni — AI & Fintech Product Leader · Technology Consultant",
  description:
    "Technology consultant in Dar es Salaam with published AI research. Ex-SPENN product manager across 5 African markets, PATH consultant, founder of KinPay.",
  url: "https://fredysabuni.com",
  location: "Dar es Salaam, Tanzania",
  email: "fredmalack15@gmail.com",
  linkedin: "https://linkedin.com/in/fredy-sabuni-0708b593",
  github: "https://github.com/fredsabuni",
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "What I Do", href: "/what-i-do" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
] as const;

export const hero = {
  eyebrow: "AI · FINTECH · REAL ESTATE · CAREER/HR · DIGITAL HEALTH",
  lines: ["Technology", "that works where", "it matters most."],
  accentWord: "works",
  sub: "My name is Fredy Sabuni. I am a technology consultant and product leader from Tanzania. Over the past decade I have written the code, led the teams, and shipped the products — from mobile banking used across five African countries to AI tools that help young people find their path.",
} as const;

export const marquee = [
  "SPENN",
  "PATH",
  "CRDB BANK",
  "NIAJIRI",
  "GSMA WINNER 2017",
  "MOBIAD AFRICA",
  "AZAM MARINE",
  "TAIYUAN UNIVERSITY",
] as const;

export const stats = [
  { target: 5, suffix: "", label: "African markets" },
  { target: 10, suffix: "+", label: "Years shipping" },
  { target: 2, suffix: "", label: "Published AI papers" },
  { target: 1, suffix: "", label: "GSMA hackathon win", display: "GSMA" },
] as const;

export const howIWork = [
  {
    title: "Ship, then sharpen.",
    body: "A perfect roadmap does not survive contact with real users. I get working products into people's hands early, then improve relentlessly.",
  },
  {
    title: "Build for the terrain.",
    body: "A product designed for Silicon Valley bandwidth fails in a Zambian border town. I design for the devices, networks, and habits people actually have.",
  },
  {
    title: "AI where it earns its place.",
    body: "I have published AI research — which is exactly why I refuse to use AI as decoration. I deploy it where it multiplies what people can do.",
  },
  {
    title: "Own the whole stack.",
    body: "I have been the intern, the engineer, the architect, the CTO, and the founder. There is no layer of a product I cannot reason about.",
  },
] as const;

export const process = {
  kicker: "The process",
  title: ["How I take a project", "from idea to shipped."],
  intro:
    "A repeatable path from first conversation to a product in the market. Every step exists to remove ambiguity — so we always know what we are building, why, and when it is done.",
  steps: [
    {
      no: "01",
      title: "Discovery",
      body: "I start with a discovery session to understand the problem, the people it affects, and the business behind it — before anyone talks about features.",
    },
    {
      no: "02",
      title: "Scope & Specification",
      body: "I turn that conversation into a written specification: scope, constraints, and assumptions on paper, so we agree on exactly what we are building before a line of code is written.",
    },
    {
      no: "03",
      title: "Define Done",
      body: "We set the KPIs up front. 'Done' becomes a number we can measure, not a matter of opinion — so everyone knows what success looks like from day one.",
    },
    {
      no: "04",
      title: "Journey & Design",
      body: "I map the customer journey and design the interface around it, screen by screen — how a real person actually moves through the product, not how an org chart imagines it.",
    },
    {
      no: "05",
      title: "Build in Blocks",
      body: "I break the work into independent building blocks and assemble them like Lego, racing to a working MVP so value reaches real users as early as possible.",
    },
    {
      no: "06",
      title: "QA, Test & Iterate",
      body: "I test against the KPIs, fix what breaks, and improve relentlessly. Shipping is the start of the loop, not the end of it.",
    },
  ],
} as const;

export const about = {
  headline: "From Arusha to Shanxi and back — a builder's journey.",
  paragraphs: [
    "I grew up in Arusha, Tanzania, and I have been building things with computers ever since I can remember. My GitHub bio has said the same three words for years: Just do it. That is honestly the best summary of how I work.",
    "I studied Computer Science at the University of Dodoma, then moved to China for my Master's degree in Information and Communication Engineering at Taiyuan University of Technology, where my research focused on deep learning for medical imaging. That work led to two published papers — one on brain tumor classification using visual attention and transfer learning, presented at the ICTC conference in Nanjing, and another on encoder-decoder mechanisms for segmenting stroke lesions. Teaching a machine to find a lesion in a brain scan teaches you something important: precision matters, and so does the person waiting for the result.",
    "Before and after China, I did the full range of jobs that make a well-rounded technologist. I started as a graphics design intern in Arusha. I worked as a systems analyst configuring servers and billing systems. I built Android POS applications for Azam Marine to manage parcel delivery across Tanzania. I served as Chief Technology Officer at MobiAd Africa, where I designed and ran the BambaTunes platform. I co-founded Phinix Tanzania. In 2017, my team won the GSMA Mobile Money Hackathon in Dar es Salaam — the prize was an invitation to Mobile World Congress in Barcelona, where I joined the Mobile Money APIs workshop on accelerating the digital financial ecosystem.",
    "That hackathon turned out to be a signpost. Fintech became my home ground. As a Product Manager at SPENN and SpennX, I worked on mobile banking across Tanzania, Rwanda, Zambia, Nigeria, and Uganda — markets where a product succeeds not because it is clever, but because it works for someone opening their first bank account on an entry-level phone with patchy network coverage.",
    "My work has since grown beyond fintech. As a consultant for PATH, I built modules for a digital tool used by Community Health Workers — including modules for voluntary medical male circumcision (VMMC) and family planning programs. Software like that has to function offline, in the field, where the stakes are real. With the Niajiri team, I contributed to an AI-powered career pathing platform for CRDB Bank and to Niajiri Match, the platform's talent matching product. And I am now championing two ventures I care deeply about: CityBuild, an AI-powered marketplace reinventing construction procurement, and KinPay, a live platform that brings structure and transparency to lending between people who trust each other.",
    "I speak English and Swahili fluently, and enough Chinese to order dinner and negotiate a deal in Taiyuan.",
  ],
  pullquote: "Based in Dar es Salaam. Working anywhere the problem is interesting.",
} as const;

export const services = {
  headline: "Strategy in the boardroom. Fluency in the codebase.",
  intro:
    "Most consultants can give you a strategy deck. Most engineers can give you code. I have spent my career doing both — and the value I bring is in the connection between them. Nothing gets lost in translation, because I speak both languages natively.",
  items: [
    {
      no: "01",
      title: "AI & Machine Learning",
      body: "I hold a Master's degree with published research in deep learning, and I have shipped AI in production — from medical image segmentation to career recommendation systems for enterprise clients. I help organizations figure out where AI genuinely creates value, and then I help them build it.",
      stack: ["Python", "TensorFlow", "Keras", "NLP", "Spark", "Hadoop"],
    },
    {
      no: "02",
      title: "Fintech Product Leadership",
      body: "Mobile banking, payments, merchant tools, mobile money integrations, lending platforms. I have led fintech products across five African markets and won a GSMA hackathon on mobile money APIs. I understand the regulation, the infrastructure, and — most importantly — the user behavior in each market.",
      stack: ["Mobile Banking", "Payments", "Mobile Money", "Merchant Tools", "Lending"],
    },
    {
      no: "03",
      title: "Digital Health & Development Technology",
      body: "Through my consulting work with PATH on Community Health Worker tooling, and my research background in medical AI, I know how to build for low-connectivity, high-stakes environments where software failure is not an option.",
      stack: ["Offline-First", "CHW Tooling", "Medical AI", "Field Systems"],
    },
    {
      no: "04",
      title: "Full-Stack Product & Engineering Advisory",
      body: "Fractional product leadership, system architecture, technical due diligence, and agile delivery. I have been a CTO, a co-founder, a system architect, and a project manager — I can step into whichever seat your team is missing.",
      stack: ["Fractional PM", "Architecture", "Due Diligence", "Agile Delivery"],
    },
  ],
} as const;

export type Experience = {
  role: string;
  org: string;
  meta: string;
  period?: string;
  body: string;
  tag: string;
};

export const experience = {
  headline: "Ten years. Three industries. One approach: just do it.",
  roles: [
    {
      role: "Product Manager",
      org: "SPENN / SpennX",
      meta: "Tanzania · Rwanda · Zambia · Nigeria · Uganda",
      body: "Product strategy and delivery for a mobile banking platform built to give everyone equal access to financial services. Led agile delivery across engineering, design, and in-market teams; adapted the product for five different regulatory and consumer environments; worked across consumer banking and merchant experiences.",
      tag: "Fintech",
    },
    {
      role: "Consultant",
      org: "PATH",
      meta: "Digital Health",
      body: "Consulted on building modules for a Community Health Worker digital tool — strengthening how frontline workers collect data, follow up with patients, and connect communities to the health system. Delivered modules supporting voluntary medical male circumcision (VMMC) and family planning programs, designed for offline-first, field conditions where reliability is non-negotiable.",
      tag: "Health",
    },
    {
      role: "AI & Product Contributor",
      org: "Niajiri Platform × CRDB Bank",
      meta: "AI · Workforce Development",
      body: "Part of the Niajiri team behind an AI-powered career pathing solution for CRDB Bank, helping young talent discover and prepare for careers. Also worked on Niajiri Match, the platform's talent-to-opportunity matching product, and built the open-source Niajiri CV Builder in Python. Niajiri won Best Ed-Tech Startup at the Global Startup Awards Africa in 2023.",
      tag: "AI",
    },
    {
      role: "Founder",
      org: "KinPay",
      meta: "kinpay.me · Live",
      body: "Lending between friends and family is one of the most common financial experiences in the world, and one of the most poorly handled. KinPay makes it structured, transparent, and frictionless — agreements, schedules, and accountability for the loans that usually live in chat messages and memory.",
      tag: "Fintech",
    },
    {
      role: "Founding Team",
      org: "CityBuild",
      meta: "citybuild.ai · Early Access",
      body: "CityBuild is turning construction materials procurement from a relationship-driven black box into a real-time, AI-powered marketplace. Its AI reads project plans the moment a permit is filed, generates trade-specific material lists automatically, runs competitive bidding around the clock, and locks pricing against verified funding — so contractors, subcontractors, owners, and banks all operate with full transparency.",
      tag: "AI",
    },
    {
      role: "Chief Technology Officer",
      org: "MobiAd Africa",
      meta: "2017–2019",
      body: "Owned the company's entire technology infrastructure, including the design, development, and operation of the BambaTunes application — with REST APIs providing standardised access to customer and merchant mobile money wallets.",
      tag: "Leadership",
    },
    {
      role: "Software Engineer",
      org: "Azania Group & Azam Marine",
      meta: "2020",
      body: "Designed and built Android and iOS business management applications for Azania Group, and an Android POS application managing parcel delivery for Azam Marine across Tanzania — architecture, database design, REST APIs, and user acceptance testing, end to end.",
      tag: "Engineering",
    },
    {
      role: "Earlier roles",
      org: "Epitome · Phinix · Uhuruone · Clalon",
      meta: "Project management · System architecture",
      body: "Project Manager & System Architect at Epitome Innovations · Co-founder of Phinix Tanzania · Systems Analyst at Uhuruone · Project management at Clalon Technologies, delivering network and security installations for clients including NMB Bank.",
      tag: "Foundations",
    },
  ] satisfies Experience[],
  publications: [
    {
      authors: "Guy-Fernand, K. N., Zhao, J., Sabuni, F. M., Wang, J.",
      title:
        "Classification of Brain Tumor Leveraging Goal-Driven Visual Attention with the Support of Transfer Learning.",
      venue: "2020 Information Communication Technologies Conference (ICTC), Nanjing, China.",
      doi: "10.1109/ICTC49638.2020.9123249",
    },
    {
      authors: "Sabuni, F. M., Li, F., Kazihise, N. G. F.",
      title: "Guiding Mechanism for Encoder-Decoder Leverage for Segmentation of Stroke Lesions.",
      venue: "IJSER Research, May 2020.",
      doi: null,
    },
  ],
  education: [
    {
      degree: "MSc, Information & Communication Engineering",
      school: "Taiyuan University of Technology, Shanxi, China",
      period: "2017–2020",
      note: "Research focus: deep learning for medical image segmentation.",
    },
    {
      degree: "BSc, Computer Science",
      school: "University of Dodoma, Tanzania",
      period: "2011–2014",
      note: "",
    },
  ],
  recognition: [
    {
      title: "Winner, GSMA Mobile Money Hackathon",
      detail: "Dar es Salaam, 2017. Awarded participation at Mobile World Congress 2018, Barcelona.",
    },
    {
      title: "Big Data Skills Competition",
      detail: "Xi'an, China, 2019. Hadoop cluster deployment, Spark, Hive, HBase, and web data mining.",
    },
  ],
} as const;

export type Project = {
  name: string;
  tag: string;
  status?: string;
  href?: string;
  body: string;
  group: string;
};

export const projects = {
  groups: [
    {
      name: "Ventures",
      items: [
        {
          name: "KinPay",
          tag: "Fintech",
          status: "Live",
          href: "https://kinpay.me",
          body: "Lending between friends and family is one of the most common financial experiences in the world, and one of the most poorly handled. KinPay makes it structured, transparent, and frictionless.",
          group: "Ventures",
        },
        {
          name: "CityBuild",
          tag: "AI · Construction",
          status: "Early Access",
          href: "https://citybuild.ai",
          body: "An AI-powered marketplace reinventing construction procurement. AI reads project plans the moment a permit is filed, generates material lists automatically, runs competitive bidding 24/7, and locks pricing against verified funding — replacing phone calls and gut instinct with transparency at every step.",
          group: "Ventures",
        },
      ],
    },
    {
      name: "Health",
      items: [
        {
          name: "Community Health Worker Modules",
          tag: "Digital Health · with PATH",
          body: "Modules built for a digital tool used by Community Health Workers, including voluntary medical male circumcision (VMMC) and family planning modules — helping frontline workers register clients, track follow-ups, and deliver services reliably in offline, low-resource settings.",
          group: "Health",
        },
      ],
    },
    {
      name: "Careers & Talent",
      items: [
        {
          name: "CRDB × Niajiri AI Career Path",
          tag: "AI · Enterprise",
          body: "An AI-powered career pathing solution built with the Niajiri team for CRDB Bank, one of Tanzania's largest banks — helping young talent discover, prepare for, and progress along career paths.",
          group: "Careers & Talent",
        },
        {
          name: "Niajiri Match",
          tag: "AI · Talent Platform",
          body: "Niajiri's talent matching product, connecting entry-level candidates to the right opportunities — pairing employer needs with candidate skills instead of leaving both sides to guess.",
          group: "Careers & Talent",
        },
        {
          name: "Niajiri CV Builder",
          tag: "Open Source",
          href: "https://github.com/fredsabuni/niajiri-cv-builder",
          body: "A Python tool helping entry-level talent present themselves professionally.",
          group: "Careers & Talent",
        },
      ],
    },
    {
      name: "Digital Platforms & Brand",
      items: [
        {
          name: "Ideias Design",
          tag: "Web Platform",
          href: "https://ideias.co.uk",
          body: "The digital home of Ideias, a London-based, UX-led brand and event experience studio whose portfolio spans CoinDesk Consensus, the F1 Paddock Club, Advertising Week — and the SPENN and SpennX brands.",
          group: "Digital Platforms & Brand",
        },
        {
          name: "Thrive Boundlessly",
          tag: "Digital Platform · with WhyLead",
          body: "A digital product built with WhyLead, the Dar es Salaam-based leadership development company behind the Thrive in the Middle program, trusted by organizations including the Malala Fund. Extending WhyLead's mission — empowering leaders, teams, and cultures to thrive — into a digital experience.",
          group: "Digital Platforms & Brand",
        },
        {
          name: "BambaTunes",
          tag: "Platform",
          body: "Music platform with mobile money wallet integration, designed, built, and operated during my time as CTO of MobiAd Africa.",
          group: "Digital Platforms & Brand",
        },
      ],
    },
  ],
} as const;

export const contact = {
  headline: "Let us build something that matters.",
  body: "I take on a limited number of consulting engagements in AI strategy, fintech product leadership, and digital development work. If you are working on something ambitious — in African tech or anywhere else — I would be glad to hear about it.",
  channels: [
    { label: "Email", value: "fredmalack15@gmail.com", href: "mailto:fredmalack15@gmail.com" },
    { label: "LinkedIn", value: "fredy-sabuni", href: "https://linkedin.com/in/fredy-sabuni-0708b593" },
    { label: "GitHub", value: "fredsabuni", href: "https://github.com/fredsabuni" },
  ],
  meta: {
    location: "Dar es Salaam, Tanzania (UTC+3) · Available remotely worldwide",
    languages: "English · Swahili · Chinese (conversational)",
  },
} as const;
