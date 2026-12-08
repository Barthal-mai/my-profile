const taleemImisUrl = "https://imis.pesrp.edu.pk/";
const accessibleInfrastructureAssessmentUrl = "https://flnmon-stg.pesrp.edu.pk/stg-renovation/sna-login";
const accessibleInfrastructureAssessmentTitle = "Accessible Infrastructure Assessment";
const aspireUrl = "https://adl.pesrp.edu.pk/";
const smpUrl = "https://smp.pesrp.edu.pk/";
const visUrl = "https://vis.pesrp.edu.pk/";
const washUrl = "http://wash.pesrp.edu.pk/";

export const projects = [
  {
    title: "Monthly Monitoring",
    shortTitle: "PMIU",
    website: "https://monitoring.pesrp.edu.pk/dashboard/login",
    description:
      "Revamped PMIU-PESRP’s Monthly Monitoring mobile app and dashboard. The app supports data collection during school visits. The dashboard’s Schools Performance Analytics covers infrastructure, teaching performance, and student learning outcomes. The GIS-based Punjab District Performance Map lets district teams compare results across Punjab and identify schools that need follow-up.",
    technologies: ["GIS"],
  },
  {
    title: accessibleInfrastructureAssessmentTitle,
    shortTitle: "AIA",
    description:
      "The School Accessibility Report tracks students facing difficulty walking, sites requiring ramp or handrail-only work, and assessments that identify gaps in accessible toilets or a need for connecting paths. The report summarizes required work and shows which ramp and handrail-only improvements appear feasible.",
    website: accessibleInfrastructureAssessmentUrl,
    technologies: ["Bootstrap", "Highcharts", "Laravel"],
  },
  {
    title: "IMIS – Integrated Monitoring Information System",
    shortTitle: "IMIS",
    website: taleemImisUrl,
    programmeUrl: "https://pesrp.edu.pk/taleem",
    description:
      "Developed under PMIU-PESRP’s TALEEM Programme, IMIS integrates data from SED, PMIU, SpED, L&NFBED, ASP, PEC, PEF, QAED, and other education entities to support provincial reporting and evidence-based policy decisions. I delivered interactive dashboards, custom Google Maps integration, dynamic filters, and responsive data visualizations.",
    technologies: [
      "React.js",
      "Bootstrap",
      "Highcharts",
      "Leaflet",
      "Google Maps",
      "REST API",
    ],
  },
  {
    title: "FLN – Foundational Literacy and Numeracy Camps",
    shortTitle: "FLN",
    website: "https://flndashboard.pesrp.edu.pk/",
    description:
      "PMIU-PESRP’s FLN Camps help primary-grade students in Punjab strengthen reading, writing, and mathematics through targeted instruction and ongoing assessment. I designed and developed responsive dashboards, interactive charts, and analytics reports to track student progress, learning outcomes, and programme performance across districts and schools.",
    technologies: ["Chart.js", "Bootstrap", "REST API"],
  },
  {
    title: "School Information System (SIS)",
    shortTitle: "SIS",
    website: "https://sis.pesrp.edu.pk/",
    description:
      "PMIU-PESRP’s School Information System manages student and teacher records, attendance, transfers, and school census data across Punjab. I built responsive reporting dashboards and data visualization interfaces with interactive charts and sortable tables.",
    technologies: [
      "Laravel",
      "Bootstrap",
      "Highcharts 5.0.11",
      "MySQL",
      "PHP",
      "Font Awesome",
      "jQuery Migrate 3.0.0",
      "Select2",
      "jQuery UI",
      "jQuery 3.0.0",
      "DataTables",
    ],
  },
  {
    title: "HRMIS – HR Management Information System",
    shortTitle: "HRMIS",
    website: "https://sedhr.pesrp.edu.pk/",
    description:
      "PMIU-PESRP’s HRMIS helps the School Education Department manage employee records, leave, transfers, promotions, and sanctioned posts. I designed responsive layouts, dashboards that follow HR workflows, and frontend modules for staffing administration and reporting.",
    technologies: ["Laravel", "REST API", "MySQL"],
  },
  {
    title: "Aspire-LMS (ADL)",
    shortTitle: "ADL",
    website: aspireUrl,
    description:
      "PMIU-PESRP’s web and mobile learning management system supports teacher training and digital education. I designed student and teacher portals, course management interfaces, and assessment modules, and delivered Figma prototypes for web and mobile.",
    technologies: ["React.js", "Bootstrap", "REST API", "Figma"],
  },
  {
    title: "Digital Learning Management System (LMS)",
    shortTitle: "LMS",
    website: "https://lms.pesrp.edu.pk/",
    description:
      "PMIU-PESRP’s web-based teacher training platform develops critical thinking and modern teaching methods. I designed responsive teacher portals, learning dashboards, assessment modules, progress tracking, and analytics reports.",
    technologies: ["React.js", "Chart.js", "Bootstrap"],
  },
  {
    title: "School Meal Program (SMP)",
    shortTitle: "SMP",
    website: smpUrl,
    description:
      "PMIU-PESRP’s School Meal Program monitors meal distribution and student health across Punjab. I designed infographic dashboards, mobile-first interfaces, and Figma prototypes for the companion mobile app.",
    technologies: ["Laravel", "Highcharts", "Bootstrap", "Figma"],
  },
  {
    title: "VIS – Visual Information System",
    shortTitle: "VIS",
    website: visUrl,
    description:
      "PMIU-PESRP’s reporting dashboard visualizes Punjab school statistics and education performance indicators. I integrated Google Maps to distinguish boys’ and girls’ schools and developed printable school profiles with PDF export.",
    technologies: [
      "Laravel",
      "Leaflet",
      "Google Maps",
      "Highcharts",
      "React.js",
    ],
  },
  {
    title: "Flashlead",
    shortTitle: "FLASH",
    description:
      "Codlers Enterprise’s lead generation and digital marketing platform manages customer inquiries, sales leads, and customer engagement. I contributed responsive frontend layouts, lead management interfaces, and dashboard design.",
    technologies: ["Laravel", "Bootstrap", "JavaScript", "MySQL"],
  },
  {
    title: "PECTAA Job Portal",
    shortTitle: "PECTAA",
    website: "https://pectaa-jobs.pesrp.edu.pk/login",
    description:
      "PECTAA’s recruitment portal supports registration, applicant profiles, eligibility checks, challan generation, document uploads, submission, and application tracking. As a Front-End Developer and UI/UX Engineer, I created wireframes, interactive prototypes, responsive forms with validation, and applicant dashboards. I worked with business analysts, backend developers, and stakeholders to prepare the frontend for integration.",
    technologies: ["Figma", "HTML5", "CSS3", "Bootstrap", "JavaScript", "jQuery"],
  },
  {
    title: "ACRO 2.0",
    shortTitle: "ACRO",
    description:
      "PECTAA’s analytics platform turns classroom observations and school visits into reports for education administrators, Assistant Education Officers (AEOs), and teachers. As a Front-End Developer and UI/UX Engineer, I built responsive dashboards with filters that drill down from district to tehsil, markaz, school, and teacher. I designed scorecards, charts, alerts, and reports for AEO accountability, school visits, teaching practices, identifying teachers who need support, and coordinating coaching.",
    technologies: [],
  },
  {
    title: "STI – School Teacher Internship Portal",
    shortTitle: "STI",
    website: "https://sti.pesrp.edu.pk/",
    description:
      "PMIU-PESRP’s recruitment portal manages teacher internship applications in Punjab. I developed application scrutiny modules, document uploads, dynamic filters, and printable applicant profiles with PDF export.",
    technologies: [],
  },
  {
    title: "Punjab Education Summit & Expo 2026",
    shortTitle: "Summit",
    description:
      "Official event platform for PMIU-PESRP’s Punjab Education Summit & Expo 2026. I translated Figma designs into responsive WordPress landing pages and built interactive sliders with Elementor, Revolution Slider, and custom frontend code.",
    technologies: ["WordPress", "Elementor", "Revolution Slider", "Figma", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Direction North",
    shortTitle: "DN",
    website: "https://direction-north.com/",
    description:
      "Corporate website developed with Codlers Enterprise to establish Direction North’s online presence. I designed and developed responsive layouts, UI components, and frontend workflows aligned with the company’s brand.",
    technologies: ["Laravel"],
  },
  {
    title: "Attendance Management System",
    shortTitle: "AMS",
    description:
      "Student and teacher attendance application with reports, lecture management, classes, subjects and administrative modules.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "React"],
  },
  {
    title: "Book Distribution System",
    shortTitle: "BDS",
    description:
      "Frontend solution for department requests, warehouse stock, procurement, dispatch, receiving and book distribution workflows.",
    technologies: ["HTML", "Bootstrap", "JavaScript", "DataTables"],
  },
  {
    title: "PMIU Job Portal",
    shortTitle: "Jobs",
    website: "https://jobs.pesrp.edu.pk/",
    description:
      "Multi-step recruitment portal covering candidate registration, profile creation, job applications, challan forms and scrutiny.",
    technologies: ["React", "Bootstrap", "Laravel", "MySQL"],
  },
  {
    title: "SIS Verification",
    shortTitle: "SIS",
    website: "https://sis-verification.pesrp.edu.pk/login",
    description:
      "PMIU’s Education Survey & Verification System for collecting and verifying education data and tracking textbook distribution.",
    technologies: [],
  },
  {
    title: "Online Testing System (OTS)",
    shortTitle: "OTS",
    website: "https://ots.pesrp.edu.pk/",
    description:
      "PMIU-PESRP’s Online Testing System lets eligible teachers and head teachers take standardized assessments online. It supports merit-based appointments for head teacher positions in Punjab’s public schools.",
    technologies: [],
  },
  {
    title: "WASH SED",
    shortTitle: "WASH",
    website: washUrl,
    description: "School Education Department portal for water, sanitation, and hygiene.",
    technologies: [],
  },
  {
    title: "Afternoon School Program (ASP)",
    shortTitle: "ASP",
    website: "https://asp.pesrp.edu.pk/index.html",
    description:
      "Punjab’s Afternoon School Program gives students a way to continue beyond Grade 5 by running middle and high school classes in existing school buildings after the morning shift. It focuses on communities with limited access to secondary schools, particularly girls and students at risk of dropping out.",
    technologies: [],
  },
  {
    title: "Egent Centers",
    shortTitle: "EGENT",
    website: "https://www.egentcenters.com/",
    schemaType: "WebSite",
    description:
      "Patient information website for the Egyptian German Center for Ear, Nose & Throat. Visitors can explore services such as audiology, speech therapy, allergy care, and ENT surgery, browse doctor profiles, and find directions to clinic branches.",
    technologies: [],
  },
];

export const workPages = [
  {
    path: "projects",
    label: "Projects",
    title: "Featured Projects",
    description:
      "Government, education and enterprise applications I have designed and developed.",
  },
  {
    path: "web-design",
    label: "WordPress & WooCommerce Work",
    title: "WordPress & WooCommerce Work",
    description:
      "Selected WordPress websites and WooCommerce storefronts.",
  },
  {
    path: "logo-design",
    label: "Logo Design & Graphic Work",
    navLabel: "Logos & Graphics",
    title: "Logo Design",
    description:
      "A selection of visual identities for education initiatives, digital management tools, and my personal portfolio. Each mark reflects the purpose of the program or product it represents.",
  },
];

export const wordpressWork = [
  ["VNET Solutions", "https://www.vnetsolutions.net/", "Business communications and IT services"],
  ["Majestic Pool Service", "https://www.majesticpoolinc.com/", "Pool maintenance, repairs, and equipment"],
  ["Art of Pilates", "https://artofpilatesli.com/", "Pilates classes, studio locations, and wellness services"],
  ["AG Marble", "https://www.agmarble.com/", "Stone products, fabrication, and installation"],
  ["Ogilvie Roof Cleaning", "https://ogilviercc.com/", "Roof cleaning services and estimate requests"],
  ["Port NAPA", "https://www.portnapa.com/", "Hydraulic hoses and snow plow parts"],
  ["Island Salt & Spa", "https://www.islandsaltandspa.com/", "Spa treatments, packages, and booking"],
  ["Top Tech Egypt", "https://www.toptechegypt.com/", "Corporate website showcasing cloud infrastructure, cybersecurity, enterprise networking, and technology project case studies."],
  ["Uptown Geneve", "https://uptowngeneve.com/", "Website for a Geneva fashion retailer specializing in new and pre-owned designer clothing."],
  ["Legend Limousines", "https://www.legendlimos.com/", "Chauffeured transportation website with fleet listings and reservations for airport transfers, weddings, and corporate travel."],
  ["G&M Mason", "https://www.gmmason.com/", "Business website for a masonry and stonework contractor."],
  ["Credit Score Doctor", "https://creditscoredoctor.com/", "Business website for a credit improvement service."],
  ["E-Zone World", "https://ezone.biz/", "WooCommerce storefront for home appliances and electronics"],
];

export const logoDesigns = [
  ["3R-logo.png", "3R"],
  ["Accessible-Infrastructure-Assessment-logo.png", accessibleInfrastructureAssessmentTitle, accessibleInfrastructureAssessmentUrl],
  ["Afternoon-School-Programme-(ASP)-logo.webp", "Afternoon School Programme (ASP)"],
  ["ASPIRE-DLP-logo.png", "ASPIRE DLP", aspireUrl],
  ["book-distribution-logo.png", "Book Distribution"],
  ["Classroom-Construction-logo.webp", "Classroom Construction"],
  ["ECE-Renovation-logo.webp", "ECE Renovation"],
  ["Finance-Management-System-logo.png", "Finance Management System"],
  ["FLN-Camp-logo.webp", "FLN Camp"],
  ["FLN-Camp-logo2.png", "FLN Camp (Alternate)"],
  ["Girls-stipendp-program.png", "Girls Stipend Program"],
  ["HRMIS-sed-logo.png", "HRMIS SED"],
  ["Inclusive-Education-Solutions-logo.svg", "Inclusive Education Solutions"],
  ["LMS-DLS-logo.png", "LMS DLS"],
  ["Minar-e-Pakistan.png", "Minar-e-Pakistan"],
  ["Monitor-classroom-construction-logo.webp", "Monitor Classroom Construction"],
  ["Monitor-infrastructure-projects-logo.webp", "Monitor Infrastructure Projects"],
  ["Online-Book-Distribution-System-logo.webp", "Online Book Distribution System"],
  ["PEIMA-Infrastructure-Evaluation-System-logo.png", "PEIMA Infrastructure Evaluation System"],
  ["PMES-lofo.png", "PMES"],
  ["Safe-Site-Screening-logo.png", "Safe Site Screening"],
  ["School-Images-Collection-logo.webp", "School Images Collection"],
  ["School-Locator-logo.webp", "School Locator"],
  ["monthly-monitoring-PMIU.png", "School Monitoring"],
  ["SMP-Monitoring-logo.webp", "SMP Monitoring"],
  ["SMP-SED-logo.webp", "SMP SED", smpUrl],
  ["SpED-Monthly-Monitoring-logo.webp", "SpED Monthly Monitoring"],
  ["Taleem-IMIS-Logo.png", "Taleem IMIS", taleemImisUrl],
  ["vis-logo.png", "VIS – Visual Information System", visUrl],
  ["WASH-logo.webp", "WASH", washUrl],
];

export const logoPlayStoreApps = {
  "Afternoon-School-Programme-(ASP)-logo.webp": "sed.pmiu.asp",
  "ASPIRE-DLP-logo.png": "sed.pmiu.aspirelms",
  "Classroom-Construction-logo.webp": "sed.pmiu.acc",
  "ECE-Renovation-logo.webp": "sed.pmiu.ece_renovation",
  "FLN-Camp-logo.webp": "sed.pmiu.flnsed",
  "FLN-Camp-logo2.png": "sed.pmiu.flnsed",
  "Monitor-classroom-construction-logo.webp": "sed.pmiu.ccm",
  "Monitor-infrastructure-projects-logo.webp": "sed.smu.ipms",
  "Online-Book-Distribution-System-logo.webp": "sed.pmiu.obds",
  "PEIMA-Infrastructure-Evaluation-System-logo.png": "sed.pmiu.pies",
  "School-Images-Collection-logo.webp": "sed.pmiu.sica",
  "School-Locator-logo.webp": "sed.pmiu.sla",
  "monthly-monitoring-PMIU.png": "sed.pmiu.monthly_monitoring",
  "SMP-Monitoring-logo.webp": "sed.pmiu.nchd",
  "SMP-SED-logo.webp": "sed.pmiu.smp",
  "SpED-Monthly-Monitoring-logo.webp": "sed.pmiu.spedmm",
  "WASH-logo.webp": "sed.pmiu.wash",
};
