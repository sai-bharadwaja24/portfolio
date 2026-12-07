import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Github, Linkedin, Mail, MapPin, Sparkles, X } from "lucide-react";
import "./style.css";

const EMAIL = "saibharadwaja1967@gmail.com";
const GITHUB_URL = "https://github.com/sai-bharadwaja24";
const LINKEDIN_URL = "https://www.linkedin.com/in/sai-bharadwaja-manugarra-a7a6ba331/";

const skills = [
  ["LANGUAGES", ["Python", "JavaScript", "SQL", "Verilog"]],
  ["WEB & BACKEND", ["Node.js", "Express", "React basics", "Flask", "HTML", "CSS", "Socket.IO"]],
  ["ML & DATA", ["Pandas", "NumPy", "Scikit-learn", "TF-IDF", "SMOTE", "Matplotlib", "Plotly"]],
  ["EMBEDDED & HARDWARE", ["Raspberry Pi", "OpenCV", "Modbus RTU", "RS-485", "LPC2148", "Proteus", "ModelSim"]],
  ["TOOLS", ["Git", "GitHub", "SQLite", "Firebase", "VS Code", "Jupyter"]]
];

const projects = [
  {
    no: "01", category: "MACHINE LEARNING", title: "Job Industry Recommendation System",
    short: "Predicts suitable job-industry categories from skills, interests and certification details.",
    overview: "A machine-learning recommendation pipeline that uses a learner's skills, areas of interest and certification-course information to suggest a suitable job-industry category with a probability score.",
    problem: "Career choices can be difficult to narrow down when a learner has a mixed set of skills, interests and certifications.",
    solution: "Text features are prepared with TF-IDF and combined with encoded and scaled fields. Class imbalance is addressed with SMOTE before comparing classification approaches.",
    contribution: "Built the feature-preparation and model-comparison workflow, tested multiple classifiers and explored hyperparameter tuning with GridSearchCV and RandomizedSearchCV.",
    stack: ["Python", "Pandas", "Scikit-learn", "TF-IDF", "SMOTE", "Random Forest", "XGBoost", "CatBoost"],
    mark: "ML", color: "peach", repo: null
  },
  {
    no: "02", category: "MACHINE LEARNING", title: "Job Title Recommendation System",
    short: "Recommends job titles with probability scores using a text-based ML workflow.",
    overview: "A text-based machine-learning system that predicts relevant job titles and returns confidence percentages.",
    problem: "A long list of job titles can make it difficult to identify roles aligned with a learner's skills and profile.",
    solution: "The workflow vectorises job-title text with TF-IDF and encodes labels before fitting a classification model.",
    contribution: "Implemented text preprocessing, label encoding, model training and probability-based output.",
    stack: ["Python", "Pandas", "Scikit-learn", "TF-IDF", "Label Encoding"],
    mark: "AI", color: "blue", repo: null
  },
  {
    no: "03", category: "INDUSTRIAL IOT", title: "Modbus RTU Real-Time Monitor",
    short: "Monitors Schneider Electric Conzerv EM6400 energy meters over RS-485.",
    overview: "A real-time industrial monitoring application for Schneider Electric Conzerv EM6400 energy meters over RS-485 using Modbus RTU.",
    problem: "Electrical readings from multiple meters need to be collected, stored and presented in a way that can be monitored continuously.",
    solution: "A Node.js and Express service polls Modbus registers, distributes live readings through Socket.IO and stores readings in SQLite.",
    contribution: "Implemented serial communication, register parsing, multi-slave polling, persistent readings and the real-time dashboard.",
    stack: ["Node.js", "Express", "Socket.IO", "Modbus RTU", "RS-485", "SQLite", "SerialPort"],
    mark: "RTU", color: "green", repo: "https://github.com/sai-bharadwaja24/real-time-modbus-rtu-monitor"
  },
  {
    no: "04", category: "EMBEDDED SYSTEMS", title: "Smart Access Control on Raspberry Pi",
    short: "Face-detection access workflow with dashboard-assisted approval and real-time event logging.",
    overview: "A Raspberry Pi smart-access prototype using camera-based face detection and a dashboard-assisted decision flow for visitors.",
    problem: "Unknown visitors need a clear review and approval path before a door can be unlocked.",
    solution: "OpenCV handles face detection, Firestore stores event logs, and a web dashboard lets an authorised user accept or reject a visitor. The Pi responds through the servo or relay and buzzer workflow.",
    contribution: "Integrated the camera workflow, Firestore logging, dashboard decision flow and physical access-control components.",
    stack: ["Raspberry Pi 4B", "Python", "OpenCV", "Firebase Firestore", "Servo", "Buzzer"],
    mark: "PI", color: "yellow", repo: null
  },
  {
    no: "05", category: "FULL-STACK / SIMULATION", title: "Railway Crossing Control System",
    short: "Flask simulation with railway-gate logic, traffic lights, vehicle queues and event visualisation.",
    overview: "A Flask-based railway-crossing simulation with a visual control interface and event feedback.",
    problem: "A crossing controller must coordinate railway movement, road traffic and barrier state in a predictable sequence.",
    solution: "The simulation brings together gate and barrier logic, traffic lights, vehicle queue formation, an event log and a live graph.",
    contribution: "Built the Flask interface and the interactive visual elements used to demonstrate crossing behaviour.",
    stack: ["Python", "Flask", "HTML", "CSS", "JavaScript", "Canvas"],
    mark: "RAIL", color: "pink", repo: null
  },
  {
    no: "06", category: "DATA ENGINEERING & ANALYTICS", title: "Mutual Fund Analytics & ETL Pipeline",
    short: "ETL pipeline for NAV data, validation, SQLite storage and fund analytics visualisations.",
    overview: "An ETL and analytics project for mutual-fund NAV data, with a local data model and visual exploration.",
    problem: "Fund data needs to be validated and organised before it can be explored consistently across trends and categories.",
    solution: "The project covers NAV data ingestion, validation and cleaning, a SQLite model, NAV trend exploration, fund correlation and sector-allocation visualisations.",
    contribution: "The current project record supports the ETL and analytics scope described here; additional implementation details can be added when the repository is available.",
    stack: ["Python", "Pandas", "NumPy", "SQLAlchemy", "SQLite", "Plotly"],
    mark: "NAV", color: "lavender", repo: null
  },
  {
    no: "07", category: "ACADEMIC PROJECT", title: "Hospital Management System",
    short: "Academic software-engineering project documented with project estimation measures.",
    overview: "An academic software-engineering project documented through standard project estimation measures.",
    problem: "A project plan needs a transparent estimate of development effort, schedule and staffing.",
    solution: "The project record uses effort, development time, staff size and productivity as its estimation dimensions.",
    contribution: "Prepared the project estimation and software-engineering documentation described in the project record.",
    stack: ["Software Engineering", "Project Estimation"],
    mark: "HMS", color: "cream", repo: null
  }
];

