// Mock data for InnovInfo website

export const heroData = {
  title: "Transform Your Growth with AI-Powered Coaching",
  subtitle: "Struggling to Scale Your Business Without Burning Out Your Team?",
  description: "NexByte Solutions helps startups, MSMEs, and ambitious businesses accelerate growth, streamline operations, and scale confidently—combining people-first coaching with practical AI solutions.",
  ctaText: "Claim Your Complimentary Strategy Session",
  ctaSubtext: "Limited slots—no obligation, risk-free consultation"
};

export const statsData = [
  { number: "200+", label: "Professionals Coached" },
  { number: "10+", label: "Product Teams Transformed" },
  { number: "40%", label: "Cost Savings Achieved" },
  { number: "10+", label: "AI-Powered SaaS Products" }
];

// Core Services Data
export const coreServicesData = [
  {
    id: 1,
    title: "Strategic Coaching & Mentoring",
    slug: "strategic-coaching",
    description: "Build future-ready teams and accelerate results with proven coaching methodologies.",
    features: ["Feedforward Coaching", "Shift-Left Thinking", "Team Alignment", "Leadership Development"],
    icon: "Users"
  },
  {
    id: 2,
    title: "Digital Transformation Consulting",
    slug: "digital-transformation",
    description: "Find and fix workflow bottlenecks with practical AI-powered solutions.",
    features: ["Workflow Optimization", "AI Integration", "Process Automation", "Change Management"],
    icon: "Zap"
  },
  {
    id: 3,
    title: "Agile Project Leadership",
    slug: "agile-leadership",
    description: "Deliver projects faster with expert agile facilitation and MVP roadmaps.",
    features: ["Sprint Management", "Stakeholder Alignment", "Rapid MVP Launch", "Risk Mitigation"],
    icon: "Target"
  }
];

// Tech-Driven Solutions Data
export const techServicesData = [
  {
    id: 4,
    title: "SaaS & Product Development",
    slug: "saas-development",
    description: "Rapid MVP creation and custom digital tools for operational impact.",
    features: ["MVP Development", "Custom Solutions", "Scalable Architecture", "Market Validation"],
    icon: "Code"
  },
  {
    id: 5,
    title: "AI-Enabled Process Optimization",
    slug: "ai-optimization",
    description: "Cut costs, boost efficiency, and automate routine work with AI solutions.",
    features: ["Process Reengineering", "Cost Reduction", "Workflow Automation", "ROI Optimization"],
    icon: "Brain"
  },
  {
    id: 6,
    title: "Team Empowerment & Workflow Automation",
    slug: "team-empowerment",
    description: "Leadership programs and automation for high-velocity performance.",
    features: ["Leadership Training", "Culture Building", "Performance Optimization", "Engagement"],
    icon: "Rocket"
  }
];

// Combined services for legacy compatibility
export const servicesData = [...coreServicesData, ...techServicesData];

export const testimonialsData = [
  {
    id: 1,
    text: "Thanks to NexByte's hands-on support, we saw changes within weeks. They genuinely care about our results.",
    author: "Founder",
    company: "Proinspec",
    rating: 5
  },
  {
    id: 2,
    text: "Priya's coaching turned our chaos into focus—we delivered in weeks, not months.",
    author: "Product Manager",
    company: "Tech Startup",
    rating: 5
  },
  {
    id: 3,
    text: "We automated core operations and saved 40% on costs—our team is now future-proof.",
    author: "Operations Director",
    company: "MSME Client",
    rating: 5
  }
];

