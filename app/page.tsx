"use client";

import Image from "next/image";
import {
  ArrowDownToLine,
  ArrowUpRight,
  ExternalLink,
  Mail,
} from "lucide-react";

const skills = {
  programming: [
    "Java",
    "Python",
    "C",
    "TypeScript",
  ],

  webBackend: [
    "Spring Boot",
    "Spring Security",
    "JWT",
    "REST APIs",
    "React",
    "HTML",
    "Tailwind CSS",
  ],

  databases: [
    "MySQL",
    "MongoDB",
    "Oracle SQL",
  ],

  dataScience: [
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Scikit-learn",
  ],

  tools: [
    "Git",
    "GitHub",
    "VS Code",
    "IntelliJ IDEA",
    "Postman",
    "Swagger",
  ],

  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
  ],
};

const projects = [
  {
    number: "01",
    title: "SpendWise",
    subtitle: "Full Stack Expense Management System",
    description:
      "A full-stack expense management application designed to help users securely manage, organize and analyze their personal expenses through a responsive web interface.",

    points: [
      "Implemented JWT authentication with Spring Security.",
      "Built REST APIs with CRUD operations, filtering, sorting and pagination.",
      "Used DTOs, services and repositories to maintain a layered backend architecture.",
      "Developed the frontend using React, TypeScript, Tailwind CSS, Axios and React Router.",
      "Integrated Swagger for API documentation.",
      "Deployed the frontend on Vercel and backend on Render.",
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MySQL",
    ],

    github:
      "https://github.com/bharathk572/SpendWise",
  },

  {
    number: "02",
    title: "Grocery Store Management System",
    subtitle: "Java Swing Desktop Application",
    description:
      "A desktop application built with Java Swing to manage grocery store operations through separate administrator and customer workflows.",

    points: [
      "Implemented inventory management and product handling.",
      "Added shopping cart, billing and coupon functionality.",
      "Implemented sales reports and order history.",
      "Used Java Collections for application data management.",
      "Used File I/O for persistent storage.",
    ],

    technologies: [
      "Java",
      "Java Swing",
      "Collections",
      "File I/O",
    ],

    github:
      "https://github.com/bharathk572/Grocery-Store-Management-System",
  },
];

const education = [
  {
    period: "2024 — 2028",
    institution: "SSN College of Engineering",
    degree: "B.E. Computer Science and Engineering",
    result: "CGPA 7.112 / 10 · Up to 4th Semester",
  },
  {
    period: "2023 — 2024",
    institution: "Thiruvalluvar Higher Secondary School",
    degree: "Class XII",
    result: "95.33%",
  },
  {
    period: "2021 — 2022",
    institution: "Thiruvalluvar Higher Secondary School",
    degree: "Class X",
    result: "82.60%",
  },
];

const certifications = [
  {
    provider: "NPTEL",
    title:
      "Introduction to Industry 4.0 and Industrial Internet of Things",
    result: "Elite · 84%",
  },
  {
    provider: "NPTEL",
    title: "Privacy and Security in Online Social Media",
    result: "Elite",
  },
];

function SectionHeading({
  number,
  label,
  title,
}: {
  number: string;
  label: string;
  title: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-kicker">
        <span>{number}</span>
        <i />
        <p>{label}</p>
      </div>

      <h2>{title}</h2>
    </div>
  );
}