const sections = ["cover", "about", "work", "contact"];
const tabs = [
  ["cover", "Cover", "tab-cover"],
  ["about", "About", "tab-about"],
  ["work", "Work", "tab-work"],
  ["contact", "Say hi", "tab-say"]
];

function SpiralBinding() {
  return <div className="spiral-binding" aria-hidden="true">
    {Array.from({ length: 17 }, (_, index) => <span className="spiral-loop" key={index} />)}
  </div>;
}

function PageFooter({ number, label }) {
  return <div className="page-footer"><span>{number} / 04</span><span>{label}</span><span>SAI BHARADWAJA · BENGALURU</span></div>;
}

function CoverSpread({ onWork }) {
  return <>
    <section className="paper-page left-page cover-left">
      <div className="page-topline"><span>SKETCHBOOK Nº 14</span><span>BENGALURU, INDIA</span></div>
      <div className="cover-profile">
        <div className="portrait-frame">
          <img src="/sai-portrait.webp" alt="Hand-drawn portrait of Sai Bharadwaja" />
          <span className="portrait-tape" />
          <span className="portrait-caption">ME, ON A GOOD DAY ✳</span>
        </div>
        <div className="cover-intro">
          <span className="hand-note">← me, on a good day</span>
          <h1>Sai<br /><strong>Bharadwaja</strong></h1>
          <span className="highlight-label">Electronics & Computer Engineering</span>
          <p>Building practical solutions with AI, software and embedded systems.</p>
          <span className="cover-location"><MapPin size={12} /> Bengaluru, India</span>
        </div>
      </div>
      <div className="cover-email"><Mail size={13} /><a href={"mailto:" + EMAIL}>{EMAIL}</a></div>
      <PageFooter number="01" label="THE COVER" />
      <div className="paper-corner" aria-hidden="true" />
    </section>
    <section className="paper-page right-page cover-right">
      <div className="page-topline"><span>PERSONAL ARCHIVE</span><span>OPEN EDITION · 2026</span></div>
      <div className="cover-doodle" aria-hidden="true">
        <div className="doodle-envelope">✉</div>
        <div className="doodle-spark">✳</div>
        <div className="doodle-wave">⌁</div>
      </div>
      <p className="cover-count">7 projects live<br />in this sketchbook</p>
      <button className="ink-button" onClick={onWork}>Open the work <ArrowUpRight size={15} /></button>
      <div className="cover-hint">drag or click the corner ↘<br />or use the tabs on your keyboard</div>
      <PageFooter number="01" label="WELCOME TO MY WORK" />
      <div className="paper-corner" aria-hidden="true" />
    </section>
  </>;
}