export const aboutData = {
  founder: {
    name: "Priya Balasubramanian",
    title: "Founder & Strategic Delivery Coach",
    subtitle: "Managing Director, InnovInfo Tech (NexByte Solutions Unit)",
    experience: "20+ years leading technology, project delivery, and innovation initiatives",
    specialties: [
      "Feedforward coaching methodology",
      "Shift-Left thinking",
      "AI-driven productivity",
      "Agile transformation"
    ],
    awards: [
      "2023 Client Enabling Award Winner",
      "IEEE/PMI Mentor",
      "Women's Tech Leadership Advocate"
    ],
    bio: "My career began helping high-potential teams overcome delivery chaos and stagnation. I saw firsthand the power of people-first frameworks and structured feedback—transforming reactive problem-solving into intentional, scalable growth."
  },
  mission: "To unlock high-velocity performance and measurable results for teams, founders, and leaders—leveraging coaching, digital agility, and AI-powered solutions.",
  vision: "To empower businesses to achieve sustainable growth and continuous innovation through people-first coaching and digital transformation.",
  values: [
    { letter: "E", title: "Empowering People", description: "We put human potential at the heart of every solution" },
    { letter: "L", title: "Lean & Pattern-First", description: "We build only what matters—leveraging proven frameworks" },
    { letter: "A", title: "Agile Mindset", description: "We embrace change, act proactively, and foster continuous learning" },
    { letter: "S", title: "Sustainable Success", description: "We focus on solutions that create lasting value" },
    { letter: "T", title: "Transparency", description: "We champion radical honesty and clear metrics" },
    { letter: "I", title: "Innovation for Impact", description: "We deliver tools that drive measurable progress" },
    { letter: "C", title: "Continuous Reskilling", description: "We never stop learning or adapting" }
  ]
};

export const contactData = {
  phone: "+91 98-4040-8480",
  email: "priyab@innovinfo.com",
  linkedin: "priya-coach-consultant",
  companies: {
    innovinfo: "https://www.linkedin.com/company/innovinfotech/",
    nexbyte: "https://www.linkedin.com/company/nexbyteiq/"
  },
  location: "Coimbatore, Tamil Nadu, India",
  office: {
    address: "Coimbatore, Tamil Nadu, India",
    hours: "Mon-Fri: 9:00 AM - 6:00 PM IST"
  }
};

// Why InnovInfo Section Data
export const whyInnovInfoData = {
  title: "Why InnovInfo?",
  subtitle: "Coaching is our passion—Digital innovation is our profession.",
  description: "We uniquely bridge the gap between people and technology to unlock measurable business momentum.",
  points: [
    {
      title: "Strategic Delivery Coaching",
      description: "Drive high-velocity execution with proven feedforward and shift-left frameworks."
    },
    {
      title: "AI-Powered Digital Solutions", 
      description: "Automation and tools designed for scale—no unnecessary lock-ins."
    },
    {
      title: "Integrated Growth Ecosystems",
      description: "Unified people-tech strategies amplify your business impact."
    }
  ]
};

// Who We Serve Section Data
export const whoWeServeData = {
  title: "Who We Serve",
  subtitle: "Tailored solutions for every growth stage",
  segments: [
    {
      title: "Startups & Early-Stage Ventures",
      description: "Launch AI-powered MVPs—fast validation, lean execution",
      features: [
        "Launch AI-powered MVPs—fast validation, lean execution",
        "Align teams with pioneering feedforward coaching", 
        "Optimize costs and scale without added complexity"
      ],
      icon: "Rocket"
    },
    {
      title: "MSMEs (Micro, Small & Medium Enterprises)",
      description: "Affordable, business-friendly digital transformation",
      features: [
        "Affordable, business-friendly digital transformation",
        "Automate repetitive processes to boost productivity",
        "Leadership coaching for a future-ready, growth mindset"
      ],
      icon: "Building"
    },
    {
      title: "Established Businesses",
      description: "Integrate advanced AI for data-driven efficiency",
      features: [
        "Integrate advanced AI for data-driven efficiency",
        "Executive coaching to lead company-wide transformation",
        "Custom SaaS solutions—modernize legacy systems, stay competitive"
      ],
      icon: "TrendingUp"
    }
  ]
};

// Success Stories Section Data
export const successStoriesData = {
  title: "Success Stories",
  subtitle: "Real transformations, measurable results",
  stories: [
    {
      id: 1,
      title: "ProInspec: Transforming Field Inspections with Smart Automation",
      client: "ProInspec UK",
      industry: "Field Inspection Services",
      challenge: "Facing delays and tedious manual reporting, our client needed a way to streamline their entire field inspection process.",
      solution: "By spearheading the development of ProInspec, we delivered a user-friendly platform that automated report generation, slashed turnaround times by 40%, and empowered teams to work smarter.",
      results: [
        "40% faster reporting",
        "Streamlined operations", 
        "Improved accuracy and compliance",
        "Enhanced team productivity"
      ],
      impact: "ProInspec isn't just another tool—it's a game-changer for fast, efficient field operations."
    }
  ]
};

export const caseStudyData = successStoriesData.stories[0]; // For legacy compatibility