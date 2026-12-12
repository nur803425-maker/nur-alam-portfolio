import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, Menu, X, Code2, BrainCircuit, Workflow,
  ChartNoAxesCombined, Megaphone, BriefcaseBusiness, Truck, FolderKanban,
  Headset, Users, Target, CheckCircle2, Linkedin, Github, Mail, MapPin,
  ExternalLink, Sparkles, Layers3, MonitorSmartphone, Database, Send, Activity,
  Boxes, ShieldCheck, Terminal, Play, Zap
} from 'lucide-react';
import profile from './assets/profile.png';
import './App.css';

const navItems = ['Home', 'AI & Automation', 'Live Demos', 'Projects', 'Business Skills', 'Experience', 'Contact'];

const expertise = [
  { icon: FolderKanban, title: 'Project Management', text: 'Project planning, task coordination, execution tracking and delivery support.' },
  { icon: Headset, title: 'Service Management', text: 'Service quality, customer experience, service delivery and process consistency.' },
  { icon: Megaphone, title: 'Digital Marketing', text: 'Digital campaigns, social media, content planning, branding and marketing strategy.' },
  { icon: Truck, title: 'Supply Chain Management', text: 'Inventory, procurement, logistics, dispatch and operational workflows.' },
  { icon: Workflow, title: 'Operations Management', text: 'Process coordination, resource planning, workflow improvement and efficiency.' },
  { icon: ChartNoAxesCombined, title: 'Business Analytics', text: 'KPI tracking, data interpretation, reporting and dashboard development.' },
  { icon: Users, title: 'Customer Relationship Management', text: 'Customer engagement, relationship building and retention-focused thinking.' },
  { icon: Target, title: 'Business Strategy', text: 'Market research, business development support and structured problem-solving.' },
];

const technical = [
  'Python', 'LLM API integration', 'AI workflow prototyping',
  'Streamlit', 'SQLite', 'React', 'JavaScript', 'HTML & CSS', 'Power BI', 'Git & GitHub', 'VS Code'
];

const projects = [
  {
    number: '01', name: 'Mariam Construction', type: 'Business Website',
    status: 'In development', description: 'A premium digital presence for a construction and infrastructure business, designed to communicate credibility, services and project capability.',
    tags: ['React', 'Web Design', 'GSAP'], accent: 'blue'
  },
  {
    number: '02', name: 'CementFlow AI', type: 'Supply Chain Intelligence',
    status: 'Working prototype', description: 'A Python-based working prototype with a Streamlit dashboard and SQLite data layer. It demonstrates inventory monitoring, reorder recommendations, demand forecasting, supplier evaluation and dispatch-delay monitoring using simulated cement-industry data.',
    tags: ['Python', 'Streamlit', 'SQLite', 'Forecasting'], accent: 'violet'
  },
  {
    number: '03', name: 'MOVA AI', type: 'E-commerce Automation',
    status: 'Early development', description: 'An early-stage concept for an AI-assisted e-commerce operations tool. Planned direction includes connecting store data, product workflows and automation logic; it is not yet a production integration.',
    tags: ['Python', 'Shopify API', 'SQLite', 'AI'], accent: 'cyan'
  },
  {
    number: '04', name: 'Nur Video AI', type: 'AI Video Platform',
    status: 'Concept & planning', description: 'A planned AI video creation platform covering text-to-video, image-to-video and video-to-video workflows.',
    tags: ['AI', 'Video Workflows', 'Product Design'], accent: 'pink'
  },
  {
    number: '05', name: 'Corporate Automation Agent', type: 'AI & Business Automation',
    status: 'Concept & planning', description: 'A planned agentic assistant concept for structured business tasks. The intended direction is to combine an LLM with defined tools, task context and controlled workflow steps; currently at concept stage.',
    tags: ['AI Agents', 'Automation', 'Business Workflows'], accent: 'green'
  },
];