function AboutSpread() {
  return <>
    <section className="paper-page left-page">
      <div className="page-topline"><span>01 — THE PERSON</span><span>ABOUT ME</span></div>
      <div className="spread-title"><span className="hand-note">a little introduction</span><h2>Hi, I'm <em>Sai.</em></h2></div>
      <p className="large-copy">I'm a final-year B.Tech student in <strong>Electronics and Computer Engineering</strong>, graduating in 2027.</p>
      <p>I enjoy working where software meets systems — from machine-learning models and data pipelines to embedded devices, industrial communication and interactive web applications.</p>
      <p>I like understanding how things work, building practical prototypes, and improving them until the pieces fit together.</p>
      <div className="about-facts">
        <div><span>BASED IN</span><strong>Bengaluru, India</strong></div>
        <div><span>GRADUATION</span><strong>2027 · EXPECTED</strong></div>
        <div><span>FOCUS</span><strong>Software · ML · IoT</strong></div>
      </div>
      <PageFooter number="02" label="ABOUT · 1 OF 2" />
    </section>
    <section className="paper-page right-page">
      <div className="page-topline"><span>02 — THE TOOLBOX</span><span>TOOLS & INTERESTS</span></div>
      <div className="spread-title"><span className="hand-note">things I reach for</span><h2>Curiosity is<br /><em>my toolkit.</em></h2></div>
      <div className="notebook-skill-groups">
        {skills.map(([title, items], index) => <div className="notebook-skill" key={title}>
          <span className="skill-index">0{index + 1}</span>
          <div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>
        </div>)}
      </div>
      <div className="sticky-note">Always learning something new.<br />Always building. ✳</div>
      <PageFooter number="02" label="ABOUT · 2 OF 2" />
    </section>
  </>;
}

function WorkSpread({ onProject }) {
  return <>
    <section className="paper-page left-page work-left">
      <div className="page-topline"><span>03 — THE INDEX</span><span>SELECTED BUILDS</span></div>
      <div className="spread-title work-title"><span className="hand-note">a few things I've made</span><h2>Work <em>index.</em></h2></div>
      <div className="project-index-list">
        {projects.map(project => <button type="button" className="project-index-row" key={project.no} onClick={() => onProject(project)}>
          <span className={"project-mini-mark " + project.color}>{project.mark}</span>
          <span className="project-index-copy"><small>{project.no} · {project.category}</small><strong>{project.title}</strong><span>{project.short}</span></span>
          <ArrowUpRight size={16} />
        </button>)}
      </div>
      <PageFooter number="03" label="WORK · PROJECT INDEX" />
    </section>
    <section className="paper-page right-page work-right">
      <div className="page-topline"><span>04 — THE WORK</span><span>PROJECT NOTES</span></div>
      <div className="work-feature-art">
        <div className="feature-scribble">✳</div>
        <div className="feature-card"><span>SELECTED</span><strong>01—07</strong><small>ACADEMIC & INDEPENDENT BUILDS</small></div>
      </div>
      <span className="highlight-label">A COLLECTION OF CURIOSITY</span>
      <h2 className="work-statement">Small ideas.<br /><em>Real things built.</em></h2>
      <p>Choose any project from the index. Each entry opens a full project note with the problem, approach, what I built, my contribution and the technologies used.</p>
      <div className="work-stats"><div><strong>07</strong><span>PROJECTS</span></div><div><strong>05</strong><span>CORE AREAS</span></div><div><strong>∞</strong><span>IDEAS</span></div></div>
      <PageFooter number="03" label="WORK · PROJECT NOTES" />
    </section>
  </>;
}

