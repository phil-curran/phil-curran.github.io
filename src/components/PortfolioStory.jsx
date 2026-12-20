import { FiBookOpen, FiCode, FiLayers, FiArrowUpRight, FiBriefcase } from "react-icons/fi";
import snowflakeMark from "../assets/logos/snowflake-mark.svg";
import redfinMark from "../assets/logos/redfin.svg";
import washingtonMark from "../assets/logos/washington.png";
import wisconsinMark from "../assets/logos/wisconsin.svg";
import herzingMark from "../assets/icons/herzing.png";

const courses = [
  {
    title: "Snowflake Well Architected",
    topic: "Architecture & Technical Judgment",
    description: "From scoping an architecture review to weighing findings and presenting recommendations.",
    time: "3 hours",
    url: "https://learn.snowflake.com/en/courses/OD-SWAF/",
  },
  {
    title: "Generative & Agentic AI for Executives",
    topic: "AI Education",
    description: "Connecting AI adoption, governance, and experimentation with business decisions.",
    time: "30 minutes",
    url: "https://learn.snowflake.com/en/courses/OD-SXGAEX/",
  },
  {
    title: "Multi-Factor Authentication Essentials",
    topic: "Security & Platform Adoption",
    description: "Helping Snowflake users apply authentication policies and troubleshoot common issues.",
    time: "30 minutes",
    url: "https://learn.snowflake.com/en/courses/OD-MFA/",
  },
];

export function AboutSummary() {
  return <p className="about-summary">Technical curriculum, learning platforms, and AI-enabled education. Built on 10+ years in online learning.</p>;
}

export function About() {
  return <div className="about-intro">
    <p>I started in instructional design. The more learning experiences I built, the more interested I became in the tools and systems underneath them.</p>
    <p>That curiosity led me into software engineering, content automation, and learning platforms. Today, my work at Snowflake brings those interests together through technical curriculum, learning operations, and AI-enabled tools.</p>
  </div>;
}

export function Practice() {
  return <div className="practice-list">
    <article><FiCode aria-hidden="true" /><div><h3>Learning Systems &amp; AI</h3><p>Tools, integrations, and data that support the learning experience.</p></div></article>
    <article><FiBookOpen aria-hidden="true" /><div><h3>Learning Experience Design</h3><p>Courses, demonstrations, and practice that make technical ideas usable.</p></div></article>
    <article><FiLayers aria-hidden="true" /><div><h3>Creative Technology &amp; Automation</h3><p>Experiments in interactive content, authoring, and reusable workflows.</p></div></article>
  </div>;
}

export function Courses() {
  return <section id="courses" className="story-section wrap">
    <p className="section-label"><FiBookOpen aria-hidden="true" /> Published Courses</p>
    <div className="section-heading"><h2>Technical Learning at Snowflake.</h2></div>
    <p className="section-lead">Courses I developed for Snowflake University, spanning executive AI education, security, and architecture.</p>
    <div className="course-list">
      {courses.map(course => <a className="course-row" key={course.url} href={course.url}>
        <div><span className="course-topic">{course.topic}</span><h3>{course.title}</h3><p>{course.description}</p>
        <span className="course-meta">Free On-Demand Course · {course.time}</span></div>
        <FiArrowUpRight aria-hidden="true" />
      </a>)}
    </div>
  </section>;
}

