import Image from "next/image";

export default function Home() {
  return (
    <div id="home">
      <header>
        <a className="monogram" href="#home" aria-label="Bharath K home">BK</a>
        <nav aria-label="Portfolio">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <div className="profile">
          <Image src="/bharath.png" alt="Bharath K" width={451} height={480} preload />
          <div>
            <h1>Bharath K</h1>
            <p className="role">Java &amp; Spring Boot</p>
          </div>
          <p>I’m a third-year Computer Science and Engineering student at SSN College of Engineering, looking for a backend development internship.</p>
          <div className="actions">
            <a href="/resume.pdf" download>Download résumé</a>
            <a href="#contact">Get in touch</a>
          </div>
          <div className="socials">
            <a href="https://github.com/bharathk572">GitHub</a>
            <a href="https://www.linkedin.com/in/bharath-k-49034a318">LinkedIn</a>
            <a href="https://leetcode.com/u/bharath_K_572/">LeetCode</a>
          </div>
        </div>

        <div className="content">
          <section id="projects">
            <h2>Selected projects</h2>
            <article>
              <h3>SpendWise</h3>
              <p>A full-stack expense tracker that lets users record purchases, filter transactions and review their spending.</p>
              <details>
                <summary>Implementation</summary>
                <ul>
                  <li>Secured user accounts with Spring Security and JWT.</li>
                  <li>Built REST APIs to create, read, update and delete expenses, with filtering, sorting and pagination.</li>
                  <li>Separated API data, business logic and database access using DTOs, services and repositories.</li>
                </ul>
                <p>Java, Spring Boot, Spring Security, JWT, React, TypeScript, Tailwind CSS and MySQL.</p>
              </details>
              <a href="https://github.com/bharathk572/SpendWise" aria-label="View SpendWise on GitHub">View on GitHub</a>
            </article>
            <article>
              <h3>Grocery Store Management System</h3>
              <p>A Java Swing desktop app for running a grocery store. Staff manage stock and review sales, while customers can fill a cart, apply coupons and check out.</p>
              <details>
                <summary>Implementation</summary>
                <ul>
                  <li>Built separate customer and administrator workflows for inventory, billing, sales reports and order history.</li>
                  <li>Used Java Collections to manage data in memory and file I/O to save it between sessions.</li>
                </ul>
              </details>
              <a href="https://github.com/bharathk572/Grocery-Store-Management-System" aria-label="View Grocery Store Management System on GitHub">View on GitHub</a>
            </article>
          </section>

          <section id="about">
            <h2>About me</h2>
            <p>I focus on backend development with Java and Spring Boot. I’m especially interested in API design, database management and application security.</p>
            <p>I’ve solved 150+ problems on LeetCode to sharpen my skills in data structures and algorithms.</p>
          </section>

          <section id="skills">
            <h2>Technical skills</h2>
            <dl>
              <dt>Languages</dt><dd>Java, Python, C, TypeScript</dd>
              <dt>Web &amp; backend</dt><dd>Spring Boot, Spring Security, JWT, REST APIs, HTML, Tailwind CSS</dd>
              <dt>Databases</dt><dd>MySQL, MongoDB, Oracle SQL</dd>
              <dt>Data science</dt><dd>NumPy, Pandas, Matplotlib, Scikit-learn</dd>
              <dt>Tools</dt><dd>Git, GitHub, VS Code, IntelliJ IDEA, Postman</dd>
            </dl>
          </section>

          <section id="education">
            <h2>Education</h2>
            <h3>SSN College of Engineering</h3>
            <p>B.E. in Computer Science and Engineering, 2024–2028</p>
            <p>CGPA of 7.112/10 through semester four.</p>
            <details>
              <summary>Relevant coursework</summary>
              <p>Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks and Software Engineering.</p>
            </details>
            <h3>Thiruvalluvar Higher Secondary School</h3>
            <dl>
              <dt>Class XII</dt><dd>95.33% (2023–2024)</dd>
              <dt>Class X</dt><dd>82.60% (2021–2022)</dd>
            </dl>
          </section>

          <section id="certifications">
            <h2>NPTEL certifications</h2>
            <h3>Introduction to Industry 4.0 and Industrial Internet of Things</h3>
            <p>Elite with a score of 84%</p>
            <h3>Privacy and Security in Online Social Media</h3>
            <p>Elite</p>
          </section>

          <section id="contact">
            <h2>Get in touch</h2>
            <p>If you’re hiring a software development intern or would like to discuss my work, you can reach me at <a href="mailto:bharathk12572@gmail.com">bharathk12572@gmail.com</a>.</p>
          </section>
        </div>
      </main>
      <footer>© 2026 Bharath K <a href="#home">Back to top</a></footer>
    </div>
  );
}
