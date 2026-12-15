import courseProject from "./thesis-projects-pdf/course-project.pdf?url";
import industrialReport from "./thesis-projects-pdf/industrial-report.pdf?url";
import mscThesis from "./thesis-projects-pdf/msc-thesis.pdf?url";
import semesterProject from "./thesis-projects-pdf/semester-project.pdf?url";
import thesisPoster from "./thesis-projects-pdf/thesis-poster.pdf?url";
import bscProject from "./thesis-projects-pdf/bsc-project.pdf?url";

import { TProject } from "./types";

/* export const research = [
  {
    icon: "shield",
    title: "Protective textiles",
    text: "Material development and performance against thermal, chemical and mechanical hazards, including durability after laundering, ageing and use.",
  },
  {
    icon: "activity",
    title: "Smart & sensor-integrated textiles",
    text: "Functional materials, sensing integration and reliability of textile-based monitoring and alert applications.",
  },
  {
    icon: "layers",
    title: "Cellulosic textile finishing",
    text: "Effects of chemical and mechanical treatments on strength, dimensional stability and wet performance.",
  },
  {
    icon: "recycle",
    title: "Recycled & regenerated cellulose",
    text: "Wet processing, material modification and functionalization for advanced textile applications.",
  },
  {
    icon: "flask",
    title: "Testing & performance evaluation",
    text: "Systematic assessment of physical, mechanical, fastness and durability properties.",
  },
]; */

export const research = [
  {
    icon: "shield",
    title: "Protective & High-Performance Textiles",
    text: "Development and evaluation of advanced textile materials offering protection against thermal, chemical and mechanical hazards while maintaining durability, comfort and functionality.",
  },
  {
    icon: "activity",
    title: "Smart, Wearable & Sensor-Integrated Textiles",
    text: "Integration of conductive materials, flexible sensors and electronic components into textile structures for wearable monitoring, sensing and intelligent clothing applications.",
  },
  {
    icon: "layers",
    title: "Carbon Fibre-Reinforced Composites & Advanced Textile Materials",
    text: "Investigation of fibre–matrix interactions, structural reinforcement and mechanical performance of lightweight carbon fibre composites and advanced textile materials.",
  },
  {
    icon: "layers",
    title: "Geotextiles & Functional Technical Textiles",
    text: "Development and performance assessment of engineered textile structures for filtration, drainage, reinforcement, separation and environmental protection applications.",
  },
  {
    icon: "flask",
    title: "Advanced Chemical & Mechanical Textile Finishing",
    text: "Exploration of chemical treatments, mechanical finishing and surface modification techniques to enhance textile functionality, durability and performance.",
  },
  {
    icon: "recycle",
    title: "Sustainable, Recycled & Regenerated Fibres (Cellulosic & Synthetic)",
    text: "Investigation of fibre recycling, regeneration and sustainable processing of cellulosic and synthetic materials to improve resource efficiency and support textile circularity.",
  },
  {
    icon: "flask",
    title: "Testing & Performance Evaluation",
    text: "Systematic evaluation of physical, mechanical, thermal and functional textile properties using standardised testing methods to assess quality, reliability and long-term durability.",
  },
];

// export const projects: TProject[] = [
//   {
//     type: "Industrial",
//     title: "Stone-free, water-free enzyme wash for denim",
//     place: "Columbia Washing Plant Ltd. · M&J Group",
//     scope: "30,000-piece order",
//     description:
//       "Compared pumice-stone/cellulase and garnet-based activator (KKT)/cellulase washes using AATCC and ASTM methods. Evaluated fastness, tensile and tear strength, elastic recovery and seam strength.",

//     images: [
//       {
//         src: "images/columbia/image-1.webp",
//         alt: "Denim washing process",
//       },
//       {
//         src: "images/columbia/image-2.webp",
//         alt: "Material used in the washing study",
//       },
//       {
//         src: "images/columbia/image-3.webp",
//         alt: "Tonello industrial washing machine",
//       },
//     ],

//     metrics: [
//       ["30% → 10%", "Fabric strength loss"],
//       ["392 → 433 N", "Warp tensile strength"],
//       ["85% → 95%", "Elastic recovery"],
//       ["~68% lower", "Running cost per garment (125–210 to 40–65 BDT)"],
//     ],
//   },

