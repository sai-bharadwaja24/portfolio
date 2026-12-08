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
    overview: "A machine-learning recommendation pipeline that turns a learner's skills, areas of interest and certification-course information into a suggested job-industry category. The output includes a probability score so the recommendation is easier to interpret than a category label alone.",
    problem: "A learner may have a combination of technical skills, interests and course certifications, but it can be difficult to connect that information to a broad industry direction. The goal is to organise those profile details and use them as inputs to a consistent classification workflow.",
    solution: "The text fields are prepared with TF-IDF so skills, interests and certification titles can contribute useful features. Categorical information is encoded and numeric features are scaled. SMOTE is used to address class imbalance, after which multiple classification approaches are compared and tuned.",
    features: [
      "Combines skills, areas of interest and certification-course information",
      "Uses TF-IDF to convert profile text into machine-readable features",
      "Applies encoding, scaling and SMOTE as part of model preparation",
      "Compares classifiers including Random Forest, Logistic Regression, Decision Tree, SVM, KNN, XGBoost and CatBoost",
      "Returns a predicted industry category with a probability score",
      "Explores GridSearchCV and RandomizedSearchCV for model tuning"
    ],
    flow: ["Skills + interests", "Text features", "Classifier comparison", "Industry prediction"],
    stack: ["Python", "Pandas", "Scikit-learn", "TF-IDF", "SMOTE", "Random Forest", "XGBoost", "CatBoost"],
    mark: "ML", color: "peach", image: "/projects/job-industry.svg", imageAlt: "Illustration of skills and interests flowing into a machine-learning industry recommendation model", repo: null
  },
  {
    no: "02", category: "MACHINE LEARNING", title: "Job Title Recommendation System",
    short: "Recommends job titles with probability scores using a text-based ML workflow.",
    overview: "A text-based machine-learning project that predicts suitable job titles and provides probability scores for its predictions. It focuses on turning job-title text into features that a classification model can learn from.",
    problem: "Job-title data is textual and can contain many distinct labels. A recommendation workflow needs to represent that text in a consistent numerical format and map model predictions back to readable job-title labels.",
    solution: "The job-title text is vectorised using TF-IDF. Labels are converted into model-friendly numeric values with LabelEncoder, and the prepared features are used in a classification workflow that produces probability-based predictions.",
    features: [
      "Processes job-title text as the model input",
      "Uses TF-IDF vectorisation to represent text features",
      "Encodes target job-title labels for classification",
      "Produces job-title predictions with probability scores",
      "Keeps the output mapped to readable job-title labels"
    ],
    flow: ["Job-title text", "TF-IDF vectors", "Classification model", "Predicted title + score"],
    stack: ["Python", "Pandas", "Scikit-learn", "TF-IDF", "Label Encoding"],
    mark: "AI", color: "blue", image: "/projects/job-title.svg", imageAlt: "Illustration of text being analysed and matched to suggested job-title cards", repo: null
  },
  {
    no: "03", category: "INDUSTRIAL IOT", title: "Modbus RTU Real-Time Monitor",
    short: "Monitors Schneider Electric Conzerv EM6400 energy meters over RS-485.",
    overview: "A real-time industrial monitoring application for Schneider Electric Conzerv EM6400 energy meters. It communicates over an RS-485 serial connection using Modbus RTU, collects electrical readings, streams updates to a web interface and stores readings in SQLite for later review.",
    problem: "Readings from industrial energy meters need to be collected repeatedly and presented in one place. Manual checks make it harder to observe changing electrical parameters and compare readings over time, particularly when several Modbus slave devices are being polled.",
    solution: "A Node.js and Express backend communicates with the meters through the serial port and Modbus RTU. It reads configured registers, parses the returned values and polls multiple slave IDs. Socket.IO sends live readings to the browser, while SQLite stores timestamped records for historical views.",
    features: [
      "Communicates with Schneider Electric Conzerv EM6400 meters over RS-485",
      "Uses Modbus RTU register reads and configurable slave polling",
      "Collects electrical values such as voltage, current, power, power factor, energy and frequency",
      "Streams live readings to the web interface with Socket.IO",
      "Stores readings in SQLite for historical tracking",
      "Separates serial acquisition, server handling and browser visualisation"
    ],
    flow: ["EM6400 meter", "RS-485 / Modbus RTU", "Node.js + Socket.IO", "SQLite + dashboard"],
    stack: ["Node.js", "Express", "Socket.IO", "Modbus RTU", "RS-485", "SQLite", "SerialPort"],
    mark: "RTU", color: "green", image: "/projects/modbus-monitor.svg", imageAlt: "Illustration of an EM6400 energy meter connected to a backend and live monitoring dashboard", repo: "https://github.com/sai-bharadwaja24/real-time-modbus-rtu-monitor"
  },
  {
    no: "04", category: "EMBEDDED SYSTEMS", title: "Smart Access Control on Raspberry Pi",
    short: "Face-detection access workflow with dashboard-assisted approval and real-time event logging.",
    overview: "A Raspberry Pi 4B access-control prototype that combines camera-based face detection with a web-dashboard decision workflow. Detection events are recorded in Firebase Firestore, and a dashboard user can review an unknown visitor before the physical access-control hardware responds.",
    problem: "A camera detecting an unfamiliar visitor should not automatically unlock a door. The system needs a review step, a way to record the event and a clear response path for accepting or rejecting the visitor.",
    solution: "OpenCV performs face detection on the Raspberry Pi. Event details and image data are logged to Firestore, and a web dashboard presents the event for review. The Pi listens for the dashboard decision and drives the servo or relay to control the lock; a buzzer provides an alert for rejected access. A vibration sensor is also part of the prototype.",
    features: [
      "Runs the camera and access workflow on a Raspberry Pi 4B",
      "Uses OpenCV for face detection",
      "Logs visitor events to Firebase Firestore",
      "Allows a dashboard user to accept or reject an unknown visitor",
      "Uses a servo or relay workflow to control door access",
      "Uses a buzzer and vibration sensor as part of the hardware setup"
    ],
    flow: ["Camera + OpenCV", "Visitor event log", "Dashboard decision", "Servo / relay response"],
    stack: ["Raspberry Pi 4B", "Python", "OpenCV", "Firebase Firestore", "Servo", "Relay", "Buzzer", "SW420"],
    mark: "PI", color: "yellow", image: "/projects/smart-access.svg", imageAlt: "Illustration of camera face detection, Raspberry Pi control board and an access-controlled door", repo: null
  },
  {
    no: "05", category: "FULL-STACK / SIMULATION", title: "Railway Crossing Control System",
    short: "Flask simulation with railway-gate logic, traffic lights, vehicle queues and event visualisation.",
    overview: "An interactive Flask-based railway-crossing simulation that demonstrates how a road crossing can coordinate traffic signals, waiting vehicles and a railway barrier. The interface visualises the changing crossing state and records events as the simulation runs.",
    problem: "A railway crossing must coordinate road traffic and train movement. The barrier, traffic lights and vehicle queue need to respond in a controlled order so that the simulated crossing state is clear to the user.",
    solution: "The Flask application presents a visual crossing scene and applies gate and barrier logic alongside traffic-light states. Vehicles form a queue while the crossing is active, and the interface includes an event log and a live graph to make state changes easier to follow.",
    features: [
      "Flask-based interactive simulation interface",
      "Railway gate and barrier-state logic",
      "Traffic-light state changes",
      "Vehicle queue formation near the crossing",
      "Spike-barrier visual and control logic",
      "Event log and live graph for simulation feedback"
    ],
    flow: ["Train / crossing state", "Signal logic", "Gate + barrier", "Road traffic queue"],
    stack: ["Python", "Flask", "HTML", "CSS", "JavaScript", "Canvas"],
    mark: "RAIL", color: "pink", image: "/projects/railway-crossing.svg", imageAlt: "Illustration of railway tracks, crossing barrier, warning lights and waiting vehicles", repo: null
  },
  {
    no: "06", category: "DATA ENGINEERING & ANALYTICS", title: "Mutual Fund Analytics & ETL Pipeline",
    short: "ETL pipeline for NAV data, validation, SQLite storage and fund analytics visualisations.",
    overview: "A data-engineering and analytics project that prepares mutual-fund NAV data for exploration. The described workflow covers ingestion, validation and cleaning, a SQLite data model, and visual analysis of NAV trends, fund correlation and sector allocation.",
    problem: "Financial data from different sources needs to be checked and organised before it can be analysed consistently. Without a repeatable preparation step, trend charts and comparisons may be difficult to maintain.",
    solution: "The pipeline ingests NAV data, validates and cleans the records, and stores structured data in SQLite. The prepared data can then be explored through NAV trend views, fund-correlation analysis and sector-allocation visualisations.",
    features: [
      "NAV data ingestion and ETL preparation",
      "Data validation and cleaning before analysis",
      "Structured local storage with SQLite",
      "NAV trend exploration",
      "Fund-correlation analysis",
      "Sector-allocation visualisations"
    ],
    flow: ["NAV data", "Validate + clean", "SQLite model", "Analytics charts"],
    stack: ["Python", "Pandas", "NumPy", "SQLAlchemy", "SQLite", "Plotly"],
    mark: "NAV", color: "lavender", image: "/projects/mutual-fund-etl.svg", imageAlt: "Illustration of a mutual-fund ETL pipeline with NAV data, database and analytics charts", repo: null
  },
  {
    no: "07", category: "ACADEMIC PROJECT", title: "Hospital Management System",
    short: "Academic software-engineering project documented with project estimation measures.",
    overview: "An academic hospital-management software project documented alongside a software-engineering estimation exercise. The project record includes size, effort, schedule and staffing figures.",
    problem: "A software project needs a clear planning basis so the expected size, development effort, delivery duration and staffing can be discussed together.",
    solution: "The available project record documents 2,750 lines of code (2.75 KLOC), an estimated effort of 4 person-months, a 2-month development duration and a staff size of 4 people. The available description does not specify individual hospital modules, so this case study keeps the functional scope at the system level.",
    features: [
      "Hospital-management software project",
      "Academic software-engineering planning and estimation",
      "Recorded project size: 2,750 LOC (2.75 KLOC)",
      "Recorded effort: 4 person-months",
      "Recorded development duration: 2 months with a staff size of 4"
    ],
    flow: ["Project scope", "Size estimate", "Effort + schedule", "Delivery planning"],
    stack: ["Software Engineering", "Project Estimation"],
    mark: "HMS", color: "cream", image: "/projects/hospital-system.svg", imageAlt: "Illustration of a hospital building paired with software planning and estimation documents", repo: null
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
      <div className="page-topline cover-page-meta">
        <span>SKETCHBOOK Nº 14</span>
        <span>BENGALURU, INDIA</span>
      </div>
      <div className="cover-profile">
        <div className="portrait-frame">
          <img src="/sai-portrait.webp" alt="Hand-drawn portrait of Sai Bharadwaja" />
          <span className="portrait-tape" />
          <span className="portrait-caption">ME, ON A GOOD DAY ✳</span>
        </div>
        <div className="cover-intro">
          <span className="hand-note">← me, on a good day</span>
          <h1>Sai<br /><strong>Bharadwaja</strong></h1>
          <span className="highlight-label">Electronics &amp; Computer Engineering</span>
          <p>Building practical solutions with AI, software and embedded systems.</p>
          <span className="cover-location"><MapPin size={13} /> Bengaluru, India</span>
        </div>
      </div>
      <div className="cover-email">
        <Mail size={15} />
        <a href={"mailto:" + EMAIL}>{EMAIL}</a>
      </div>
      <PageFooter number="01" label="THE COVER" />
      <div className="paper-corner" aria-hidden="true" />
    </section>

    <section className="paper-page right-page cover-right">
      <div className="page-topline cover-page-meta">
        <span>PERSONAL ARCHIVE</span>
        <span>OPEN EDITION · 2026</span>
      </div>
      <div className="cover-doodle" aria-hidden="true">
        <div className="doodle-envelope-sticker">
          <svg viewBox="0 0 180 150" role="presentation">
            <path d="M18 29 Q18 22 26 22 H151 Q160 22 160 31 V119 Q160 127 151 127 H26 Q18 127 18 119Z" fill="#ffe45c" stroke="#28251f" strokeWidth="5"/>
            <path d="M22 36 L89 83 L156 36 M22 118 L69 77 M156 118 L110 77" fill="none" stroke="#28251f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M143 128 L165 143 L159 126" fill="#28251f"/>
          </svg>
        </div>
        <div className="doodle-spark">✳</div>
        <svg className="doodle-wave" viewBox="0 0 320 58" role="presentation">
          <path d="M5 30 C45 -5 85 -5 125 30 S205 65 245 30 S285 -5 315 24" fill="none" stroke="#28251f" strokeWidth="5" strokeLinecap="round"/>
        </svg>
      </div>
      <p className="cover-count">7 projects live<br />in this sketchbook</p>
      <button className="ink-button" onClick={onWork}>Open the work <ArrowUpRight size={16} /></button>
      <div className="cover-hint">drag or click the corner ↘<br />or use the tabs or arrow keys</div>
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
          <span className={"project-mini-illustration " + project.color}><img src={project.image} alt="" loading="lazy" /></span>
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
      <p>Choose any project from the index. Each entry opens a detailed project note with a visual, the problem, solution, implementation, key features and technologies used.</p>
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
      <figure className="project-detail-image">
        <img src={project.image} alt={project.imageAlt} />
        <figcaption>PROJECT VISUAL · {project.no} / 07</figcaption>
      </figure>
      <h2 className="detail-title">{project.title}</h2>
      <p className="detail-overview">{project.overview}</p>
      <div className="detail-section"><h3>THE PROBLEM</h3><p>{project.problem}</p></div>
      <div className="detail-section"><h3>SOLUTION &amp; IMPLEMENTATION</h3><p>{project.solution}</p></div>
      <PageFooter number={project.no} label="PROJECT CASE STUDY · 1 OF 2" />
    </section>
    <section className="paper-page right-page project-detail-right">
      <div className="page-topline"><span>PROJECT BREAKDOWN</span><span>HOW IT WORKS</span></div>
      <div className="project-visual-note project-workflow-visual">
        <span className="workflow-heading">SYSTEM WORKFLOW</span>
        <div className="workflow-steps">
          {project.flow.map((step, index) => <React.Fragment key={step}>
            <span className="workflow-step"><small>0{index + 1}</small>{step}</span>
            {index < project.flow.length - 1 && <ArrowRight className="workflow-arrow" size={15} />}
          </React.Fragment>)}
        </div>
        <small className="workflow-caption">A simplified view of the project flow</small>
      </div>
      <div className="detail-features">
        <h3>PROJECT FEATURES</h3>
        <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      </div>
      <div className="detail-stack"><h3>TECHNOLOGIES USED</h3><div className="skill-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></div>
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
    }, 660);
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