const services = [
  { icon: BrainCircuit, title: 'AI Assistants & LLM Integration', text: 'Prototype AI assistants and connect language-model APIs to clearly defined application workflows.' },
  { icon: Workflow, title: 'Business Workflow Automation', text: 'Map repetitive processes and build Python-based automation prototypes around business rules and data.' },
  { icon: MonitorSmartphone, title: 'Business Websites & Web Apps', text: 'Responsive websites and application interfaces that explain services and support business workflows.' },
  { icon: ChartNoAxesCombined, title: 'Dashboards & Reporting', text: 'Interactive dashboards that turn operational or business data into useful visibility.' },
  { icon: Megaphone, title: 'Digital Marketing Support', text: 'Campaign planning, social media content structure and digital brand presentation.' },
  { icon: Layers3, title: 'Operations & Project Support', text: 'Documentation, process mapping, coordination and operational analysis.' },
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

const architectureLayers = [
  { id: 'interface', label: 'User Interface', short: '01', icon: MonitorSmartphone, detail: 'A clear front end captures the request, displays the current status and presents a useful result to the person using the tool.' },
  { id: 'agent', label: 'AI / Agent Layer', short: '02', icon: BrainCircuit, detail: 'The model interprets context and helps structure the next step. Tool access and permissions should be defined rather than left unrestricted.' },
  { id: 'logic', label: 'Python Logic', short: '03', icon: Code2, detail: 'Application code validates inputs, applies business rules, coordinates tools and handles errors before data is changed.' },
  { id: 'data', label: 'Data & APIs', short: '04', icon: Database, detail: 'Structured records and external services provide the information needed by the application. Secrets belong on the server, not in the browser.' },
  { id: 'output', label: 'Business Output', short: '05', icon: ChartNoAxesCombined, detail: 'The system returns a readable answer, dashboard update, alert or recommendation that a person can review and act on.' },
];

function LiveDemoSection() {
  const [activeLayer, setActiveLayer] = useState('agent');
  const [dashboardTab, setDashboardTab] = useState('Inventory');
  const [prompt, setPrompt] = useState('Review low-stock alerts and delayed dispatches. What should the operations team check first?');
  const [demoComplete, setDemoComplete] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const layer = architectureLayers.find(item => item.id === activeLayer) || architectureLayers[1];
  const LayerIcon = layer.icon;

  const runSample = () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setDemoComplete(false);
    setResponseText('');
    // This is an interactive portfolio simulation, not a live model/API call.
    window.setTimeout(() => {
      const lower = prompt.toLowerCase();
      let reply;
      if (lower.includes('stock') || lower.includes('inventory') || lower.includes('reorder')) {
        reply = 'Suggested review: (1) validate current stock against the latest goods-received and dispatch records; (2) check pending purchase orders and supplier lead times; (3) compare the reorder point with recent demand; (4) confirm the proposed quantity with the operations team before procurement. This is a demonstration response, not a live inventory analysis.';
      } else if (lower.includes('dispatch') || lower.includes('delivery') || lower.includes('delay')) {
        reply = 'Suggested review: identify delayed consignments, check dispatch timestamps and carrier updates, prioritise orders by customer impact, and record the reason for each delay. Escalate exceptions using the organisation’s approved process. This is a demonstration response, not a live logistics-system connection.';
      } else {
        reply = 'A practical approach is to define the desired outcome, identify the data and business rules required, break the task into verifiable steps, and keep a human review point before important actions. This portfolio interaction is a local simulation and does not call an external AI model.';
      }
      setResponseText(reply);
      setDemoComplete(true);
      setIsLoading(false);
    }, 550);
  };

  return (
    <section className="section-wrap live-demo-section" id="live-demos">
      <SectionHeading
        eyebrow="02 / INTERACTIVE SYSTEMS LAB"
        title={<>See the system.<br/><em>Explore the build.</em></>}
        description="A visual walkthrough of the architecture, workflows and prototypes behind my technical work, with interactive frontend demonstrations."
      />

      <div className="demo-intro-row">
        <div><span className="live-kicker"><span className="status-dot"/> INTERACTIVE SHOWCASE</span><h3>From an idea to a working system.</h3></div>
        <p>Explore the modules below, switch the dashboard view and try a sample prompt in the interactive assistant demo.</p>
      </div>

      <div className="demo-grid demo-grid-top">
        <article className="demo-panel architecture-panel">
          <div className="demo-panel-heading"><div><span className="eyebrow">01 / SYSTEM ARCHITECTURE</span><h3>AI application stack</h3></div><span className="panel-chip">3D MODEL</span></div>
          <div className="architecture-layout">
            <div className="architecture-stage" aria-label="Interactive layered application architecture">
              <div className="architecture-orbit orbit-one"/><div className="architecture-orbit orbit-two"/>
              <div className="architecture-floor"/>
              <div className="architecture-stack">
                {architectureLayers.map((item, index) => {
                  const Icon = item.icon;
                  return <button type="button" key={item.id} className={`architecture-layer layer-${index + 1} ${activeLayer === item.id ? 'selected' : ''}`} onClick={() => setActiveLayer(item.id)} aria-pressed={activeLayer === item.id}>
                    <span className="layer-icon"><Icon size={17}/></span><span className="layer-name">{item.label}</span><span className="layer-number">{item.short}</span>
                  </button>;
                })}
              </div>
              <span className="stage-caption">SELECT A LAYER TO INSPECT</span>
            </div>
            <div className="architecture-detail" aria-live="polite">
              <span className="detail-number">LAYER {layer.short}</span>
              <div className="detail-icon"><LayerIcon size={22}/></div>
              <h4>{layer.label}</h4>
              <p>{layer.detail}</p>
              <div className="detail-connector"><span/> CONNECTED SYSTEM COMPONENT</div>
            </div>
          </div>
          <div className="architecture-foot"><span><CheckCircle2 size={14}/> Modular architecture</span><span><ShieldCheck size={14}/> Controlled tool access</span><span><Database size={14}/> Structured data flow</span></div>
        </article>

        <article className="demo-panel workflow-panel">
          <div className="demo-panel-heading"><div><span className="eyebrow">02 / AUTOMATION WORKFLOW</span><h3>How a task moves</h3></div><span className="panel-chip">PIPELINE</span></div>
          <div className="workflow-canvas">
            <div className="workflow-path" aria-hidden="true"><span/><span/><span/></div>
            {[
              { n: '01', title: 'Input', sub: 'Request / event', icon: Send, tone: 'blue' },
              { n: '02', title: 'Reason', sub: 'AI + business rules', icon: BrainCircuit, tone: 'violet' },
              { n: '03', title: 'Execute', sub: 'Python / API / data', icon: Workflow, tone: 'cyan' },
              { n: '04', title: 'Respond', sub: 'Result / alert', icon: CheckCircle2, tone: 'mint' },
            ].map((step, index) => {
              const Icon = step.icon;
              return <div className={`workflow-node tone-${step.tone}`} key={step.n}>
                <div className="workflow-node-icon"><Icon size={19}/></div><span className="workflow-node-number">{step.n}</span><b>{step.title}</b><small>{step.sub}</small>
                {index < 3 && <span className="workflow-arrow"><ArrowRight size={15}/></span>}
              </div>;
            })}
          </div>
          <div className="workflow-note"><Zap size={16}/><p><b>Designed for control.</b> Each step can be validated, logged and reviewed before a business action is taken.</p></div>
          <div className="workflow-legend"><span><i className="legend-dot dot-input"/> Input</span><span><i className="legend-dot dot-ai"/> Intelligence</span><span><i className="legend-dot dot-action"/> Execution</span></div>
        </article>
      </div>

      <div className="demo-grid demo-grid-bottom">
        <article className="demo-panel cement-panel">
          <div className="demo-panel-heading"><div><span className="eyebrow">03 / CEMENTFLOW AI</span><h3>Supply chain control view</h3></div><span className="panel-chip panel-chip-cyan">WORKING PROTOTYPE</span></div>
          <div className="dashboard-shell">
            <div className="dashboard-topline"><div className="dashboard-brand"><span className="dashboard-brand-mark"><Boxes size={15}/></span><span>CEMENTFLOW <small>OPERATIONS CONSOLE</small></span></div><span className="simulated-label"><i/> SIMULATED DATA</span></div>
            <div className="dashboard-tabs" role="tablist" aria-label="CementFlow dashboard preview">
              {['Inventory', 'Forecast', 'Dispatch'].map(tab => <button type="button" role="tab" aria-selected={dashboardTab === tab} className={dashboardTab === tab ? 'active' : ''} key={tab} onClick={() => setDashboardTab(tab)}>{tab}</button>)}
            </div>
            {dashboardTab === 'Inventory' && <div className="dashboard-view">
              <div className="dashboard-metrics"><div><small>MODULE</small><b>Stock monitoring</b><span className="metric-status">ACTIVE IN PROTOTYPE</span></div><div><small>EXAMPLE REORDER</small><b>1,400 <em>tonnes</em></b><span>Sample engine output</span></div></div>
              <div className="inventory-chart"><div className="chart-heading"><b>Illustrative stock levels</b><span>Sample view</span></div><div className="chart-columns">{[48,76,58,88,64,42,70].map((height,i)=><div className="chart-column" key={i}><span style={{height:`${height}%`}}/><small>{['M','T','W','T','F','S','S'][i]}</small></div>)}</div></div>
              <div className="dashboard-insight"><span className="insight-icon"><Activity size={15}/></span><span><b>Reorder monitoring</b><small>Illustrative interface state · validate against actual inventory before use</small></span></div>
            </div>}
            {dashboardTab === 'Forecast' && <div className="dashboard-view dashboard-alt-view"><div className="forecast-visual"><div className="forecast-line"><span/><span/><span/><span/><span/></div><div className="forecast-axis"><small>MONTH 01</small><small>MONTH 02</small><small>MONTH 03</small></div></div><div className="forecast-copy"><b>Demand forecasting module</b><p>Prototype workflow: prepare historical sales data, run a forecasting model and review the three-month demand outlook.</p></div></div>}
            {dashboardTab === 'Dispatch' && <div className="dashboard-view dashboard-alt-view"><div className="dispatch-list"><div><span className="dispatch-indicator green"/><span><b>Dispatch tracking</b><small>Shipment status visibility</small></span><em>TRACK</em></div><div><span className="dispatch-indicator amber"/><span><b>Delay detection</b><small>Flag deliveries needing review</small></span><em>ALERT</em></div><div><span className="dispatch-indicator blue"/><span><b>Delivery monitoring</b><small>Follow dispatch progress</small></span><em>VIEW</em></div></div></div>}
          </div>
          <p className="demo-disclaimer">Portfolio preview only. CementFlow AI is a working prototype using simulated cement-industry data; this screen is a visual representation of its modules.</p>
        </article>

        <article className="demo-panel assistant-panel">
          <div className="demo-panel-heading"><div><span className="eyebrow">04 / AI ASSISTANT DEMO</span><h3>Interactive AI workflow</h3></div><span className="panel-chip panel-chip-violet">DEMO MODE</span></div>
          <div className="assistant-visual"><div className="assistant-orb"><div className="orb-core"><BrainCircuit size={29}/></div><i className="orb-ring ring-a"/><i className="orb-ring ring-b"/><i className="orb-dot dot-a"/><i className="orb-dot dot-b"/></div><div className="assistant-copy"><b>Model-assisted workflow</b><span>Prompt → Reasoning flow → Business guidance</span></div></div>
          <label className="prompt-label" htmlFor="assistant-prompt">TRY A SAMPLE PROMPT</label>
          <textarea id="assistant-prompt" value={prompt} onChange={event => { setPrompt(event.target.value); setDemoComplete(false); }} rows={3} maxLength={1200} placeholder="Ask a question about business operations..."/>
          <button type="button" className="run-demo-button" onClick={runSample} disabled={!prompt.trim() || isLoading}>
            {isLoading ? <><span className="button-spinner"/> Preparing demo response...</> : <><Play size={15} fill="currentColor"/> Run demo <ArrowUpRight size={15}/></>}
          </button>
          {isLoading && <div className="demo-empty-state" role="status"><span className="button-spinner"/> Preparing a sample response...</div>}
          {demoComplete && <div className="demo-response" aria-live="polite"><div><span className="response-pulse"/> MODEL RESPONSE <span className="response-mode">LOCAL DEMO</span></div><p>{responseText}</p></div>}
          {!demoComplete && !isLoading && <div className="demo-empty-state"><Terminal size={16}/><span>Interactive local simulation · no external AI service is connected.</span></div>}
          <p className="demo-disclaimer">This is a frontend demonstration with sample responses. It does not connect to an external AI provider or access live business data.</p>
        </article>
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');

  const goTo = (item) => {
    setActive(item);
    setMenuOpen(false);
    const sectionIds = { 'AI & Automation': 'ai-&-automation', 'Live Demos': 'live-demos', 'Business Skills': 'business-skills' };
    document.getElementById(sectionIds[item] || item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setActive('Home')}>
          <span className="brand-mark">N<span>.</span></span>
          <span>NUR ALAM<small>TECHNOLOGY × BUSINESS</small></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => goTo(item)}>{item}</button>)}
          <a className="nav-cta" href="mailto:nur803425@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
        </nav>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="status-dot"/> OPEN TO FREELANCE PROJECTS & COLLABORATIONS</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }}>Building intelligent systems<br/>with <em>AI & automation.</em></motion.h1>
            <motion.p className="hero-lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>I'm Nur Alam — an aspiring AI & automation developer and MBA professional in Marketing & Operations. I build Python-based applications, explore agentic AI workflows, integrate language-model APIs and create digital tools for real business problems.</motion.p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => goTo('Projects')}>Explore my work <ArrowUpRight size={17}/></button>
              <button className="button button-ghost" onClick={() => goTo('Contact')}>Contact me <ArrowRight size={17}/></button>
            </div>
            <div className="hero-audience"><span><CheckCircle2 size={14}/> For recruiters</span><span><CheckCircle2 size={14}/> For freelance clients</span><span><CheckCircle2 size={14}/> For collaborations</span></div>
            <div className="hero-proof"><div className="proof-line"/><span>AGENTIC AI • AUTOMATION • PYTHON</span><span className="proof-separator">/</span><span>MBA MARKETING & OPERATIONS</span></div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .2 }}>
            <div className="visual-grid"/>
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="profile-frame"><img src={profile} alt="Nur Alam professional profile portrait"/></div>
            <div className="floating-card card-top"><span className="mini-icon"><BrainCircuit size={17}/></span><span><b>Agentic AI & LLMs</b><small>Prototypes • API integration</small></span></div>
            <div className="floating-card card-bottom"><span className="mini-icon mint"><ChartNoAxesCombined size={17}/></span><span><b>Automation systems</b><small>Python • Workflows • Data</small></span></div>
            <div className="visual-caption">JAIPUR, INDIA <span>•</span> AVAILABLE REMOTELY</div>
          </motion.div>
        </section>

        <section className="ticker" aria-label="Areas of focus"><div className="ticker-track">{['WEB DEVELOPMENT','AI APPLICATIONS','BUSINESS OPERATIONS','DIGITAL MARKETING','BUSINESS ANALYTICS','PROJECT MANAGEMENT','SUPPLY CHAIN'].map((x,i)=><span key={i}>{x}<i>✳</i></span>)}</div></section>


        <section className="section-wrap ai-focus-section" id="ai-&-automation">
          <SectionHeading eyebrow="01 / TECHNICAL FOCUS" title={<>AI agents. Automation.<br/><em>Useful software.</em></>} description="My primary technical direction is building practical AI-enabled tools and automations — connecting models, code, data and business workflows."/>
          <div className="ai-focus-grid">
            <article className="ai-focus-card ai-featured">
              <div className="ai-card-top"><span className="ai-card-icon"><BrainCircuit size={22}/></span><span className="ai-card-index">01 / CORE FOCUS</span></div>
              <h3>Agentic AI & AI Assistants</h3>
              <p>Exploring assistants that can interpret a task, use connected tools or data, follow a workflow and return a useful result. Current focus: model API integration, prompt design and structured task flows.</p>
              <div className="ai-tags"><span>LLM APIs</span><span>LLM concepts</span><span>Agent workflows</span><span>Tool integration concepts</span></div>
            </article>
            <article className="ai-focus-card">
              <div className="ai-card-top"><span className="ai-card-icon"><Workflow size={22}/></span><span className="ai-card-index">02</span></div>
              <h3>Business Process Automation</h3>
              <p>Designing repeatable workflows that connect inputs, business rules, data storage and outputs to reduce manual steps.</p>
              <div className="ai-tags"><span>Python</span><span>Workflow logic</span><span>API integration</span></div>
            </article>
            <article className="ai-focus-card">
              <div className="ai-card-top"><span className="ai-card-icon"><Code2 size={22}/></span><span className="ai-card-index">03</span></div>
              <h3>Python Applications</h3>
              <p>Building practical application prototypes with interfaces, backend logic, database connections and business-focused features.</p>
              <div className="ai-tags"><span>Python</span><span>Streamlit</span><span>SQLite</span></div>
            </article>
            <article className="ai-focus-card">
              <div className="ai-card-top"><span className="ai-card-icon"><Database size={22}/></span><span className="ai-card-index">04</span></div>
              <h3>AI + Data Systems</h3>
              <p>Connecting application logic with structured data, analytics and forecasting to support operational decisions.</p>
              <div className="ai-tags"><span>SQLite</span><span>Power BI</span><span>Forecasting prototypes</span></div>
            </article>
          </div>
          <div className="stack-band">
            <div><span className="eyebrow">CURRENT TECH STACK</span><h3>Tools used in my learning and prototypes</h3></div>
            <div className="stack-pills"><span>Python</span><span>LLM API integration</span><span>React</span><span>JavaScript</span><span>Streamlit</span><span>SQLite</span><span>Power BI</span><span>Git</span><span>VS Code</span></div>
          </div>
          <p className="disclaimer">Agentic AI and automation are active learning and prototyping areas. I distinguish experiments and prototypes from production deployments; project status is shown in each case study.</p>
        </section>

        <LiveDemoSection />

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="03 / ABOUT ME" title={<>Business understanding.<br/><em>Technology in action.</em></>} description="A multidisciplinary approach to building useful digital experiences and solving practical business problems."/>
          <div className="about-grid">
            <div className="about-text">
              <p className="large-copy">I bring together an academic foundation in management and a hands-on interest in building digital products.</p>
              <p>My MBA specialization in Marketing & Operations helps me look beyond the interface: understanding customer needs, operational workflows, service quality and business objectives. Alongside that, I explore and build web applications, AI-enabled prototypes and data dashboards.</p>
              <p>I value clear communication, practical problem-solving and honest project delivery. I describe each project by its actual stage, scope and capabilities.</p>
              <a className="text-link" href="https://www.linkedin.com/in/nur-alam-7a0589373/" target="_blank" rel="noreferrer">Connect on LinkedIn <ExternalLink size={15}/></a>
            </div>
            <div className="education-card">
              <div className="edu-icon"><BriefcaseBusiness size={20}/></div>
              <span className="eyebrow">ACADEMIC BACKGROUND</span>
              <h3>Master of Business Administration</h3>
              <p className="edu-special">Marketing & Operations</p>
              <div className="edu-divider"/>
              <p>ICFAI University, Jaipur</p>
              <span className="edu-note">MBA • Semester IV</span>
              <div className="edu-footer"><span><CheckCircle2 size={15}/> Business-focused perspective</span><span><CheckCircle2 size={15}/> Technology-led learning</span></div>
            </div>
          </div>
        </section>


        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="04 / EXPERIENCE & EDUCATION" title={<>Management foundation.<br/><em>Practical business exposure.</em></>} description="Academic learning and internship exposure that inform how I approach customers, operations and digital projects."/>
          <div className="experience-grid">
            <article className="experience-card">
              <div className="experience-date">INTERNSHIP EXPERIENCE</div>
              <div className="experience-heading"><span className="experience-icon"><BriefcaseBusiness size={19}/></span><div><h3>India Post Payments Bank</h3><p>Marketing & Operations Intern · Kolkata</p></div></div>
              <p className="experience-description">Exposure to customer-facing banking services, marketing communication and operational activities. Work included supporting promotional communication for banking products and schemes.</p>
              <div className="experience-tags"><span>Marketing Communication</span><span>Customer Engagement</span><span>Operations Exposure</span></div>
            </article>
            <article className="experience-card">
              <div className="experience-date">ACADEMIC BACKGROUND</div>
              <div className="experience-heading"><span className="experience-icon"><BriefcaseBusiness size={19}/></span><div><h3>MBA — Marketing & Operations</h3><p>ICFAI University, Jaipur</p></div></div>
              <p className="experience-description">Postgraduate management studies covering marketing, operations, business strategy, project management, service management and supply-chain concepts.</p>
              <div className="experience-tags"><span>Marketing</span><span>Operations</span><span>Business Management</span></div>
            </article>
          </div>
          <div className="credential-strip">
            <div><span className="credential-label">ANALYTICS</span><b>Power BI Workshop / Certification</b></div>
            <div><span className="credential-label">CURRENT LEARNING</span><b>AI Applications · Automation · SAP Fundamentals</b></div>
          </div>
          <p className="disclaimer">Experience and credentials are presented at the level currently established. Add exact dates, certificate names and verification links before publishing if you want them displayed.</p>
        </section>

        <section className="section-wrap expertise-section" id="business-skills">
          <SectionHeading eyebrow="02 / BUSINESS & MANAGEMENT EXPERTISE" title={<>Business knowledge that<br/><em>grounds the technology.</em></>} description="My MBA in Marketing & Operations adds business context to the systems I build: understanding customers, processes, service delivery and operational needs."/>
          <div className="expertise-grid">{expertise.map((item,i)=>{const Icon=item.icon;return <motion.article className="expertise-card" key={item.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.04}}><div className="expertise-icon"><Icon size={20}/></div><h3>{item.title}</h3><p>{item.text}</p></motion.article>})}</div>
          <div className="technical-panel">
            <div><span className="eyebrow">TECHNICAL TOOLKIT</span><h3>Tools I work with and explore</h3></div>
            <div className="tag-cloud">{technical.map(t=><span key={t}>{t}</span>)}</div>
          </div>
          <p className="disclaimer">Skills reflect a mix of hands-on project work, practical learning and ongoing development. Proficiency varies by tool and project scope.</p>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="05 / SELECTED WORK" title={<>Ideas turned into<br/><em>working projects.</em></>} description="A practical portfolio of work and concepts across business websites, AI applications, e-commerce and operations technology. Each project clearly identifies its current stage and the problem it is designed to address."/>
          <div className="projects-list">{projects.map((p,i)=><motion.article className={`project-row accent-${p.accent}`} key={p.number} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}>
            <div className="project-number">{p.number}</div>
            <div className="project-main"><div className="project-meta"><span>{p.type}</span><span className="project-status">{p.status}</span></div><h3>{p.name}</h3><p>{p.description}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
            <div className="project-symbol"><Code2 size={28}/><span>CASE STUDY</span></div>
          </motion.article>)}</div>
        </section>

        <section className="services-section" id="services">
          <div className="section-wrap">
            <SectionHeading eyebrow="06 / SERVICES" title={<>What I can help<br/><em>your business build.</em></>} description="A focused set of digital and business support services. Every engagement starts with understanding the actual requirement."/>
            <div className="services-grid">{services.map((s,i)=>{const Icon=s.icon;return <article className="service-card" key={s.title}><div className="service-top"><Icon size={22}/><span>0{i+1}</span></div><h3>{s.title}</h3><p>{s.text}</p><span className="service-arrow"><ArrowUpRight size={18}/></span></article>})}</div>
          </div>
        </section>

        <section className="section-wrap approach-section">
          <SectionHeading eyebrow="07 / HOW I WORK" title={<>Thoughtful process.<br/><em>Clear communication.</em></>}/>
          <div className="approach-steps">
            {[
              ['01','Understand','Clarify the business goal, audience, scope and constraints.'],
              ['02','Plan','Define deliverables, priorities, timeline and a practical approach.'],
              ['03','Build','Develop, review and refine the solution in visible steps.'],
              ['04','Handover','Test the result and provide clear handover notes.']
            ].map(([n,t,d])=><div className="approach-step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div><span className="eyebrow">08 / GET IN TOUCH</span><h2>Have a project<br/>in <em>mind?</em></h2><p>Tell me what you're trying to build or improve. Let's discuss the requirement and see whether I can help.</p></div>
            <div className="contact-card">
              <a href="mailto:nur803425@gmail.com"><span className="contact-icon"><Mail size={19}/></span><span><small>EMAIL</small><b>nur803425@gmail.com</b></span><ArrowUpRight size={18}/></a>
              <a href="https://www.linkedin.com/in/nur-alam-7a0589373/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={19}/></span><span><small>LINKEDIN</small><b>Connect professionally</b></span><ArrowUpRight size={18}/></a>
              <div className="contact-location"><MapPin size={17}/> Jaipur, India · Open to remote collaboration</div>
              <p className="contact-note">For professional enquiries, use the email address above or connect with me on LinkedIn.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">N<span>.</span></span><span>NUR ALAM<small>TECHNOLOGY × BUSINESS</small></span></a>
        <p>Designed to connect business thinking with digital execution.</p>
        <span>© {new Date().getFullYear()} Nur Alam</span>
      </footer>
    </div>
  );
}

export default App;