//   {
//     type: "Industrial",
//     title: "Shade-variation control in cotton-spandex woven fabrics",
//     place: "Hamid Fabrics Ltd. · Mahin Group",
//     scope: "861,891 yd · USD 2.0 M order",
//     description:
//       "Reviewed cold-pad-batch and Thermosol settings; added a two-layer chloroprene-rubber coating to padder rollers, reduced pad pressure, and introduced an SOP and operator training. Before/after comparison with concurrent controls.",
//     images: [
//       {
//         src: "images/hamid-fabrics/image-1.webp",
//         alt: "Denim washing process",
//       },
//       {
//         src: "images/hamid-fabrics/image-2.webp",
//         alt: "Material used in the washing study",
//       },
//       {
//         src: "images/hamid-fabrics/image-3.webp",
//         alt: "Tonello industrial washing machine",
//       },
//     ],
//     metrics: [
//       ["1.37% → 0.16%", "Compensation fabric"],
//       ["1.5 → 1.0 bar", "Pad pressure"],
//     ],
//   },
//   {
//     type: "Industrial",
//     title: "Color-bleed control in pigment printing",
//     place: "SIM Fabrics Ltd. · SIM Group",
//     scope: "300,000 yd · USD 450,000 order",
//     description:
//       "Compared acrylic and polyurethane binders with five thickeners (10 recipes) on 100 m of 120 gsm cotton poplin. Assessed fastness, strength and crease recovery. The full order was delivered without bleeding problems.",
//     images: [
//       {
//         src: "images/sim-fabrics/image-1.webp",
//         alt: "Denim washing process",
//       },
//       {
//         src: "images/sim-fabrics/image-2.webp",
//         alt: "Material used in the washing study",
//       },
//     ],
//     metrics: [
//       ["3–4 → 4–5", "Wet fastness grade"],
//       ["67% lower", "Paste cost vs alginate"],
//     ],
//   },
//   {
//     type: "Academic",
//     title: "Recycling garments and high-performance textiles",
//     place: "Hochschule Niederrhein",
//     scope: "MSc semester project · 7-author report",
//     description:
//       "Contributed chapters on open- and closed-loop recycling, mechanical and chemical recycling, cotton/polyester separation, lyocell regeneration, Ecoalf and fishing-net recycling (Canadian harbor case). Supervisor: Prof. Dr. Markus Muschkiet.",
//     metrics: [],
//   },
//   {
//     type: "Academic",
//     title: "Light-emitting textiles as an alert system in cars",
//     place: "Hochschule Niederrhein",
//     scope: "MSc course project · 8-student concept study",
//     description:
//       "Responsible for conceptual design and rating materials and processes on technology and cost: warp-knitted polyester, optical fibre, laser light source, nano and fire-retardant finishing. Concept study, not laboratory research. Supervisor: Prof. Dr.-Ing. Wilhelm-Alexander Büsgen.",
//     metrics: [],
//   },
// ];

export type Project = {
  type: "Academic" | "Industrial";
  title: string;
  place: string;
  scope: string;
  description: string;

  images?: {
    src: string;
    alt: string;
  }[];

  metrics: [string, string][];

  pdf?: string;
  poster?: string;
  pdfLabel?: string;
};

