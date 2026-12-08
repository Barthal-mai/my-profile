import { logoDesigns, logoPlayStoreApps, projects, wordpressWork, workPages } from "./portfolioData.js";
import React, { useEffect, useState } from "react";
import {
  faChartColumn,
  faLaptopCode,
  faPenRuler,
  faUniversalAccess,
} from "@fortawesome/free-solid-svg-icons";
import {
  ArrowUp,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Palette,
  Search,
  Sun,
  X,
} from "lucide-react";

const aboutFeatures = [
  ["Enterprise Application Development", faLaptopCode],
  ["Responsive and Accessible Interfaces", faUniversalAccess],
  ["Dashboard and Data Visualization", faChartColumn],
  ["Design Systems and Prototyping", faPenRuler],
];

const skills = [
  {
    title: "Frontend Development",
    icon: <Code2 size={24} />,
    items: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "TypeScript",
      "React.js",
      "Next.js",
      "jQuery",
    ],
  },
  {
    title: "UI Frameworks",
    icon: <Palette size={24} />,
    items: [
      "Bootstrap 4/5",
      "Tailwind CSS",
      "CSS Grid",
      "Flexbox",
      "SCSS",
      "Responsive Design",
    ],
  },
  {
    title: "UI/UX Design",
    icon: <Palette size={24} />,
    items: [
      "Figma",
      "Adobe XD",
      "Photoshop",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    title: "Backend & Database",
    icon: <BriefcaseBusiness size={24} />,
    items: [
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Node.js",
      "MySQL",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    title: "CMS & E-Commerce",
    icon: <BriefcaseBusiness size={24} />,
    items: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "Plugin Development",
      "Theme Customization",
      "Payment Gateway",
      "SEO",
    ],
  },
  {
    title: "Data Visualization",
    icon: <Code2 size={24} />,
    items: [
      "Highcharts",
      "Chart.js",
      "ApexCharts",
      "Google Maps",
      "Leaflet.js",
      "GeoJSON",
    ],
  },
  {
    title: "Tools & Practices",
    icon: <BriefcaseBusiness size={24} />,
    items: [
      "Git",
      "GitHub",
      "Postman",
      "npm",
      "Agile",
      "Scrum",
      "WCAG",
      "ARIA",
    ],
  },
];

const experience = [
  {
    role: "Senior Software Engineer – Frontend / UI/UX",
    company: "PMIU-PESRP, School Education Department, Government of Punjab",
    duration: "November 2021 – Present",
    responsibilities: [
      "Architect and deliver scalable, responsive enterprise web applications for government education initiatives using React.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, Bootstrap, and RESTful APIs.",
      "Design and implement analytics dashboards, monitoring systems, and reporting portals that serve thousands of schools across Punjab.",
      "Build reusable component libraries, advanced filters, and interactive Highcharts visualizations for real-time reporting.",
      "Integrate Google Maps APIs to map school locations, display pins, and support location analytics.",
      "Lead Figma wireframing, prototyping, and UX improvements for web and mobile interfaces in collaboration with stakeholders.",
      "Improve frontend performance, WCAG accessibility, responsiveness, and cross-browser compatibility across enterprise applications.",
      "Collaborate with backend developers, QA engineers, and product owners in Agile/Scrum teams to deliver iterative releases.",
    ],
  },
  {
    role: "Web Developer & Designer",
    company: "Codlers Enterprise",
    duration: "April 2018 – November 2021",
    responsibilities: [
      "Designed and developed responsive business websites, enterprise portals, and custom web applications using HTML5, CSS3, JavaScript, PHP, WordPress, and MySQL.",
      "Customized WordPress themes and plugins and built reusable frontend components and interactive interfaces aligned with client branding.",
      "Integrated REST APIs and backend systems into dynamic frontend modules.",
      "Improved website performance, SEO structure, and usability across client projects.",
    ],
  },
  {
    role: "Web Developer",
    company: "Code Enterprise",
    duration: "January 2015 – March 2018",
    responsibilities: [
      "Developed dynamic, responsive web applications using PHP, HTML5, CSS3, JavaScript, AJAX, and jQuery.",
      "Built dashboards, forms, and reporting systems with streamlined frontend workflows.",
      "Debugged frontend issues, tested across browsers, and improved application performance.",
    ],
  },
];

