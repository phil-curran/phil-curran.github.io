import { useEffect, useState } from "react";
import { FiHome, FiBriefcase, FiBookOpen, FiGrid, FiTool, FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { About, AboutSummary, Courses, Experience, Practice } from "./components/PortfolioStory";
import { FaRegFilePdf } from "react-icons/fa";
import portrait from "./assets/img/phil-color.png";
import Projects, { projects } from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import "semantic-ui-css/components/menu.min.css";
import "semantic-ui-css/components/button.min.css";
import "semantic-ui-css/components/card.min.css";
import "semantic-ui-css/components/segment.min.css";
import "@fontsource-variable/inter/index.css";
import "./portfolio.css";

const resume = "https://drive.google.com/file/d/1wcIuIolFxh7GOwzquwt_FY4ZvVVV4y6_/view?usp=drive_link";

const navigation = [
  ["home", "Home", FiHome], ["experience", "Experience", FiBriefcase],
  ["courses", "Courses", FiBookOpen], ["projects", "Selected Work", FiGrid],
  ["skills", "Skills", FiTool],
  ["contact", "Contact", FiMail],
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const project = projects.find(item => hash === "#work/" + item.slug);
  useEffect(() => {
    document.title = project ? project.title + " | Phil Curran" : "Phil Curran | Learning Design & Development";
    if (project) {
      document.getElementById("case-study")?.focus();
      window.scrollTo(0, 0);
    } else if (hash === "#home") {
      window.scrollTo(0, 0);
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [project, hash]);
  useEffect(() => {
    if (project) {
      setActiveSection("projects");
      return;
    }
    const updateSection = () => {
      const viewport = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      // The current section is the last one whose top has crossed the viewport
      // midpoint, so a heading in the upper half is current. On a tall window
      // Skills never reaches that line; its line then sits inside the block.
      const midpoint = viewport * 0.5;
      const skills = document.getElementById("skills");
      const contact = document.getElementById("contact");
      let skillsLine = midpoint;
      if (skills && contact) {
        const topAtEnd = skills.offsetTop + viewport - scrollHeight;
        if (topAtEnd > midpoint) {
          const footerTopAtEnd = contact.offsetTop + viewport - scrollHeight;
          const into = Math.min(140, skills.offsetHeight * 0.35);
          skillsLine = Math.min(topAtEnd + into, footerTopAtEnd - 1);
        }
      }
      let current = "home";
      for (const [id] of navigation) {
        const el = document.getElementById(id);
        if (!el) continue;
        const line = id === "skills" ? skillsLine : midpoint;
        if (el.getBoundingClientRect().top <= line) current = id;
      }
      const skillsTop = skills?.getBoundingClientRect().top;
      const contactTop = contact?.getBoundingClientRect().top;
      const atFooter = window.scrollY + viewport >= scrollHeight - 2;
      if ((contactTop != null && contactTop <= midpoint) || (atFooter && skillsTop != null && skillsTop <= skillsLine)) {
        current = "contact";
      }
      setActiveSection(current);
    };
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [project]);
  return <div className="portfolio">
    <a className="skip" href="#main-content">Skip to content</a>
    <nav className="section-rail" aria-label="Page sections">
      {navigation.map(([id, label, Icon]) => <a key={id} href={"#" + id} aria-label={label} aria-current={activeSection === id ? "location" : undefined}>
        <Icon aria-hidden="true" /><span>{label}</span>
      </a>)}
    </nav>
    <main id="main-content">
    {project ? <article id="case-study" className="study wrap" tabIndex="-1">
      <a className="ui basic inverted button back" href="#projects">← All Work</a><project.component />
    </article> : <>
      <section id="home" className="hero wrap">
        <div className="intro">
          <div className="hero-heading">
            <div className="hero-heading-copy">
              <span className="section-label"><FiHome aria-hidden="true" /> Welcome</span>
              <h1>Hi, I’m Phil Curran<span>.</span></h1>
              <p className="intro-lead">I design learning experiences and build the systems behind them.</p>
              <AboutSummary />
            </div>
            <div className="hero-aside">
              <img className="hero-portrait" src={portrait} alt="Phil Curran" />
              <div className="hero-social">
                {[
                  ["mailto:pecurran@outlook.com", "Let's Talk!", FiMail],
                  [resume, "Resume", FaRegFilePdf],
                  ["https://github.com/phil-curran", "GitHub Projects", FiGithub],
                  ["https://www.linkedin.com/in/philcurran/", "Connect on LinkedIn", FiLinkedin],
                ].map(([href, label, Icon]) => <a key={label} href={href} aria-label={label}>
                  <Icon aria-hidden="true" /><span className="hero-tooltip" aria-hidden="true">{label}</span>
                </a>)}
              </div>
            </div>
          </div>
          <About />
          <Practice />
        </div>
      </section>
      <Experience/><Courses/><Projects/><Skills/>
    </>}
    </main>
    <footer id="contact">
      <div className="wrap foot">
        <h2>Let&apos;s Talk!</h2>
        <div className="hero-social">
          {[
            ["mailto:pecurran@outlook.com", "Let's Talk!", FiMail],
            [resume, "Resume", FaRegFilePdf],
            ["https://github.com/phil-curran", "GitHub Projects", FiGithub],
            ["https://www.linkedin.com/in/philcurran/", "Connect on LinkedIn", FiLinkedin],
          ].map(([href, label, Icon]) => <a key={label} href={href} aria-label={label}>
            <Icon aria-hidden="true" /><span className="hero-tooltip" aria-hidden="true">{label}</span>
          </a>)}
        </div>
      </div>
    </footer>
  </div>;
}
