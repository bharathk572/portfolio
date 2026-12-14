# Bharath K | Portfolio

[Live portfolio](https://bharathk-portfolio.vercel.app/) · [Résumé (PDF)](public/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/bharath-k-49034a318) · [GitHub](https://github.com/bharathk572)

I’m a third-year Computer Science and Engineering student at SSN College of Engineering. I focus on backend development with Java and Spring Boot, particularly API design, database management and application security. I’ve solved [150+ problems on LeetCode](https://leetcode.com/u/bharath_K_572/).

## Selected projects

### [SpendWise](https://github.com/bharathk572/SpendWise)

A full-stack expense tracker with a React and TypeScript interface. I built the REST APIs with Spring Boot, secured them with Spring Security and JWT, and used MySQL to store expenses. Users can filter, sort and page through their records.

### [Grocery Store Management System](https://github.com/bharathk572/Grocery-Store-Management-System)

A Java Swing desktop application with separate workflows for administrators and customers. It supports inventory management, shopping carts, coupons, billing and sales reports. Java Collections manage the application data, and file storage preserves it between sessions.

## About this site

The portfolio uses Next.js 16, React 19, TypeScript and plain CSS. Next.js generates the homepage as static HTML. Visitors can expand project details, review my [skills and coursework](https://bharathk-portfolio.vercel.app/#skills), browse my [education](https://bharathk-portfolio.vercel.app/#education) and [NPTEL certifications](https://bharathk-portfolio.vercel.app/#certifications), or [get in touch](https://bharathk-portfolio.vercel.app/#contact).

## Run locally

Install Node.js 20.9 or later and npm, then run the following commands.

```bash
git clone https://github.com/bharathk572/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API keys or database setup are required.

## Check and preview a production build

```bash
npm run lint
npm run build
npm start
```

Stop the development server first if it’s using port 3000.

## Update the portfolio

| File | What to edit |
| --- | --- |
| [app/page.tsx](app/page.tsx) | Introduction, projects, skills, education, certifications and contact links |
| [app/globals.css](app/globals.css) | Colours, typography, portrait styling and responsive layouts |
| [app/layout.tsx](app/layout.tsx) | Page title and description |
| [public/bharath.png](public/bharath.png) | Portrait with a transparent background |
| [public/resume.pdf](public/resume.pdf) | Downloadable résumé |