const baseUrl = import.meta.env.BASE_URL;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? "dark");
  const [profileSource, setProfileSource] = useState(
    "https://barthalmaimasih.netlify.app/assets/profile_photo-B850r1Hp.jpg",
  );
  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The theme still applies to the current page when storage is unavailable.
    }
  };
  const currentYear = new Date().getFullYear();
  const path = window.location.pathname
    .slice(baseUrl.length)
    .replace(/\/+$/, "");
  const workPage = workPages.find((page) => page.path === path);
  const homeLink = (anchor) =>
    workPage ? `${baseUrl}#${anchor}` : `#${anchor}`;

  useEffect(() => {
    if (workPage) document.title = `${workPage.title} | Barthal Mai Masih`;
  }, [workPage]);

  return (
    <div className="portfolio-app">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href={homeLink("home")} className="brand-mark" aria-label="Barthal Mai Masih home" onClick={closeMenu}>
            BM
          </a>
          <nav id="portfolio-navigation" aria-label="Main" className={`navigation ${menuOpen ? "show" : ""}`}>
            <div className="nav-group">
              {[
                ["About", homeLink("about")],
                ["Experience", homeLink("experience")],
                ["Skills", homeLink("skills")],
              ].map(([label, href]) => (
                <a href={href} key={href} onClick={closeMenu}>
                  {label}
                </a>
              ))}
            </div>
            <div className="nav-group">
              {workPages.filter((page) => page.path !== "web-design").map((page) => (
                <a
                  href={`${baseUrl}${page.path}/`}
                  key={page.path}
                  aria-current={workPage === page ? "page" : page.path === "projects" && workPage?.path === "web-design" ? "location" : undefined}
                  onClick={closeMenu}
                >
                  {page.navLabel ?? page.label}
                </a>
              ))}
            </div>
            <a href="#contact" className="nav-contact" onClick={closeMenu}>Contact</a>
          </nav>
          <div className="navbar-controls">
            <button
              type="button"
              className="theme-button"
              onClick={toggleTheme}
              aria-label="Dark mode"
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="portfolio-navigation"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {workPage ? (
          <WorkPage page={workPage} />
        ) : (
          <>
            <section id="home" className="hero-section">
              <div className="container hero-grid">
                <div className="hero-content">
                  <span className="eyebrow">Hello, I am</span>
                  <h1>
                    Barthal Mai Masih
                    <span>Senior Frontend & UI/UX Engineer</span>
                  </h1>
                  <p>
                    I design and develop responsive, accessible and
                    high-performance web applications using React.js, Next.js,
                    JavaScript and modern UI/UX design practices.
                  </p>
                  <div className="hero-actions">
                    <a
                      href={`${baseUrl}projects/`}
                      className="button button-primary"
                    >
                      View Projects
                    </a>
                    <a href="#contact" className="button button-secondary">
                      Contact Me
                    </a>
                    <a
                      href={`${import.meta.env.BASE_URL}barthal-mai-masih-resume.html`}
                      className="button button-primary"
                      download
                    >
                      Download Resume
                    </a>
                  </div>
                </div>

                <div className="hero-visual">
                  <div className="profile-card">
                    <div className="profile-avatar">
                      <img
                        src={profileSource}
                        alt="Barthal Mai Masih"
                        width="109"
                        height="109"
                        onError={() =>
                          setProfileSource(
                            `${import.meta.env.BASE_URL}profile.png`,
                          )
                        }
                      />
                    </div>
                    <h2>Frontend Engineer</h2>
                    <p>UI/UX Designer</p>
                    <div className="profile-tags">
                      <span>React.js</span>
                      <span>Next.js</span>
                      <span>Figma</span>
                      <span>Bootstrap</span>
                    </div>
                    <div className="availability">
                      <span></span>Available for opportunities
                    </div>
                  </div>
                </div>
                <div className="hero-stats">
                  <div>
                    <strong>10+</strong>
                    <span>Years Experience</span>
                  </div>
                  <div>
                    <strong>25+</strong>
                    <span>Major Projects</span>
                  </div>
                  <div>
                    <strong>100%</strong>
                    <span>Responsive Design</span>
                  </div>
                </div>
              </div>
            </section>

            <section id="about" className="section about-section" aria-labelledby="about-title">
              <div className="container about-grid">
                <div className="section-heading">
                  <span>About Me</span>
                  <h2 id="about-title">Creating meaningful digital experiences</h2>
                </div>
                <div className="about-content">
                  <p>
                    I am a Senior Software Engineer specializing in <strong>UI/UX Design and Frontend Development</strong>, with over 10 years of professional experience in creating modern, responsive, accessible, and scalable digital solutions.
                  </p>
                  <p>
                    Currently, I work at <strong>PMIU-PESRP, School Education Department, Government of Punjab</strong>, where I design and develop government-scale digital platforms, school management systems, analytical dashboards, monitoring applications, and learning management systems.
                  </p>
                  <p>
                    My expertise combines creative design with frontend engineering, using modern technologies such as React.js, Next.js, Angular, JavaScript, TypeScript, Bootstrap, and Tailwind CSS. I use Figma and Adobe design tools to create intuitive interfaces, interactive prototypes, and reusable design systems.
                  </p>
                  <p>
                    I am passionate about transforming complex business requirements into simple, functional, and visually engaging digital experiences. My approach focuses on user-centered design, accessibility, performance optimization, and clean, maintainable code.
                  </p>
                  <p>
                    I believe great digital products are built at the intersection of <strong>design, technology, and human experience</strong>. My goal is to deliver meaningful solutions that improve usability, solve real-world challenges, and create lasting value for users and organizations.
                  </p>
                </div>
                <ul className="about-features" aria-label="Areas of expertise">
                  {aboutFeatures.map(([label, { icon: [width, height, , , path] }]) => (
                    <li key={label}>
                      <span className="about-feature-icon" aria-hidden="true">
                        <svg viewBox={`0 0 ${width} ${height}`} focusable="false">
                          <path d={path} />
                        </svg>
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="experience" className="section section-light experience-section">
              <div className="container">
                <div className="section-title">
                  <span>Career Journey</span>
                  <h2>Professional Experience</h2>
                  <p>
                    More than a decade of experience in frontend development,
                    user-interface design and enterprise application
                    development.
                  </p>
                </div>
                <div className="timeline">
                  {experience.map((item) => (
                    <article className="timeline-item" key={item.company}>
                      <span className="duration">{item.duration}</span>
                      <div className="timeline-card">
                        <h3>{item.role}</h3>
                        <h4>{item.company}</h4>
                        <ul className="timeline-responsibilities">
                          {item.responsibilities.map((responsibility) => (
                            <li key={responsibility}>{responsibility}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section id="skills" className="section skills-section">
              <div className="container">
                <div className="section-title">
                  <span>My Expertise</span>
                  <h2>Professional Skills</h2>
                  <p>
                    Technologies and practices used to create reliable,
                    user-centered and scalable digital solutions.
                  </p>
                </div>
                <div className="skills-grid">
                  {skills.map((skill) => (
                    <article className="skill-card" key={skill.title}>
                      <div className="skill-heading">
                        <div className="skill-icon" aria-hidden="true">{skill.icon}</div>
                        <h3>{skill.title}</h3>
                      </div>
                      <div className="skill-list">
                        {skill.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        <section id="contact" className="section contact-section">
          <div className="container contact-wrapper">
            <div className="contact-content">
              <span className="eyebrow">Get In Touch</span>
              <h2>Let us build something great together</h2>
              <p>
                I am available for frontend development, React.js, Next.js,
                UI/UX design and enterprise application opportunities.
              </p>
            </div>
            <div className="contact-card"><ContactDetails /></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-content">
          <a href={homeLink("home")} className="brand-mark" aria-label="Barthal Mai Masih home">
            BM
          </a>
          <p>© {currentYear} Barthal Mai Masih. All rights reserved.</p>
          <a href={workPage ? "#work" : "#home"} className="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
      <details
        className="contact-dock"
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary").focus();
          }
        }}
      >
        <summary aria-label="Get in touch" title="Get in touch">
          <MessageCircle className="contact-dock-open-icon" size={21} aria-hidden="true" />
          <X className="contact-dock-close-icon" size={21} aria-hidden="true" />
        </summary>
        <aside className="contact-dock-panel" aria-label="Contact details">
          <h2>Get in Touch</h2>
          <ContactDetails />
        </aside>
      </details>
    </div>
  );
}

function WorkPage({ page }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const isLogoPage = page.path === "logo-design";
  const isWebPage = page.path === "web-design";
  const matches = (...fields) => fields.join(" ").toLowerCase().includes(query);
  const matchingLogos = logoDesigns.filter(([, name]) => matches(name));
  const matchingSites = wordpressWork.filter(([name, website, description]) => matches(name, website, description, "WordPress"));
  const matchingProjects = projects.filter(
    (project) => matches(project.title, project.shortTitle, project.description, ...project.technologies),
  );
  const resultCount = isLogoPage
    ? matchingLogos.length
    : isWebPage ? matchingSites.length : matchingProjects.length;

  return (
    <section id="work" className="section work-page">
      <div className="container">
        <div className="section-title">
          <h1 id="work-page-title">{page.title}</h1>
          <p>{page.description}</p>
        </div>
        <nav className="work-navigation" aria-label="Portfolio categories">
          {workPages.map((other) => (
              <a
                aria-current={other === page ? "page" : undefined}
                key={other.path}
                href={`${baseUrl}${other.path}/`}
              >
                {other.label}
              </a>
            ))}
        </nav>
        <div className="work-search">
          <label className="work-search-field">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              aria-label={isLogoPage ? "Search logos" : "Search projects"}
              placeholder={isLogoPage ? "Search logos by name" : "Search by name or technology"}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <span className="search-count" role="status">
            {resultCount} {isLogoPage ? (resultCount === 1 ? "logo" : "logos") : (resultCount === 1 ? "project" : "projects")}
          </span>
        </div>
        {resultCount === 0 ? (
          <div className="work-empty">
            <h2>No matches found</h2>
            <button type="button" className="button button-secondary" onClick={() => setSearch("")}>Clear search</button>
          </div>
        ) : isLogoPage ? (
          <div className="logo-gallery">
            {matchingLogos.map(([file, name, website, background]) => (
              <figure key={file}>
                <div className={`logo-preview logo-preview-${background ?? "light"}`}>
                  <img src={`${baseUrl}${background ? "" : "logos/"}${encodeURIComponent(file)}`} alt="" loading="lazy" />
                  <span className="logo-watermark" aria-hidden="true">BM</span>
                </div>
                <figcaption>
                  {website || logoPlayStoreApps[file] ? (
                    <a
                      className="logo-app-link"
                      href={website ?? `https://play.google.com/store/apps/details?id=${logoPlayStoreApps[file]}`}
                      aria-label={website ? `Open ${name} website` : `View ${name} on Google Play`}
                    >
                      {name}
                    </a>
                  ) : name}
                  {website && logoPlayStoreApps[file] && (
                    <a
                      className="logo-store-link"
                      href={`https://play.google.com/store/apps/details?id=${logoPlayStoreApps[file]}`}
                      aria-label={`View ${name} on Google Play`}
                    >
                      Google Play
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : isWebPage ? (
              <section className="web-work-section" aria-labelledby="work-page-title">
                <ul className="wordpress-work-grid">
                  {matchingSites.map(([name, website, description]) => (
                    <li key={website}>
                      <a href={website}>
                        <h3>{name}</h3>
                        {description && <p>{description}</p>}
                        <span>{new URL(website).hostname}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
          ) : (
            <ProjectGrid items={matchingProjects} />
        )}
      </div>
    </section>
  );
}

function ProjectGrid({ items }) {
  return (
    <div className="projects-grid">
      {items.map((project) => (
        <article className="project-card" key={project.title}>
          <div className="project-header">
            <div className="project-logo">{project.shortTitle}</div>
          </div>
          <div className="project-content">
            <h3>
              {project.website ? (
                <a className="project-title-link" href={project.website}>{project.title}</a>
              ) : project.title}
            </h3>
            {project.description && <p>{project.description}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}

function ContactDetails() {
  return (
    <>
      <ContactItem icon={<Mail size={19} />} label="Email">
        <a href="mailto:barthalmaimasih@gmail.com">barthalmaimasih@gmail.com</a>
      </ContactItem>
      <ContactItem icon={<Linkedin size={19} />} label="LinkedIn">
        <a href="https://www.linkedin.com/in/barthal-masih-1061961b4/" target="_blank" rel="noreferrer">
          linkedin.com/in/barthalmasih
        </a>
      </ContactItem>
      <ContactItem icon={<Github size={19} />} label="GitHub">
        <a href="https://github.com/barthalmasih" target="_blank" rel="noreferrer">
          github.com/barthalmasih
        </a>
      </ContactItem>
      <ContactItem icon={<MapPin size={19} />} label="Location">
        <p>Punjab, Pakistan</p>
      </ContactItem>
    </>
  );
}

function ContactItem({ icon, label, children }) {
  return (
    <div className="contact-item">
      <span className="contact-icon" aria-hidden="true">{icon}</span>
      <div>
        <small>{label}</small>
        {children}
      </div>
    </div>
  );
}

export default App;