export const projects: TProject[] = [
  // ==========================================
  // 01. Master's Thesis
  // ==========================================

  {
    type: "Academic",

    title:
      "Significance of Value Addition Process in Textile Products and the Transparency & Traceability in Sustainable Supply Chain as Marketing Strategy",

    place: "Hochschule Niederrhein · Germany",

    scope: "Master's Thesis · 103 pages",

    description:
      "Investigated the role of value addition in textile products and how transparency and traceability in sustainable supply chains can support marketing strategies. Examined product functionality, quality performance and sustainability communication.",

    pdf: mscThesis,

    poster: thesisPoster,

    pdfLabel: "View Thesis PDF",

    metrics: [],
  },

  // ==========================================
  // 02. Industrial Research Report
  // ==========================================

  {
    type: "Industrial",

    title:
      "Experimental Studies on Finishing and Coloration of Cellulosic Textiles",

    place: "Columbia Washing Plant · Hamid Fabrics · SIM Fabrics",

    scope: "Industrial Comparative Studies · 7 pages",

    description:
      "Three industrial comparative studies investigating the effects of denim washing, pigment printing and dyeing processes on fabric strength, wet performance, durability and production efficiency.",

    pdf: industrialReport,

    poster: industrialReport,

    pdfLabel: "View Industrial Report",

    metrics: [],
  },

  // ==========================================
  // 03. Master's Semester Project
  // ==========================================

  {
    type: "Academic",

    title: "Recycling Garments and High-Performance Textiles",

    place: "Hochschule Niederrhein · Germany",

    scope: "MSc Semester Project · 7-author report · 104 pages",

    description:
      "Contributed chapters on open- and closed-loop recycling, mechanical and chemical recycling, cotton/polyester separation, lyocell regeneration, Ecoalf and fishing-net recycling, including a Canadian harbor case study. Supervisor: Prof. Dr. Markus Muschkiet.",

    pdf: semesterProject,

    poster: semesterProject,

    pdfLabel: "View Project Report",

    metrics: [],
  },

  // ==========================================
  // 04. Master's Course Project
  // ==========================================

  {
    type: "Academic",

    title: "Light-Emitting Textiles as an Alert System in Cars",

    place: "Hochschule Niederrhein · Germany",

    scope: "MSc Course Project · 8-student concept study · 37 pages",

    description:
      "Responsible for conceptual design and evaluation of materials and manufacturing processes based on technology and cost, including warp-knitted polyester, optical fibre, laser light sources, nano-finishing and fire-retardant finishing. Supervisor: Prof. Dr.-Ing. Wilhelm-Alexander Büsgen.",

    pdf: courseProject,

    poster: courseProject,

    pdfLabel: "View Project Report",

    metrics: [],
  },

  // ==========================================
  // 05. Columbia Washing Plant
  // ==========================================

  {
    type: "Industrial",

    title: "Stone-free, water-free enzyme wash for denim",

    place: "Columbia Washing Plant Ltd. · M&J Group",

    scope: "30,000-piece order",

    description:
      "Compared pumice-stone/cellulase and garnet-based activator (KKT)/cellulase washes using AATCC and ASTM methods. Evaluated fastness, tensile and tear strength, elastic recovery and seam strength.",

    images: [
      {
        src: "images/columbia/image-1.webp",
        // alt: "Denim washing process",
        alt: "Tonello Industrial Wash Machine",
      },
      {
        src: "images/columbia/image-2.webp",
        // alt: "Material used in the washing study",
        alt: "Cellulase Activator (KKT Powder)",
      },
      {
        src: "images/columbia/image-3.webp",
        alt: "Stone Washing",
      },
    ],

    metrics: [
      ["30% → 10%", "Fabric strength loss"],
      ["392 → 433 N", "Warp tensile strength"],
      ["85% → 95%", "Elastic recovery"],
      ["~68% lower", "Running cost per garment (125–210 to 40–65 BDT)"],
    ],
  },

  // ==========================================
  // 06. Hamid Fabrics
  // ==========================================

  {
    type: "Industrial",

    title: "Shade-variation control in cotton-spandex woven fabrics",

    place: "Hamid Fabrics Ltd. · Mahin Group",

    scope: "861,891 yd · USD 2.0 M order",

    description:
      "Reviewed cold-pad-batch and Thermosol settings; added a two-layer chloroprene-rubber coating to padder rollers, reduced pad pressure, and introduced an SOP and operator training. Before/after comparison with concurrent controls.",

    images: [
      {
        src: "images/hamid-fabrics/image-1.webp",
        // alt: "Hamid Fabrics shade variation study",
        alt: "Coated Padder For Dyeing Uniformity",
      },
      {
        src: "images/hamid-fabrics/image-2.webp",
        // alt: "Cotton-spandex fabric dyeing study",
        alt: "C.P.B. Dyeing Machine",
      },
      {
        src: "images/hamid-fabrics/image-3.webp",
        // alt: "Hamid Fabrics industrial process",
        alt: "Thermosol Dyeing Machine",
      },
    ],

    metrics: [
      ["1.37% → 0.16%", "Compensation fabric"],
      ["1.5 → 1.0 bar", "Pad pressure"],
    ],
  },

  // ==========================================
  // 07. SIM Fabrics
  // ==========================================

  {
    type: "Industrial",

    title: "Color-bleed control in pigment printing",
    // title: "Curing machine",

    place: "SIM Fabrics Ltd. · SIM Group",

    scope: "300,000 yd · USD 450,000 order",

    description:
      "Compared acrylic and polyurethane binders with five thickeners (10 recipes) on 100 m of 120 gsm cotton poplin. Assessed fastness, strength and crease recovery. The full order was delivered without bleeding problems.",

    images: [
      {
        src: "images/sim-fabrics/image-1.webp",
        // alt: "SIM Fabrics pigment printing study",
        alt: "Rotary Printing Machine",
      },
      {
        src: "images/sim-fabrics/image-2.webp",
        // alt: "Color-bleed control study samples",
        alt: "Curing Machine",
      },
    ],

    metrics: [
      ["3–4 → 4–5", "Wet fastness grade"],
      ["67% lower", "Paste cost vs alginate"],
    ],
  },
];