export function Experiments() {
  return <div className="project-experiments">
    <p className="section-label"><FiCode aria-hidden="true" /> Experiments</p>
    <h2>Tools I’m Exploring</h2>
    <p className="section-lead">Independent prototypes. None of these repositories are public yet.</p>
    <div className="experiment-list">
      <details><summary><span><small>Authoring Prototype · Approved to Publish</small>MDX Course Engine</span></summary>
        <div><p>A React course player for authors who write lessons as MDX plus a course manifest. It renders interactive blocks, gates later lessons on progress, and packages the same source for the web, SCORM 1.2, or xAPI.</p><p>This is not a LiaScript fork. LiaScript-style shorthand is only an authoring influence. The sample is a synthetic catalog called “The learning collection.” A license file is the remaining step before publication.</p><ul className="tech-tags"><li>React</li><li>TypeScript</li><li>MDX</li><li>SCORM</li><li>xAPI</li></ul></div>
      </details>
      <details><summary><span><small>Learning Infrastructure · Unpublished</small>Local xAPI Learning Record Store</span></summary>
        <div><p>A Fastify and MongoDB store for xAPI statements, with API-key or Basic auth, voiding, cursor pagination, and a small admin UI. It is the local record store the course prototypes can post to.</p><p>Unit tests and a CI workflow exist. This is not an xAPI conformance certificate, and there is no recorded production launch. The license is ISC. Whether this repository is independent of employment is still open.</p><ul className="tech-tags"><li>xAPI</li><li>Fastify</li><li>MongoDB</li><li>TypeScript</li></ul></div>
      </details>
      <details><summary><span><small>Interactive Content · Unpublished</small>Four H5P-Style Questions</span></summary>
        <div><p>React components for Mark the Words, Multiple Choice, True/False, and Drag the Words. They score an attempt and hand xAPI statements to the host. A Vite playground runs them with synthetic questions.</p><p>The parameters follow named H5P content types. The project does not load H5P packages or claim H5P compatibility.</p><ul className="tech-tags"><li>React</li><li>TypeScript</li><li>xAPI</li></ul></div>
      </details>
      <details><summary><span><small>Course Review Prototype · Unpublished</small>Reviewing Learning in Context</span></summary>
        <div><p>A local Next.js tool for commenting on a running xAPI course, organizing feedback by version, and viewing collected statements. Comments use a patched copy of annotate.js.</p><p>The deployment described in the spec is not built. This prototype is not in the current submission.</p><ul className="tech-tags"><li>Next.js</li><li>xAPI</li><li>Annotations</li></ul></div>
      </details>
    </div>
  </div>;
}