function ProjectSpread({ project, onBack }) {
  if (!project) return <WorkSpread onProject={() => {}} />;
  return <>
    <section className="paper-page left-page project-detail-left">
      <div className="page-topline"><span>PROJECT FILE / {project.no}</span><span>{project.category}</span></div>
      <button className="back-link" onClick={onBack}><ArrowLeft size={13} /> BACK TO WORK INDEX</button>
      <div className="detail-mark-wrap"><div className={"detail-mark " + project.color}>{project.mark}</div><span className="hand-note">project notes · {project.no}</span></div>
      <h2 className="detail-title">{project.title}</h2>
      <p className="detail-overview">{project.overview}</p>
      <div className="detail-section"><h3>THE PROBLEM</h3><p>{project.problem}</p></div>
      <div className="detail-section"><h3>THE APPROACH</h3><p>{project.solution}</p></div>
      <PageFooter number={project.no} label="PROJECT CASE STUDY · 1 OF 2" />
    </section>
    <section className="paper-page right-page project-detail-right">
      <div className="page-topline"><span>WHAT I BUILT</span><span>IMPLEMENTATION</span></div>
      <div className="project-visual-note">
        <span className="visual-note-mark">✳</span>
        <span>PROJECT SNAPSHOT</span>
        <small>Technical overview · {project.no}</small>
      </div>
      <div className="detail-section contribution"><h3>MY CONTRIBUTION</h3><p>{project.contribution}</p></div>
      <div className="detail-stack"><h3>BUILT WITH</h3><div className="skill-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></div>
      {project.repo ? <a className="repo-button" href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> GITHUB REPOSITORY <ArrowUpRight size={13} /></a> : <span className="repo-placeholder">PROJECT DETAILS · REPOSITORY LINK NOT ADDED</span>}
      <button className="next-project-link" onClick={onBack}><ArrowLeft size={13} /> RETURN TO THE PROJECT INDEX</button>
      <PageFooter number={project.no} label="PROJECT CASE STUDY · 2 OF 2" />
    </section>
  </>;
}

function ContactSpread() {
  return <>
    <section className="paper-page left-page contact-page-left">
      <div className="page-topline"><span>05 — SAY HELLO</span><span>OPEN FOR CONVERSATIONS</span></div>
      <span className="hand-note">end of the notebook, start of a conversation</span>
      <h2 className="contact-heading">Say <em>hi!</em></h2>
      <p className="large-copy">Have a project, role or idea in mind?</p>
      <p>I'm open to fresher opportunities and conversations around software development, machine learning, embedded systems and IoT.</p>
      <div className="contact-location"><MapPin size={16} /><span>Bengaluru, Karnataka, India</span></div>
      <PageFooter number="04" label="SAY HI · 1 OF 2" />
    </section>
    <section className="paper-page right-page contact-page-right">
      <div className="page-topline"><span>LET'S CONNECT</span><span>RETURN ADDRESS</span></div>
      <div className="contact-sticker"><span>MAIL ME</span><Mail size={24} /><strong>HELLO<br />THERE ✳</strong></div>
      <h2>Let's make<br /><em>something real.</em></h2>
      <a className="contact-email-link" href={"mailto:" + EMAIL}><Mail size={17} /> {EMAIL}</a>
      <div className="contact-social-links">
        <a href={GITHUB_URL} target="_blank" rel="noreferrer"><Github size={17} /> GITHUB <ArrowUpRight size={13} /></a>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer"><Linkedin size={17} /> LINKEDIN <ArrowUpRight size={13} /></a>
      </div>
      <div className="contact-footer-note">THANKS FOR FLIPPING THROUGH ✳</div>
      <PageFooter number="04" label="SAY HI · 2 OF 2" />
    </section>
  </>;
}