export const experience = [
  {
    company: "Harmonic Textile Mills (Pvt.) Ltd.",
    role: "Business Development Director, Technical & Product Development Lead",
    date: "Oct 2025 – Present",
    current: true,
    details: [
      "Coordinate buyer technical specifications, quality expectations and sustainability requirements with R&D and manufacturing teams.",
      "Ensure technical and quality compliance of denim processing.",
    ],
  },
  {
    company: "SIM Fabrics Ltd. · SIM Group",
    role: "Senior Manager, Fabric Development & Technical Operations Co-ordination",
    date: "Aug 2024 – Oct 2025",
    details: [
      "Resolved processing and quality issues and provided after-sales technical support.",
      "Worked with R&D on technical and sustainability solutions.",
    ],
  },
  {
    company: "Hamid Fabrics Ltd. · Mahin Group",
    role: "Deputy Manager, Wet Processing & Technical Quality Operations Co-ordination",
    date: "Mar 2021 – Jan 2024",
    details: [
      "Led work with R&D, dyeing, finishing and production teams on fabric construction, process parameters, quality performance and sustainability.",
      "Resolved pre- and post-sales technical issues involving fabric quality and processing performance.",
    ],
  },
  {
    company: "Nice Denim Mills Ltd. · SAAD Group",
    role: "Assistant Manager, Denim Technical Processing & Co-ordination with R&D",
    date: "Feb 2020 – Jan 2021",
    details: [
      "Translated client needs into R&D frameworks and resolved technical production issues.",
    ],
  },
  {
    company: "Zaber & Zubair Fabrics Ltd. · Noman Group",
    role: "Jr. Executive, Fabric Process Engineering & Fabric Development",
    date: "Aug 2015 – Mar 2018",
    details: [
      "Drove technical strategy and cross-functional ideation from weaving through finishing.",
      "Coordinated buyer technical requirements with R&D across weaving, pretreatment, color processing, printing and finishing quality.",
    ],
  },
  {
    company: "Columbia Washing & Apparel Ltd. · M&J Group",
    role: "Management Trainee, Denim Wet & Dry Process Developments",
    date: "Dec 2014 – Jul 2015",
    details: ["Followed denim wash processes and prototype development."],
  },
];
/* export const education = [
  {
    degree: "MSc, Management of Textile Trade & Technology",
    university: "Hochschule Niederrhein – University of Applied Sciences",
    location: "Mönchengladbach, Germany",
    date: "Mar 2018 – Jan 2020",
    grade: "2.6 / 4.00 (German grading system, as stated in CV)",
    work: "Thesis: Significance of Value Addition Process in Textile Products and the Transparency & Traceability in Sustainable Supply Chain, as Marketing Strategy",
    supervisor: "Prof. Dr. Boris Mahltig",
  },
  {
    degree: "BSc, Textile Engineering",
    university: "Bangladesh University of Textiles (BUTEX)",
    location: "Dhaka, Bangladesh",
    date: "Feb 2010 – Dec 2014",
    grade: "CGPA 3.55 / 4.00",
    work: "Project: Effect of Different Types of Thickener in Binder on Cotton Fabric Quality During Printing Process.",
    supervisor: "Prof. Dr. Rasheda Begum Dina",
    award: "Academic merit scholarship every year.",
  },
]; */
export const education = [
  // ==========================================
  // 01. Master's Degree
  // ==========================================
  {
    degree: "MSc, Management of Textile Trade & Technology",

    university:
      "Hochschule Niederrhein – University of Applied Sciences",

    location: "Mönchengladbach, Germany",

    date: "Mar 2018 – Jan 2020",

    grade: "2.6 / 4.00 (German grading system, as stated in CV)",

    work:
      "Thesis: Significance of Value Addition Process in Textile Products and the Transparency & Traceability in Sustainable Supply Chain, as Marketing Strategy",

    supervisor: "Prof. Dr. Boris Mahltig",

    pdf: mscThesis,
  },

  // ==========================================
  // 02. Bachelor's Degree
  // ==========================================
  {
    degree: "BSc, Textile Engineering",

    university: "Bangladesh University of Textiles (BUTEX)",

    location: "Dhaka, Bangladesh",

    date: "Feb 2010 – Dec 2014",

    grade: "CGPA 3.55 / 4.00",

    work:
      "Project: Effect of Different Types of Thickener in Binder on Cotton Fabric Quality During Printing Process.",

    supervisor: "Prof. Dr. Rasheda Begum Dina",

    award: "Academic merit scholarship every year.",

    pdf: bscProject,
  },
];
export const skills = [
  {
    title: "Textile processes",
    items: [
      "Fabric composition engineering",
      "Weaving",
      "Pretreatments",
      "Cold pad batch & Thermosol dyeing",
      "Rotary printing",
      "Stentering & heat setting",
      "Mechanical finishing",
      "Denim washing",
      "Laboratory test methods",
    ],
  },
  {
    title: "Data & analytical tools",
    items: [
      "Microsoft Excel & Office",
      "Power BI (basic)",
      "SQL (basic)",
      "ERP systems",
      "Farnsworth-Munsell 100 Hue test (total error score: 16)",
    ],
  },
  {
    title: "Languages",
    items: [
      "Bengali — Native",
      "English — PTE Academic 79",
      "German — Limited working proficiency",
    ],
  },
];
export const gallery = [
  {
    file: "paris-textile-fair",
    title: "Textile Fair",
    caption: "Paris Textile Fair",
    position: "center",
  },
  {
    file: "rwth-aachen",
    title: "RWTH Aachen University",
    caption: "RWTH Aachen",
    position: "center 68%",
  },
  {
    file: "hamid-office",
    title: "Technical Operations",
    caption: "Hamid Office",
    position: "center 40%",
  },
  {
    file: "professional-work",
    title: "Academic Workspace",
    caption: "Professional Work",
    position: "center 43%",
  },
  {
    file: "germany",
    title: "Life in Germany",
    caption: "Germany",
    position: "center 60%",
  },
  {
    file: "have-fun-at-winterberg-germany",
    title: "Winterberg, Germany",
    caption: "Have Fun at Winterberg, Germany",
    position: "center",
  },
  {
    file: "eiffle-tower-tour-after-texfair",
    title: "Eiffel Tower",
    caption: "Eiffel Tower Tour After Texfair",
    position: "center",
  },
  {
    file: "eco-tourism-in-germany",
    title: "Eco Tourism",
    caption: "Eco Tourism in Germany",
    position: "center",
  },
  {
    file: "visit-a-scirnce-tower-paris",
    title: "Science Tower",
    caption: "Visit a Science Tower, Paris",
    position: "center",
  },
  {
    file: "in-front-of-center-of-new-industries-and-technologies-at-la-défense-paris",
    title: "La Défense, Paris",
    caption:
      "In Front of Center of New Industries and Technologies at La Défense, Paris",
    position: "center",
  },
  {
    file: "visit-at-IKEA-1-home-textiles-using-recycled-materials",
    title: "IKEA Visit",
    caption: "Visit at IKEA 1 — Home Textiles Using Recycled Materials",
    position: "center",
  },
  {
    file: "visit-at-IKEA-2-home-textiles-using-recycled-materials",
    title: "IKEA Visit",
    caption: "Visit at IKEA 2 — Home Textiles Using Recycled Materials",
    position: "center",
  },
  {
    file: "city-of-science-&-industry-paris",
    title: "City of Science & Industry",
    caption: "City of Science & Industry, Paris",
    position: "center",
  },
];
export const ongoingResearch = [
  {
    id: "01",
    title:
      "Environmental Ageing of Carbon-Fibre-Reinforced Polymer Composites: Effects of Matrix Composition and Fibre Orientation on Tensile Performance",
    role: "First Author",
    type: "Empirical Research",
    status: "Research in Progress",
  },
  {
    id: "02",
    title:
      "Perceived Technical Characteristics and Organisational Adoption of Sensor-Enabled Protective Textiles in Bangladesh's Garment Industry: The Mediating Role of Organisational Readiness",
    role: "First Author",
    type: "Empirical Research",
    status: "Research in Progress",
  },
];

export const languages = [
  {
    name: "Bengali",
    proficiency: "Native",
    flag: "bd",
  },
  {
    name: "English",
    proficiency: "PTE Academic 79",
    flag: "gb",
  },
  {
    name: "German",
    proficiency: "Limited working proficiency",
    flag: "de",
  },
];

export const pteScores = [
  { label: "Speaking", score: 85 },
  { label: "Listening", score: 75 },
  { label: "Reading", score: 68 },
  { label: "Writing", score: 64 },
];
