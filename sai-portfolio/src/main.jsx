import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Cpu, Code2, BrainCircuit, Radio, ExternalLink, Menu, X } from 'lucide-react';
import './style.css';

const projects = [
  { no:'01', type:'MACHINE LEARNING', title:'Job Industry Recommendation System', desc:'A machine-learning pipeline that reads skills, interests and certification details to recommend a job industry with a probability score.', stack:['Python','Scikit-learn','TF-IDF','SMOTE','XGBoost','CatBoost'], mark:'ML', tone:'peach' },
  { no:'02', type:'MACHINE LEARNING', title:'Job Title Recommendation System', desc:'Predicts suitable job titles and confidence percentages using text features and a trained classification workflow.', stack:['Python','Pandas','Scikit-learn','TF-IDF'], mark:'AI', tone:'blue' },
  { no:'03', type:'INDUSTRIAL IOT', title:'Modbus RTU Real-Time Monitor', desc:'A live energy-meter monitoring system for Schneider Electric Conzerv EM6400 meters over RS-485, with multi-slave polling, a web dashboard and SQLite logging.', stack:['Node.js','Express','Socket.IO','Modbus RTU','SQLite','SerialPort'], mark:'RTU', tone:'green' },
  { no:'04', type:'EMBEDDED SYSTEMS', title:'Smart Access Control on Raspberry Pi', desc:'A camera-based access workflow with OpenCV face detection, servo-controlled entry, vibration sensing and a real-time Firebase dashboard for reviewing unknown visitors.', stack:['Raspberry Pi 4B','Python','OpenCV','Firebase','Servo'], mark:'PI', tone:'yellow' },
  { no:'05', type:'FULL-STACK / SIMULATION', title:'Railway Crossing Control System', desc:'A Flask-based railway crossing simulation with barrier logic, traffic signals, vehicle queues, event logs and live visual feedback.', stack:['Python','Flask','HTML','CSS','JavaScript'], mark:'RAIL', tone:'pink' },
  { no:'06', type:'DATA ENGINEERING & ANALYTICS', title:'Mutual Fund Analytics & ETL Pipeline', desc:'An ETL and analytics project using live NAV data, validation and cleaning, a SQLite data model, NAV trend exploration, fund correlation and sector-allocation visualisations.', stack:['Python','Pandas','NumPy','SQLAlchemy','SQLite','Plotly'], mark:'NAV', tone:'lavender' },
  { no:'07', type:'ACADEMIC PROJECT', title:'Hospital Management System', desc:'A software engineering project planned and estimated using effort, development-time, staffing and productivity metrics.', stack:['Software Engineering','Project Estimation'], mark:'HMS', tone:'cream' }
];
const GITHUB_URL = 'https://github.com/sai-bharadwaja24';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sai-bharadwaja-manugarra-a7a6ba331/';
const EMAIL = 'saibharadwaja1967@gmail.com';
const projectDetails = {
  '01': {
    overview:'A machine-learning recommendation pipeline that reads a learner’s skills, areas of interest and certification-course information to suggest a suitable job-industry category with a probability score.',
    problem:'Career choices can be difficult to narrow down when a learner has a mixed set of skills, interests and certifications.',
    solution:'Text features are prepared with TF-IDF and combined with encoded and scaled fields. Class imbalance is addressed with SMOTE before comparing classification approaches.',
    contribution:'Built the feature-preparation and model-comparison workflow, tested multiple classifiers and used GridSearchCV / RandomizedSearchCV for tuning.',
    github:null
  },
  '02': {
    overview:'A text-based machine-learning system that predicts relevant job titles and returns confidence percentages.',
    problem:'A long list of job titles can make it difficult to identify roles aligned with a user’s profile.',
    solution:'The workflow vectorises job-title text with TF-IDF and encodes labels before fitting a classification model.',
    contribution:'Implemented text preprocessing, label encoding, model training and probability-based output.',
    github:null
  },
  '03': {
    overview:'A real-time industrial monitoring application for Schneider Electric Conzerv EM6400 energy meters over RS-485 using Modbus RTU.',
    problem:'Electrical readings from multiple meters need to be collected, stored and presented in a way that can be monitored continuously.',
    solution:'A Node.js / Express service polls Modbus registers, distributes live readings through Socket.IO and stores readings in SQLite.',
    contribution:'Implemented serial communication, register parsing, multi-slave polling, persistent readings and the real-time dashboard.',
    github:'https://github.com/sai-bharadwaja24/real-time-modbus-rtu-monitor'
  },
  '04': {
    overview:'A Raspberry Pi smart-access prototype using camera-based face detection and a dashboard-assisted decision flow for visitors.',
    problem:'Unknown visitors need a clear review and approval path before a door can be unlocked.',
    solution:'OpenCV handles face detection, Firestore stores event logs, and a web dashboard lets an authorised user accept or reject a visitor. The Pi responds through the servo / relay and buzzer path.',
    contribution:'Integrated the camera workflow, Firestore logging, dashboard decision flow and physical access-control components.',
    github:null
  },
  '05': {
    overview:'A Flask-based railway-crossing simulation with a visual control interface and event feedback.',
    problem:'A crossing controller must coordinate railway movement, road traffic and barrier state in a predictable sequence.',
    solution:'The simulation brings together gate and barrier logic, traffic lights, vehicle queue formation, an event log and a live graph.',
    contribution:'Built the Flask interface and the interactive visual elements used to demonstrate crossing behaviour.',
    github:null
  },
  '06': {
    overview:'An ETL and analytics project for mutual-fund NAV data, with a local data model and visual exploration.',
    problem:'Fund data needs to be validated and organised before it can be explored consistently across trends and categories.',
    solution:'The project description covers NAV data ingestion, validation and cleaning, a SQLite model, NAV trend exploration, fund correlation and sector-allocation visualisations.',
    contribution:'The current project record supports the ETL and analytics scope described here; additional implementation details can be added when the repository is available.',
    github:null
  },
  '07': {
    overview:'An academic software-engineering project documented through standard project estimation measures.',
    problem:'A project plan needs a transparent estimate of development effort, schedule and staffing.',
    solution:'The project record uses effort, development time, staff size and productivity as its estimation dimensions.',
    contribution:'Prepared the project estimation and software-engineering documentation described in the project record.',
    github:null
  }
};
const skills = [
  ['LANGUAGES',['Python','JavaScript','SQL','Verilog']],
  ['WEB & BACKEND',['Node.js','Express','React basics','Flask','HTML','CSS','Socket.IO']],
  ['ML & DATA',['Pandas','NumPy','Scikit-learn','TF-IDF','SMOTE','Matplotlib','Plotly']],
  ['EMBEDDED & HARDWARE',['Raspberry Pi','OpenCV','Modbus RTU','RS-485','LPC2148','Proteus','ModelSim']],
  ['TOOLS',['Git','GitHub','SQLite','Firebase','VS Code','Jupyter']]
];
function DoodleAvatar(){
  return <svg className="doodle-avatar" viewBox="0 0 260 300" role="img" aria-label="Hand-drawn portrait doodle of Sai Bharadwaja">
    <ellipse cx="130" cy="278" rx="91" ry="11" fill="#25251f" opacity=".13"/>
    <path d="M35 287 Q43 220 91 211 L169 211 Q219 223 226 287Z" fill="#3979b8" stroke="#25251f" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M93 213 L111 244 L132 259 L153 241 L169 213" fill="#f5eee0" stroke="#25251f" strokeWidth="4"/>
    <path d="M105 212 L130 259 L154 212" fill="none" stroke="#25251f" strokeWidth="3"/>
    <path d="M116 195 L115 218 L130 231 L145 218 L144 194" fill="#d99a73" stroke="#25251f" strokeWidth="4"/>
    <path d="M62 112 Q57 44 119 27 Q188 12 206 83 L202 166 Q194 201 161 216 Q130 232 96 214 Q62 196 57 159Z" fill="#d99a73" stroke="#25251f" strokeWidth="5"/>
    <path d="M57 129 Q33 94 48 60 Q52 44 75 43 Q83 13 121 18 Q143 4 166 25 Q203 21 215 58 Q238 90 205 134 L199 94 Q183 81 166 64 Q130 87 88 71 Q77 96 57 129Z" fill="#242321" stroke="#25251f" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M72 74 Q83 37 118 43 M105 42 Q142 17 166 47 M157 40 Q190 38 202 76" fill="none" stroke="#5b5149" strokeWidth="5" strokeLinecap="round"/>
    <path d="M76 129 Q94 115 110 128 M151 128 Q169 115 186 129" fill="none" stroke="#25251f" strokeWidth="6" strokeLinecap="round"/>
    <path d="M78 143 Q98 133 116 143 L114 160 Q96 167 80 158Z M145 143 Q164 133 184 143 L182 158 Q162 167 147 160Z" fill="#fffaf0" stroke="#25251f" strokeWidth="4"/>
    <circle cx="99" cy="149" r="5" fill="#25251f"/><circle cx="164" cy="149" r="5" fill="#25251f"/>
    <path d="M116 148 L145 148" stroke="#25251f" strokeWidth="4"/><path d="M130 151 Q123 173 132 176" fill="none" stroke="#8f5849" strokeWidth="3" strokeLinecap="round"/>
    <path d="M100 187 Q114 177 130 184 Q149 176 164 187 Q151 206 132 205 Q111 205 100 187Z" fill="#25251f"/>
    <path d="M111 192 Q129 198 151 191" fill="none" stroke="#f2d8c4" strokeWidth="2"/>
    <path d="M87 215 Q129 237 172 215" fill="none" stroke="#25251f" strokeWidth="3"/>
    <path d="M22 89 L31 79 M228 103 L239 94 M29 192 L18 198" stroke="#e0bf3f" strokeWidth="5" strokeLinecap="round"/>
  </svg>;
}
function ProjectModal({project,onClose}){
  useEffect(()=>{
    if(!project) return undefined;
    const onKey=(event)=>{if(event.key==='Escape') onClose();};
    document.addEventListener('keydown',onKey);
    document.body.style.overflow='hidden';
    return ()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow='';};
  },[project,onClose]);
  if(!project) return null;
  const detail=projectDetails[project.no];
  return <div className="project-modal-backdrop" role="presentation" onMouseDown={onClose}>
    <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onMouseDown={e=>e.stopPropagation()}>
      <button className="modal-close" type="button" onClick={onClose} aria-label="Close project details"><X size={20}/></button>
      <div className="modal-topline"><span>PROJECT FILE / {project.no}</span><span>{project.type}</span></div>
      <div className={`modal-art ${project.tone}`}><span>{project.mark}</span><i>✳</i></div>
      <h2 id="project-modal-title">{project.title}</h2>
      <p className="modal-overview">{detail.overview}</p>
      <div className="modal-sections">
        <div><h3>THE PROBLEM</h3><p>{detail.problem}</p></div>
        <div><h3>THE APPROACH</h3><p>{detail.solution}</p></div>
        <div><h3>MY CONTRIBUTION</h3><p>{detail.contribution}</p></div>
      </div>
      <div className="modal-stack"><span>BUILT WITH</span><div className="tags">{project.stack.map(t=><span key={t}>{t}</span>)}</div></div>
      <div className="modal-actions">
        {detail.github ? <a className="repo-link" href={detail.github} target="_blank" rel="noreferrer"><Github size={16}/> VIEW GITHUB REPOSITORY <ExternalLink size={14}/></a> : <span className="repo-note">PROJECT DETAILS · REPOSITORY LINK NOT ADDED</span>}
        <button type="button" className="modal-done" onClick={onClose}>CLOSE FILE</button>
      </div>
    </section>
  </div>;
}
function App(){
  const [opened,setOpened]=useState(false); const [menu,setMenu]=useState(false); const [selectedProject,setSelectedProject]=useState(null);
  const openParcel=()=>{setOpened(true);setTimeout(()=>document.getElementById('about')?.scrollIntoView({behavior:'smooth'}),350)};
  const nav=[['About','#about'],['Projects','#projects'],['Toolkit','#toolkit'],['Contact','#contact']];
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#top">SBM<span>®</span></a><div className="top-meta">PERSONAL ARCHIVE <i/> PKG Nº 001</div><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button><nav className={menu?'nav open':'nav'}>{nav.map(([n,h])=><a key={n} href={h} onClick={()=>setMenu(false)}>{n}</a>)}</nav></header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="dot"/> AVAILABLE FOR OPPORTUNITIES · CLASS OF 2027</div><h1>A mind full<br/>of <em>possibilities.</em></h1><p className="hero-intro">A little parcel of the things I build, the problems I like solving, and the ideas I'm curious about.</p><div className="hero-bottom"><span className="mono">VIJAYAWADA, INDIA<br/>OPEN TO SOUTH INDIA & BEYOND</span><button className="text-link" onClick={openParcel}>OPEN MY PARCEL <ArrowDownRight size={18}/></button></div></div>
        <div className="parcel-stage"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="stamp stamp-top">HANDLE<br/>WITH CARE</div><div className="parcel-shadow"/><button className={`parcel ${opened?'parcel-open':''}`} onClick={openParcel} aria-label="Open portfolio parcel"><div className="parcel-side side-left"/><div className="parcel-side side-right"/><div className="parcel-front"><div className="tape"/><div className="label-card"><span className="label-small">PRIORITY PARCEL</span><strong>SAI<br/>BHARADWAJA</strong><span className="label-line"/><span className="label-small">TO THE DIGITAL WORLD</span><span className="barcode">▥ ▥ ▥ ▥ ▥ ▥</span></div><span className="box-code">SBM · 001</span></div><div className="parcel-flap"/><div className="parcel-note">✂ OPEN HERE</div></button><div className="stamp stamp-bottom">CREATIVE<br/>MIND INSIDE ✳</div><div className="click-hint">{opened?'PARCEL OPENED':'TAP THE BOX TO OPEN'} <ArrowUpRight size={14}/></div></div>
        <div className="hero-index">01 / THE INTRODUCTION</div>
      </section>
      <section className="ticker"><div>BUILD <b>✳</b> EXPERIMENT <b>✳</b> LEARN <b>✳</b> REPEAT <b>✳</b> BUILD <b>✳</b> EXPERIMENT <b>✳</b> LEARN <b>✳</b> REPEAT <b>✳</b></div></section>
      <section className="about section-pad" id="about"><div className="section-kicker">01 — THE PERSON BEHIND THE PARCEL</div><div className="about-grid"><div className="about-identity"><div className="portrait-paper"><DoodleAvatar/><span className="portrait-caption">ME, ON A GOOD DAY ✳</span></div><h2>Hello, I'm<br/><em>Sai Bharadwaja.</em></h2><div className="about-sticker">ENGINEER<br/>IN PROGRESS ↗</div></div><div className="about-text"><p className="lead">I'm a final-year B.Tech student in <strong>Electronics and Computer Engineering</strong>, graduating in 2027.</p><p>I enjoy working where software meets systems — from machine-learning models and data pipelines to embedded devices, industrial communication and interactive web applications.</p><p>I like understanding how things work, building practical prototypes, and improving them until the pieces fit together.</p><div className="facts"><div><span>BASED IN</span><strong>Vijayawada, India</strong></div><div><span>GRADUATION</span><strong>2027</strong></div><div><span>FOCUS</span><strong>Software · ML · IoT</strong></div></div></div></div></section>
      <section className="projects section-pad" id="projects"><div className="section-head"><div><div className="section-kicker">02 — WHAT'S IN THE BOX</div><h2>Selected <em>builds.</em></h2></div><span className="mono count">07 ITEMS · PROJECT LOG</span></div><div className="project-list">{projects.map(p=><button className="project project-trigger" type="button" key={p.no} onClick={()=>setSelectedProject(p)} aria-label={`Open case study: ${p.title}`}><span className="project-no">{p.no}</span><span className={`project-art ${p.tone}`}><span>{p.mark}</span><i>✳</i></span><span className="project-info"><span className="project-type">{p.type}</span><span className="project-title">{p.title}</span><span className="project-desc">{p.desc}</span><span className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</span></span><span className="project-arrow"><ArrowUpRight size={22}/></span></button>)}</div><p className="project-footnote">SELECT ANY PROJECT TO OPEN ITS CASE STUDY · VERIFIED REPOSITORY LINKS ARE INCLUDED WHERE AVAILABLE.</p></section>
      <section className="toolkit section-pad" id="toolkit"><div className="section-kicker">03 — THE TOOLS I REACH FOR</div><div className="toolkit-head"><h2>Curiosity is<br/><em>my toolkit.</em></h2><p>My work spans application development, data-driven problem solving and hardware-facing systems.</p></div><div className="skills-grid">{skills.map(([head,items],i)=><div className="skill-group" key={head}><div className="skill-number">0{i+1}</div><h3>{head}</h3><div className="skill-chips">{items.map(x=><span key={x}>{x}</span>)}</div></div>)}</div><div className="toolkit-note"><Cpu size={20}/> Always learning something new. Currently sharpening problem-solving, backend development and practical ML skills.</div></section>
      <section className="education section-pad"><div className="section-kicker">04 — THE LEARNING ROUTE</div><div className="education-row"><div><h2>Still learning.<br/><em>Always building.</em></h2></div><div className="education-card"><span className="mono">2023 — 2027 · EXPECTED</span><h3>B.Tech — Electronics and Computer Engineering</h3><p>Undergraduate · Final year</p><div className="edu-line"><span/> IN PROGRESS</div></div></div></section>
      <section className="contact section-pad" id="contact"><div className="section-kicker">05 — END OF THE ROUTE, START OF A CONVERSATION</div><div className="contact-inner"><div><span className="contact-overline">HAVE A PROJECT, ROLE OR IDEA?</span><h2>Let's make<br/><em>something real.</em></h2><p>I'm open to fresher opportunities, internships and conversations around software, ML, embedded systems and IoT.</p></div><div className="contact-card"><div className="contact-stamp">RETURN<br/>ADDRESS</div><span className="mono">FROM: SAI BHARADWAJA</span><strong>Vijayawada,<br/>Andhra Pradesh, India</strong><span className="mono muted">FIND ME ONLINE</span><a className="contact-email" href={`mailto:${EMAIL}`}><Mail size={16}/>{EMAIL}</a><div className="socials"><a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div><small><a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub repositories</a> · <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn profile</a></small></div></div></section>
      <ProjectModal project={selectedProject} onClose={()=>setSelectedProject(null)}/>
    </main><footer><span>© 2026 SAI BHARADWAJA MANUGARRA</span><span>PACKED WITH CURIOSITY <b>✳</b></span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