const experience = [
  { company: "Snowflake", title: "Content Developer / Instructional Designer", period: "March 2025 — Present", mark: snowflakeMark, description: "Develop technical learning experiences for Snowflake University, translating cloud-data, security, AI, and platform-architecture concepts into practical training. My work includes on-demand course development and maintenance of the Hands-On Badge courses." },
  {
    company: "Redfin",
    mark: redfinMark,
    title: "Technical Learning Developer II",
    period: "Previously",
    description: "Created blended technical learning and software training to support product adoption. Worked across teams on learning experiences and owned Appcues as a tool for in-product guidance.",
    points: [
      "Designed and implemented blended training for new hires, sales support, and business operations, combining instructor-led, virtual, and self-paced eLearning. Reduced new-hire time to productivity by 35% and improved support staff efficiency, driving a 25% increase in overall performance.",
      "Partnered with cross-functional teams to identify learning needs and create multimodal training, from pilots to national rollouts, aligned with organizational goals. Achieved a 40% increase in learner engagement and skill application through ongoing evaluation and optimization.",
      "Collaborated with product and program managers to implement Appcues, a digital adoption platform, supporting on-demand learning for 4,000+ operations and sales employees. Resulted in 14,000+ monthly support touchpoints and a 50% faster proficiency rate for new users of Redfin’s proprietary CRM.",
      "Redesigned new employee orientation, offering an overview of leadership, values, mission, and company culture to enhance the onboarding experience.",
      "Developed a week-long New Agent Training course that integrates eLearning, virtual classrooms, role play, and evaluations to ensure agents’ job readiness.",
    ],
  },
  {
    company: "University of Washington · Foster School of Business",
    mark: washingtonMark,
    title: "Lead Instructional Designer",
    period: "Previously",
    description: "Developed Hybrid MBA courses and standardized course templates. Built Google Apps tools for content generation, asset tracking, and project management, connecting instructional design with the systems supporting course production.",
    points: [
      "Led development of 50% of the course content for the Foster School of Business Hybrid MBA program.",
      "Designed a comprehensive project management playbook for course development, implementing user feedback loops to enhance and adjust course content, resulting in a 150% boost in student net promoter score (NPS) and curriculum satisfaction, and a 50% rise in faculty nominations for teaching excellence and curriculum innovation.",
      "Created a scalable Google Cloud app to streamline creation of web-based LMS content.",
      "Built a public-facing Google Cloud app for project management: automated timeline creation, a burndown chart to visualize progress, and asset catalog and tracking for timely completion of deliverables and transparency for leadership.",
      "Established standardized development tools and templates using Google Apps to maintain uniform quality and user experience throughout the platform and curriculum.",
      "Our team was nominated for UW’s Distinguished Staff award for Innovation Excellence.",
    ],
  },
  {
    company: "University of Washington · HR Modernization",
    mark: washingtonMark,
    title: "Instructional Designer / Training Specialist",
    period: "August 2016 — March 2017",
    description: "Translated technical documentation and business processes into training, reference guides, and interactive resources for the university’s Workday transition. Developed web prototypes and delivered hands-on software demonstrations.",
    points: [
      "Supported the Workday Payroll Modernization project as a technical curriculum developer.",
      "Led development of the initial prototype for the Integrated Services Center website, improving access to training resources and Workday support for 40,000 users across multiple campuses.",
      "Applied ADDIE / SAM methodology to convert technical business process documentation into user-friendly reference material.",
      "Conducted software training sessions for campus leadership.",
    ],
  },
  {
    company: "University of Wisconsin–Madison",
    mark: wisconsinMark,
    title: "Instructional Designer",
    period: "September 2013 — August 2016",
    description: "Developed online and blended courses for the Educational Innovation Initiative, including MOOCs on Coursera. Supported faculty with evidence-based course design and contributed to the TeachOnline@UW training community.",
    points: [
      "Led development of two massive online open courses (MOOCs) with Coursera, seen by over 40,000 students internationally.",
      "Developed and facilitated training programs for over 300 new online faculty across the entire UW System.",
      "Increased student throughput by 250% by developing blended undergraduate business coursework.",
    ],
  },
  { company: "Herzing University Online", mark: herzingMark, title: "Instructional Designer / Curriculum Manager", period: "October 2012 — September 2013", description: "Partnered with subject-matter experts on instructional content and interactive multimedia. Co-authored training for faculty and subject-matter experts covering course design and facilitation." },
  { company: "Herzing University Online", mark: herzingMark, title: "Assistant Professor · General Education", period: "March 2010 — September 2018", description: "Taught online psychology courses, supported students, and contributed to curriculum improvement and course quality reviews." },
];

export function Experience() {
  return <section id="experience" className="story-section wrap">
    <p className="section-label"><FiBriefcase aria-hidden="true" /> Experience</p>
    <h2>Learning, Building,<br />and Connecting the Two.</h2>
    <div className="experience-timeline">
      {experience.map(job => <details className={job.mark ? "has-timeline-mark" : undefined} name="career-experience" key={job.company + job.title}>
        <summary>
          {job.mark ? <img className="experience-timeline-mark" src={job.mark} alt="" /> : null}
          <span className="experience-period">{job.period}</span>
          <span className="experience-identity">
            {job.logo ? <img className="experience-logo" src={job.logo} alt="" /> : null}
            <span>
              <span className="experience-title">{job.title}</span>
              <span className="experience-company">{job.company}</span>
            </span>
          </span>
          <span className="experience-toggle" aria-hidden="true" />
        </summary>
        <div className="experience-description">
          <p>{job.description}</p>
          {job.points?.length ? <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul> : null}
        </div>
      </details>)}
    </div>
  </section>;
}