function SkillCategory({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="skill-category">
      <p className="skill-category-title">{title}</p>

      <div className="skill-items">
        {items.map((item) => (
          <span className="skill-item" key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="social-link"
      aria-label={label}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main>

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="nav-inner">

          <a href="#home" className="logo">
            Bharath K
          </a>

          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href="/resume.pdf"
            download
            className="nav-resume"
          >
            Resume
            <ArrowDownToLine size={17} />
          </a>

        </div>
      </header>


      {/* ================= HERO ================= */}

      <section id="home" className="hero">

        <div className="hero-container">

          <div className="hero-content">

            <p className="hero-intro">
              Hi, I&apos;m Bharath K
            </p>

            <h1 className="hero-title">
              Computer Science
              <br />
              student building
              <br />
              <span className="hero-title-white">
                practical software.
              </span>
            </h1>

            <p className="hero-description">
              Third-year Computer Science Engineering student at SSN College of Engineering, focused on Java, Spring Boot, full-stack development, backend engineering, and Data Structures & Algorithms.
            </p>

            <div className="hero-buttons">

              <a
                href="#projects"
                className="primary-button"
              >
                View my work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/resume.pdf"
                download
                className="secondary-button"
              >
                <ArrowDownToLine size={18} />
                Download Resume
              </a>

            </div>

            <div className="hero-socials">

              <SocialLink
                href="https://github.com/bharathk572"
                label="GitHub"
              >
                GitHub
              </SocialLink>

              <SocialLink
                href="https://www.linkedin.com/in/bharath-k-49034a318"
                label="LinkedIn"
              >
                LinkedIn
              </SocialLink>

              <SocialLink
                href="https://leetcode.com/u/bharath_K_572/"
                label="LeetCode"
              >
                LeetCode
              </SocialLink>

            </div>

          </div>


          {/* PHOTO */}

          <div className="hero-photo-area">

            <div className="photo-background">

              <div className="grid-pattern" />

              <div className="glow glow-one" />
              <div className="glow glow-two" />

              <div className="corner corner-top-left" />
              <div className="corner corner-top-right" />
              <div className="corner corner-bottom-left" />
              <div className="corner corner-bottom-right" />

            </div>

            <div className="photo-wrapper">

              <Image
                src="/profile.jpg"
                alt="Bharath K"
                width={600}
                height={700}
                priority
                className="profile-photo"
              />

            </div>

          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section id="about" className="section about-section">

        <div className="container">

          <SectionHeading
            number="01"
            label="ABOUT"
            title="A little about me."
          />

          <div className="about-grid">

            <div className="about-focus">

              <p className="small-label">
                CURRENT FOCUS
              </p>

              <p className="focus-text">
                Full-stack development, backend engineering
                and problem solving.
              </p>

            </div>

            <div className="about-text">

              <p>
                I&apos;m a Computer Science and Engineering
                undergraduate at SSN College of Engineering.
                My foundation includes Java, Object-Oriented
                Programming, Data Structures &amp; Algorithms,
                DBMS, Operating Systems and Computer Networks.
              </p>

              <p>
                My current development work focuses on
                Spring Boot, Spring Security, REST APIs,
                React, TypeScript and relational databases.
                I enjoy building practical applications and
                understanding how different parts of a
                software system work together.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section id="skills" className="section skills-section">

        <div className="container">

          <SectionHeading
            number="02"
            label="SKILLS"
            title="Technologies I work with."
          />

          <div className="skills-grid">

            <SkillCategory
              title="PROGRAMMING LANGUAGES"
              items={skills.programming}
            />

            <SkillCategory
              title="WEB & BACKEND"
              items={skills.webBackend}
            />

            <SkillCategory
              title="DATABASES"
              items={skills.databases}
            />

            <SkillCategory
              title="DATA SCIENCE"
              items={skills.dataScience}
            />

            <SkillCategory
              title="TOOLS"
              items={skills.tools}
            />

            {/* COURSEWORK IS HERE — INSIDE SKILLS */}

            <SkillCategory
              title="RELEVANT COURSEWORK"
              items={skills.coursework}
            />

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section id="projects" className="section projects-section">

        <div className="container">

          <SectionHeading
            number="03"
            label="SELECTED WORK"
            title="Projects I&apos;ve built."
          />

          <div className="projects-list">

            {projects.map((project) => (

              <article
                className="project-card"
                key={project.title}
              >

                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-main">

                  <p className="project-label">
                    {project.number === "01"
                      ? "FEATURED PROJECT"
                      : "PROJECT"}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-subtitle">
                    {project.subtitle}
                  </p>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul className="project-points">

                    {project.points.map((point) => (
                      <li key={point}>
                        {point}
                      </li>
                    ))}

                  </ul>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-button"
                  >
                    View on GitHub
                    <ExternalLink size={16} />
                  </a>

                </div>

                <div className="project-tech">

                  {project.technologies.map((tech) => (
                    <span
                      className="technology"
                      key={tech}
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


{/* ================= HIGHLIGHTS ================= */}

<section className="highlights-section">

  <div className="container">

    <div className="section-heading">

      <div className="section-kicker">
        <span>03</span>
        <i></i>
        <p>HIGHLIGHTS</p>
      </div>

      <h2>
        A few numbers that reflect my work.
      </h2>

    </div>

    <div className="highlights-grid">

      <div className="highlight">
        <strong>120+</strong>
        <span>LeetCode Problems</span>
      </div>

      <div className="highlight">
        <strong>2</strong>
        <span>Software Projects</span>
      </div>

      <div className="highlight">
        <strong>2</strong>
        <span>NPTEL Elite Certifications</span>
      </div>

    </div>

  </div>

</section>


      {/* ================= EDUCATION ================= */}

      <section id="education" className="section education-section">

        <div className="container">

          <SectionHeading
            number="04"
            label="EDUCATION"
            title="Academic background."
          />

          <div className="education-list">

            {education.map((item) => (

              <div
                className="education-row"
                key={item.institution + item.period}
              >

                <div className="education-period">
                  {item.period}
                </div>

                <div className="education-details">

                  <h3>
                    {item.institution}
                  </h3>

                  <p>
                    {item.degree}
                  </p>

                </div>

                <div className="education-result">
                  {item.result}
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= CERTIFICATIONS ================= */}

      <section
        id="certifications"
        className="section certifications-section"
      >

        <div className="container">

          <SectionHeading
            number="05"
            label="CERTIFICATIONS"
            title="Continuous learning."
          />

          <div className="certification-grid">

            {certifications.map((certificate) => (

              <article
                className="certificate-card"
                key={certificate.title}
              >

                <p className="certificate-provider">
                  {certificate.provider}
                </p>

                <h3>
                  {certificate.title}
                </h3>

                <p className="certificate-result">
                  {certificate.result}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section contact-section"
      >

        <div className="container">

          <div className="contact-grid">

            <div className="contact-intro">

              <div className="section-kicker">
                <span>06</span>
                <i />
                <p>CONTACT</p>
              </div>

              <h2>
                Let&apos;s connect.
              </h2>

              <p>
                I&apos;m interested in software development
                internships, backend engineering and
                opportunities where I can learn, contribute
                and build useful software.
              </p>

            </div>

            <div className="contact-links">

              <a
                href="mailto:bharathk12572@gmail.com"
                className="contact-link"
              >
                <span className="contact-link-left">
                  <Mail size={20} />
                  bharathk12572@gmail.com
                </span>

                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://github.com/bharathk572"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span className="contact-link-left">
                  GitHub
                </span>

                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/bharath-k-49034a318"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span className="contact-link-left">
                  LinkedIn
                </span>

                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://leetcode.com/u/bharath_K_572/"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span className="contact-link-left">
                  LeetCode
                </span>

                <ArrowUpRight size={19} />
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-inner">

          <p>
            ©2026 Bharath K
          </p>

         
        </div>

      </footer>

    </main>
  );
}