function App() {
  const [section, setSection] = useState("cover");
  const [activeProject, setActiveProject] = useState(null);
  const [turnDirection, setTurnDirection] = useState("next");
  const [isTurning, setIsTurning] = useState(false);
  const timerRef = useRef(null);
  const currentIndex = sections.indexOf(section);

  const turnTo = (nextSection, project = null, direction = null) => {
    if (isTurning) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const nextIndex = sections.indexOf(nextSection);
    const resolvedDirection = direction || (nextIndex >= 0 && currentIndex >= 0 && nextIndex < currentIndex ? "previous" : "next");
    setTurnDirection(resolvedDirection);
    setIsTurning(true);
    timerRef.current = window.setTimeout(() => {
      setSection(nextSection);
      setActiveProject(project);
      setIsTurning(false);
      timerRef.current = null;
    }, 720);
  };

  const openProject = project => turnTo("work", project, "next");
  const backToWork = () => turnTo("work", null, "previous");
  const navigate = nextSection => {
    if (nextSection === section && !activeProject) return;
    turnTo(nextSection, null);
  };
  const nextPage = () => {
    if (activeProject) return backToWork();
    navigate(sections[(currentIndex + 1) % sections.length]);
  };
  const previousPage = () => {
    if (activeProject) return backToWork();
    navigate(sections[(currentIndex - 1 + sections.length) % sections.length]);
  };

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === "ArrowRight" && !event.altKey && !event.ctrlKey && !event.metaKey) {
        const tag = document.activeElement?.tagName;
        if (tag !== "A" && tag !== "BUTTON" && tag !== "INPUT" && tag !== "TEXTAREA") nextPage();
      }
      if (event.key === "ArrowLeft" && !event.altKey && !event.ctrlKey && !event.metaKey) {
        const tag = document.activeElement?.tagName;
        if (tag !== "A" && tag !== "BUTTON" && tag !== "INPUT" && tag !== "TEXTAREA") previousPage();
      }
      if (event.key === "Escape" && activeProject) backToWork();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [section, activeProject, isTurning]);

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  const pageContent = activeProject
    ? <ProjectSpread project={activeProject} onBack={backToWork} />
    : section === "cover" ? <CoverSpread onWork={() => navigate("work")} />
    : section === "about" ? <AboutSpread />
    : section === "work" ? <WorkSpread onProject={openProject} />
    : <ContactSpread />;

  return <div className="sketchbook-site">
    <header className="site-header">
      <a className="site-mark" href="#top">SBM<span>®</span></a>
      <div className="header-caption"><span className="header-dot" /> AN INTERACTIVE NOTEBOOK · BENGALURU, INDIA</div>
      <a className="header-contact" href={"mailto:" + EMAIL}>SAY HELLO <ArrowUpRight size={14} /></a>
    </header>

    <main id="top" className="notebook-stage">
      <div className="stage-note stage-note-left">A FEW THINGS I'VE MADE <span>✳</span></div>
      <div className="book-perspective">
        <div className="book-shadow" />
        <div className="book-cover">
          <div className="book-top-hardware"><span>SKETCHBOOK Nº 14</span><span>SAI BHARADWAJA · PERSONAL PORTFOLIO</span><span>2026 — 2027</span></div>
          <div className="book-spread">
            <div className="page-stack page-stack-left" />
            <div className="page-stack page-stack-right" />
            <div className="spread-content" key={activeProject ? "project-" + activeProject.no : section}>{pageContent}</div>
            <SpiralBinding />
            <div className={"flip-leaf " + turnDirection + (isTurning ? " is-active" : "")} aria-hidden="true">
              <div className="flip-face flip-front" />
              <div className="flip-face flip-back" />
            </div>
            <button className="page-corner-catch left-corner" onClick={previousPage} aria-label="Previous page"><ArrowLeft size={13} /></button>
            <button className="page-corner-catch right-corner" onClick={nextPage} aria-label="Next page"><ArrowRight size={13} /></button>
          </div>
          <div className="book-bottom-mark"><span>BUILT WITH CURIOSITY</span><span>✳</span><span>TURN A PAGE TO EXPLORE</span></div>
        </div>

        <nav className="side-tabs" aria-label="Notebook sections">
          {tabs.map(([id, label, style]) => <button type="button" key={id} className={style + (section === id ? " active" : "")} onClick={() => navigate(id)}>{label}</button>)}
        </nav>
        <SpiralBinding className="outer-binding" />
      </div>

      <div className="mobile-tabs" aria-label="Notebook sections">
        {tabs.map(([id, label, style]) => <button type="button" key={id} className={style + (section === id ? " active" : "")} onClick={() => navigate(id)}>{label}</button>)}
      </div>
      <div className="stage-bottom-note"><span>←</span> USE THE CORNERS, TABS OR ARROW KEYS TO FLIP <span>→</span></div>
    </main>
    <footer className="site-footer"><span>© 2026 SAI BHARADWAJA MANUGARRA</span><span>PERSONAL SKETCHBOOK <b>✳</b></span><a href={"mailto:" + EMAIL}>CONTACT <ArrowUpRight size={12} /></a></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
