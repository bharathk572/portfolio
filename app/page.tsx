import Image from "next/image";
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

const socials = [
  ["GitHub", "https://github.com/bharathk572"],
  ["LinkedIn", "https://www.linkedin.com/in/bharath-k-49034a318"],
  ["LeetCode", "https://leetcode.com/u/bharath_K_572/"],
];

function Socials() {
  return <div className="socials">
    {socials.map(([name, href]) => (
      <a key={name} href={href} target="_blank" rel="noreferrer">
        {name} <span aria-hidden="true">↗</span>
      </a>
    ))}
  </div>;
}

export default function Home() {
  return (
    <div id="home">
      <header>
        <a className="logo" href="#home" aria-label="Bharath K home">BK</a>
        <nav>
          {["Projects", "About", "Skills", "Education", "Certifications", "Contact"].map(label =>
            <a href={"#" + label.toLowerCase()} key={label}>{label}</a>
          )}
        </nav>
        <a className="resume" href="/resume.pdf" download>Resume
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
          </svg>
        </a>
      </header>
      <main>
        <section className="hero">
          <div>
            <h1>Bharath K</h1>
            <p className="intro">Backend development</p>
            <p className="bio">I’m a third-year Computer Science and Engineering student at SSN College of Engineering. For SpendWise, I built REST APIs with Java and Spring Boot to authenticate users and track expenses.</p>
            <div className="actions">
              <a className="button" href="#projects">View projects</a>
              <Socials />
            </div>
          </div>
          <div className="portrait">
            <svg viewBox="0 0 500 500" aria-hidden="true">
              {Array.from({ length: 20 }, (_, i) => (
                <ellipse key={i} cx="250" cy="245" rx={145 + i * 5} ry="206"
                  transform={`rotate(${i * 4 - 48} 250 245)`} />
              ))}
            </svg>
            <Image src="/bharath.png" alt="Portrait of Bharath K" width={451} height={480} preload />
          </div>
        </section>

        <section id="projects">
          <h2>Selected projects</h2>
          {projects.map(project => (
            <article key={project.title}>
              <svg className="symbol" viewBox="0 0 32 32" aria-hidden="true">
                {project.number === "01"
                  ? <path d="M5 10V8q0-2 2-2l15-3v7M7 10h19v17H7q-2 0-2-2V8m21 8h-5a3 3 0 0 0 0 6h5"/>
                  : <path d="M3 5h4l4 16h14l4-12H8m7 17a1 1 0 1 1-2 0 1 1 0 1 1 2 0m10 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0"/>}
              </svg>
              <div>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <details>
                  <summary>Project details</summary>
                  <p>{project.description}</p>
                  <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
                  <p><b>Stack</b> · {project.technologies.join(", ")}</p>
                </details>
              </div>
              <a href={project.github} target="_blank" rel="noreferrer">View on GitHub ↗</a>
            </article>
          ))}
        </section>

        <section id="about" className="split">
          <h2>About me</h2>
          <div className="focus">
            <h3>Current focus</h3>
            <p>Backend engineering with Java and Spring Boot</p>
          </div>
          <div>
            <p>I study Computer Science and Engineering at SSN College of Engineering. My interests include API design, database management and application security.</p>
            <p>I’ve solved 150+ problems on LeetCode to sharpen my skills in data structures and algorithms.</p>
          </div>
        </section>
        <section id="skills" className="split">
          <h2>Skills</h2>
          <dl>
            {Object.entries({
              Languages: skills.programming,
              "Web & backend": skills.webBackend,
              Databases: skills.databases,
              "Data science": skills.dataScience,
              Tools: skills.tools,
              Coursework: skills.coursework,
            }).map(([label, items]) => (
              <div key={label}><dt>{label}</dt><dd>{items.join(", ")}</dd></div>
            ))}
          </dl>
        </section>
        <section id="education" className="split">
          <h2>Education</h2>
          <div>
            {education.map(item => (
              <div className="entry" key={item.period}>
                <small>{item.period}</small>
                <h3>{item.institution}</h3>
                <p>{item.degree} · {item.result}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="certifications" className="split">
          <h2>Certifications</h2>
          <div>
            {certifications.map(item => (
              <div className="entry" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.provider} · {item.result}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="split">
          <h2>Get in touch</h2>
          <div>
            <p>I’m interested in software development internships, especially in backend engineering, where I can learn, contribute and build useful software.</p>
            <a className="email" href="mailto:bharathk12572@gmail.com">bharathk12572@gmail.com ↗</a>
            <Socials />
          </div>
        </section>
      </main>
      <footer>© 2026 Bharath K <a href="#home">Back to top ↑</a></footer>
    </div>
  );
}
