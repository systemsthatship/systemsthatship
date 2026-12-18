'use strict';

/* Systems That Ship — single-page app (hash routing, no build step) */

const GH = 'https://github.com/systemsthatship';
const YT = 'https://www.youtube.com/@SystemsThatShip';
const LI = 'https://www.linkedin.com/in/amit-kumar-cloud-data-and-ai/';

const courses = [
  { id: 'docker', title: 'Docker for Engineers', icon: '🐳', category: 'Containers', level: 'Beginner', status: 'available', description: 'Build reliable container images, compose applications and ship confidently.', availableLessons: 6, roadmapPage: 'courses/docker/00-orientation/00-roadmap', repo: 'https://github.com/systemsthatship/docker-zero-to-hero', playlist: 'https://www.youtube.com/watch?v=pcsSJFDM8sQ&list=PLTdHh3FCMVrM', lessons: ['Introduction to Docker', 'Docker Architecture & First Containers', 'Dockerfile & Building Custom Images', 'Docker Volumes & Persistent Storage', 'Docker Networking', 'Docker Compose', 'Multi-Container Applications', 'Docker Security & Best Practices'] },
  { id: 'kubernetes', title: 'Kubernetes & CKA Labs', icon: '☸️', category: 'Kubernetes', level: 'Intermediate', description: 'Clusters, workloads, storage, networking, security and real troubleshooting labs.', lessons: ['Understand cluster architecture', 'Deploy and manage workloads', 'Explore Services and Ingress', 'Configure storage', 'Set up RBAC', 'Troubleshoot a failed workload'] },
  { id: 'gitops', title: 'GitOps & Argo CD', icon: '🔁', category: 'GitOps', level: 'Intermediate', description: 'Deploy declaratively with Argo CD, Helm, Kustomize and automation.', lessons: ['GitOps principles', 'Argo CD installation', 'Create an application', 'Helm and Kustomize', 'Sync and promotion', 'Debug drift'] },
  { id: 'cloud', title: 'Cloud Engineering', icon: '☁️', category: 'Cloud', level: 'Beginner', description: 'Cloud architecture, networking, automation and platform operations.', lessons: ['Cloud foundations', 'Networking', 'Identity and access', 'Compute and storage', 'Architecture patterns', 'Resilience'] },
  { id: 'platform', title: 'Platform Engineering', icon: '🏗️', category: 'Platform', level: 'Advanced', description: 'Self-service infrastructure, golden paths and great developer experience.', lessons: ['Platform thinking', 'Golden paths', 'Developer portals', 'Infrastructure APIs', 'Observability', 'Measure adoption'] },
  { id: 'agents', title: 'AI Agent Engineering', icon: '🤖', category: 'AI', level: 'Advanced', description: 'Build useful AI-agent workflows, tools and cloud-native integrations.', lessons: ['Agent fundamentals', 'Tools and function calls', 'MCP overview', 'Orchestration', 'Evaluation and safeguards', 'Operate agents'] },
  { id: 'terraform', title: 'Terraform & IaC', icon: '🧱', category: 'Cloud', level: 'Intermediate', description: 'Write repeatable infrastructure definitions and manage environments safely.', lessons: ['Terraform workflow', 'Resources', 'Variables', 'State', 'Modules', 'CI plans'] },
  { id: 'linux', title: 'Linux & Networking', icon: '🖥️', category: 'Foundations', level: 'Beginner', description: 'The infrastructure fundamentals behind dependable systems.', lessons: ['Command line', 'Processes', 'Networking tools', 'Storage', 'SSH and permissions', 'Troubleshooting'] },
  { id: 'security', title: 'Cloud-Native Security', icon: '🛡️', category: 'Platform', level: 'Advanced', description: 'Protect secrets, access and workloads with practical security patterns.', lessons: ['Threat models', 'RBAC', 'Secrets', 'Image scanning', 'Policy as code', 'Auditing'] },
  { id: 'fastapi', title: 'FastAPI Backend Engineering', icon: '⚡', category: 'Backend', level: 'Intermediate', prereq: 'Basic Python — you will be writing real APIs, not toy scripts.', project: 'a production-style REST API with authentication, a database layer and automated tests', description: 'Design, build and deploy fast, well-tested APIs with FastAPI, Pydantic and async Python.', lessons: ['FastAPI Foundations & Project Setup', 'Routes, Requests & Responses', 'Pydantic Models & Validation', 'Databases with SQLAlchemy', 'Authentication & Security', 'Testing & Async FastAPI', 'Deployment & Production'] },
  { id: 'mlops', title: 'MLOps & Model Serving', icon: '🧪', category: 'MLOps', level: 'Advanced', prereq: 'Comfortable with Python and basic machine-learning concepts (training a model is enough).', project: 'an end-to-end ML pipeline that trains, versions, serves and monitors a model', description: 'Take models from experiments to reliable production services with tracking, versioning and monitoring.', lessons: ['MLOps Foundations', 'Experiment Tracking', 'Data & Model Versioning', 'Model Packaging & Serving APIs', 'CI/CD for ML Systems', 'Monitoring & Drift', 'Deployment Strategies'] },
  { id: 'react', title: 'React for Engineers', icon: '⚛️', category: 'Frontend', level: 'Beginner', prereq: 'Basic JavaScript and HTML/CSS — no framework experience required.', project: 'a small single-page app with routing, data fetching, forms and tests', description: 'Build modern, component-driven user interfaces with React, hooks and tooling engineers actually use.', lessons: ['React Foundations', 'Components, Props & State', 'Hooks in Depth', 'Routing & Data Fetching', 'Forms & Validation', 'Styling & Component Libraries', 'Testing & Deployment'] },
  { id: 'ai-automation', title: 'AI Automation Workflows', icon: '🤖', category: 'AI', level: 'Intermediate', prereq: 'Basic programming in any language and a developer API key for an AI model provider.', project: 'an automated workflow that receives, enriches and files incoming work using AI', description: 'Connect AI models to real tools and data to automate multi-step business workflows.', lessons: ['Automation Foundations', 'Working with AI Model APIs', 'Prompt Design for Automation', 'Connecting Apps & APIs', 'Building Automated Workflows', 'Error Handling & Human Review', 'Deploying Automations'] },
  { id: 'langchain', title: 'LangChain Applications', icon: '🦜', category: 'AI', level: 'Advanced', prereq: 'Intermediate Python and familiarity with LLM APIs.', project: 'a document question-answering assistant built with LangChain and RAG', description: 'Build LLM-powered applications with chains, retrieval, tools and evaluation using LangChain.', lessons: ['LangChain Foundations', 'Prompt Templates & Output Parsers', 'Chains & Runnables', 'Retrieval-Augmented Generation', 'Tools & Function Calling', 'Memory & Conversational Apps', 'Evaluating LangChain Apps'] },
  { id: 'langgraph', title: 'LangGraph Agents', icon: '🕸️', category: 'AI', level: 'Advanced', prereq: 'Python experience and a basic understanding of LLM tool calling.', project: 'a multi-step agent with state, conditional routing and human review checkpoints', description: 'Design stateful, controllable agent workflows with LangGraph instead of fragile prompt chains.', lessons: ['Graph-Based Agents', 'State & Node Design', 'Conditional Routing', 'Human-in-the-Loop Patterns', 'Persistence & Checkpoints', 'Multi-Agent Workflows', 'Debugging Agent Graphs'] },
  { id: 'ai-system-design', title: 'AI System Design', icon: '🏛️', category: 'AI', level: 'Advanced', prereq: 'Some backend or cloud experience helps; the course builds the AI-specific layer on top.', project: 'a design document and working prototype architecture for a production AI feature', description: 'Architect AI systems that survive real traffic: retrieval, scaling, cost, quality and safety trade-offs.', lessons: ['Designing AI Systems', 'LLM Application Architecture', 'Retrieval & Vector Search Design', 'Scaling Inference & Caching', 'Cost, Latency & Quality Trade-offs', 'Security & Guardrails', 'Observability for AI Systems'] },
  { id: 'mcp', title: 'MCP Servers & Tools', icon: '🔌', category: 'AI', level: 'Intermediate', prereq: 'Comfortable building small services in Python or TypeScript.', project: 'a published MCP server that exposes your own tools to AI clients', description: 'Build Model Context Protocol servers that give AI assistants secure, structured access to your tools and data.', lessons: ['Model Context Protocol Foundations', 'Building an MCP Server', 'Tools, Resources & Prompts', 'Connecting Clients & Hosts', 'Auth & Security for MCP', 'Deploying MCP Servers', 'Testing MCP Integrations'] },
  { id: 'production-ai', title: 'Production AI Systems', icon: '🚀', category: 'AI', level: 'Advanced', prereq: 'Experience deploying at least one web service; LLM basics are covered in the first lessons.', project: 'a hardened, observable LLM service ready for real users', description: 'Run LLM applications in production: serving, evals, guardrails, observability and cost control.', lessons: ['Production AI Foundations', 'Serving & Scaling LLM Apps', 'Caching & Performance Tuning', 'Eval-Driven Development', 'Guardrails & Safety', 'Observability & Cost Control', 'Incident Response for AI'] },
];

/* Lessons before `availableLessons` are published; the rest are planned (shown disabled) */
const availableCount = (c) => c.availableLessons ?? c.lessons.length;
const topicLabel = (c) => {
  const a = availableCount(c);
  return a === c.lessons.length ? `${a} topics` : `${a} available · ${c.lessons.length - a} planned`;
};
/* Only courses flagged status:'available' are published; everything else is Private for now */
const statusBadge = (c) => c.status === 'available'
  ? '<span class="course-status available">Available Now</span>'
  : '<span class="course-status private">Private</span>';

const app = document.getElementById('app');

const escapeHTML = (x) => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');

const btn = (text, path) => `<a class="btn" href="#/${path}">${text}</a>`;
const btnGhost = (text, url) => `<a class="btn ghost" href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
const textLink = (text, url) => `<a class="text-link" href="${url}" target="_blank" rel="noopener noreferrer">${text} <span aria-hidden="true">↗</span></a>`;
const eyebrow = (label) => `<p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"></span>${escapeHTML(label)}</p>`;

/* Course card — homepage grid (inverts to white on hover) */
function courseCard(c, i) {
  return `<a class="course-card" href="#/courses/${c.id}">
    <div class="card-top"><span class="card-index">${pad(i + 1)}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
    <div class="card-copy">
      <span class="card-label">${escapeHTML(c.category)} · ${escapeHTML(c.level)}</span>
      <h3>${escapeHTML(c.title)}</h3>
      <p>${escapeHTML(c.description)}</p>
      ${statusBadge(c)}
    </div>
    <div class="card-foot"><span class="card-link-label">Explore course</span><span>${topicLabel(c)}</span></div>
  </a>`;
}

/* Course tile — courses page, two-column */
function courseTile(c, i) {
  return `<a class="course-card course-tile" href="#/courses/${c.id}">
    <div class="card-top"><span class="card-index">${pad(i + 1)}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
    <div class="card-copy">
      <span class="card-label">${escapeHTML(c.category)} · ${escapeHTML(c.level)}</span>
      <h3>${escapeHTML(c.title)}</h3>
      <p>${escapeHTML(c.description)}</p>
      ${statusBadge(c)}
    </div>
    <div class="card-foot"><span class="card-link-label">${escapeHTML(c.title)}</span><span class="tile-count">${topicLabel(c)}</span></div>
  </a>`;
}

/* Learning method rows, shared by home + roadmap */
const STAGES = [
  ['01', 'Build your foundations', 'Linux · Docker · Kubernetes', 'Learn Linux, containers, networking and the cloud infrastructure your applications depend on.'],
  ['02', 'Automate the platform', 'GitOps · Terraform · Platforms', 'Build declarative delivery workflows, GitOps pipelines and developer-friendly platforms.'],
  ['03', 'Engineer what comes next', 'AI Agents · MCP · Security', 'Apply AI agents, integrations and security practices to solve meaningful problems in production.'],
];
const methodSteps = STAGES.map(([no, t, topics, p]) => `
  <article><span class="method-number">${no}</span><div><h3>${t}</h3><p>${p}</p></div><span class="method-symbol" aria-hidden="true">↗</span></article>`).join('');

/* ---------- Home ---------- */
function home() {
  const topics = ['Kubernetes', 'Docker', 'Terraform', 'Argo CD', 'GitOps', 'Platform Engineering', 'AI Agents', 'Cloud-Native Security'];
  return `
  <section class="hero wrap-wide">
    <div class="hero-copy">
      ${eyebrow('Cloud & Platform Engineering Learning Platform')}
      <h1>Learn to build<br>systems that <span>ship.</span></h1>
      <p class="lead">Practical, project-led learning for the full journey — from infrastructure fundamentals and cloud-native platforms to GitOps, platform engineering and intelligent AI systems.</p>
      <div class="hero-actions">
        ${btn('Explore courses →', 'courses')}
        ${textLink('Learn on YouTube', YT)}
      </div>
      <div class="hero-proof">
        <span>Built for people who want to</span>
        <strong>understand, build and ship.</strong>
      </div>
    </div>
    <aside class="roadmap-card" aria-label="Learning roadmap">
      <div class="roadmap-head"><span>THE LEARNING ROADMAP</span><span class="roadmap-mark" aria-hidden="true">✳</span></div>
      <div class="roadmap-step"><span class="roadmap-number">01</span><div><strong>Cloud foundations</strong><span>Linux, Docker, Kubernetes and infrastructure</span></div><span class="roadmap-state">AVAILABLE</span></div>
      <div class="roadmap-step roadmap-next"><span class="roadmap-number">02</span><div><strong>Automated delivery</strong><span>GitOps, Terraform and platform engineering</span></div><span class="roadmap-state">UP NEXT</span></div>
      <div class="roadmap-step roadmap-soon"><span class="roadmap-number">03</span><div><strong>Intelligent systems</strong><span>AI agents, MCP and production operations</span></div><span class="roadmap-state">COMING SOON</span></div>
      <p class="roadmap-foot">Learn the foundations. Build toward what&rsquo;s next.</p>
    </aside>
  </section>

  <div class="highlights" aria-label="Platform overview">
    <div><strong>${courses.length}</strong><span>course outlines, growing weekly</span></div>
    <div><strong>3 stages</strong><span>foundations → platform → AI systems</span></div>
    <div><strong>Kubernetes → AI</strong><span>one practical path, end to end</span></div>
  </div>

  <div class="ticker" aria-hidden="true"><div class="ticker-inner">${[0, 1].map(() => `<div class="ticker-group">${topics.map((t) => `<span class="ticker-item">${t} <i>✳</i></span>`).join('')}</div>`).join('')}</div></div>

  <section class="section-block reveal">
    <div class="section-heading">
      <div>${eyebrow('Start here')}<h2>Courses available <span class="grey">now.</span></h2></div>
      <a class="section-link" href="#/courses">View all courses <span aria-hidden="true">→</span></a>
      <span class="section-index">01 / COURSES</span>
    </div>
    <div class="course-grid">${courses.slice(0, 6).map(courseCard).join('')}</div>
  </section>

  <section class="method wrap reveal">
    <div class="method-intro">
      ${eyebrow('A practical learning path')}
      <h2>From strong foundations to <span>intelligent systems.</span></h2>
      <p>Learn how the pieces fit together, then use them to build systems that work beyond a demo.</p>
    </div>
    <div class="method-steps">${methodSteps}</div>
  </section>

  <div class="wrap reveal">
    <section class="cta-band">
      <div>${eyebrow('Your next step starts here')}<h2>Less theory alone.<br>More building what matters.</h2><p>Choose a course, follow along, and turn what you learn into something real.</p></div>
      <div class="cta-actions">${btn('Find your first course →', 'courses')}${textLink('See GitHub projects', GH)}</div>
    </section>
  </div>`;
}

/* ---------- Courses ---------- */
function coursesPage() {
  return `
  <section class="page-hero">
    ${eyebrow('The Systems That Ship Learning Platform')}
    <h1>Build your cloud-native <span>skills.</span></h1>
    <p class="lead">Start with practical infrastructure and Kubernetes courses, then grow into platform engineering and AI systems.</p>
    <div class="course-tabs" id="filters" role="group" aria-label="Filter courses by category"></div>
    <div class="search-wrap">
      <span class="search-icon" aria-hidden="true">⌕</span>
      <input id="courseSearch" type="search" placeholder="Search Kubernetes, GitOps, Docker, AI…" aria-label="Search courses">
      <span class="search-scope">COURSES</span>
    </div>
    <p id="results-note" class="results-note" aria-live="polite"></p>
    <div class="section-heading" style="margin-top:34px;margin-bottom:0">
      <div>${eyebrow('Learn at your pace')}<h2 style="font-size:clamp(27px,4vw,40px)">Available courses</h2></div>
      <span class="section-index" id="course-count"></span>
    </div>
    <div id="courseGrid" class="tiles-grid"></div>
  </section>`;
}

function initializeCatalog() {
  let category = 'All';
  const searchEl = document.getElementById('courseSearch');
  const filtersEl = document.getElementById('filters');
  const gridEl = document.getElementById('courseGrid');
  const noteEl = document.getElementById('results-note');
  const countEl = document.getElementById('course-count');
  const categories = ['All', ...new Set(courses.map((c) => c.category))];

  function update() {
    const q = searchEl.value.toLowerCase().trim();
    const selected = courses.filter((c) =>
      (category === 'All' || c.category === category) &&
      [c.title, c.category, c.description, ...c.lessons].join(' ').toLowerCase().includes(q));
    const originalIndex = (course) => courses.indexOf(course);
    filtersEl.innerHTML = categories.map((cat) =>
      `<button type="button" class="course-tab ${cat === category ? 'active' : ''}" data-category="${escapeHTML(cat)}" aria-pressed="${cat === category}">${escapeHTML(cat === 'All' ? 'All courses' : cat)}</button>`).join('');
    noteEl.textContent = `${selected.length} course outline${selected.length === 1 ? '' : 's'}`;
    countEl.textContent = `${selected.length} course${selected.length === 1 ? '' : 's'}`;
    gridEl.innerHTML = selected.length
      ? selected.map((c) => courseTile(c, originalIndex(c))).join('')
      : '<p class="empty">No courses matched. Try a different search.</p>';
    filtersEl.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { category = b.dataset.category; update(); }));
  }
  searchEl.addEventListener('input', update);
  update();
}

/* ---------- Course detail ---------- */
function readProgress(id) {
  try {
    const val = JSON.parse(localStorage.getItem('sts-' + id) || '[]');
    return Array.isArray(val) ? val.filter(Number.isInteger) : [];
  } catch { return []; }
}

function detail(c) {
  const saved = readProgress(c.id);
  const avail = availableCount(c);
  const pc = avail ? Math.round((c.lessons.filter((_, i) => i < avail && saved.includes(i)).length / avail) * 100) : 0;
  const [first, ...rest] = c.title.split(' ');
  return `
  <section class="detail">
    <a class="back-link" href="#/courses">← Back to courses</a>
    <div class="detail-head">
      ${eyebrow(`${c.category} · ${c.level} · ${topicLabel(c)}`)}
      <h1>${escapeHTML(first)}${rest.length ? ` <span>${escapeHTML(rest.join(' '))}</span>` : ''}</h1>
      <p>${escapeHTML(c.description)}</p>
      ${statusBadge(c)}
    </div>
    <div class="detail-layout">
      <div>
        <section class="box">
          <h2>Course outline</h2>
          <p>Check off topics as you complete them. Progress is saved in your browser.</p>
          <p><a class="text-link" href="#/courses/${c.id}/00-orientation/00-roadmap">Read the course roadmap article <span aria-hidden="true">→</span></a></p>
          <div id="lessonList">${c.lessons.map((l, i) => {
            const planned = i >= avail;
            return `
            <div class="lesson${planned ? ' planned' : ''}"><label><input type="checkbox" data-index="${i}" ${planned ? 'disabled' : saved.includes(i) ? 'checked' : ''}><span>${pad(i + 1)} · ${escapeHTML(l)}</span>${planned ? '<span class="lesson-status">Planned</span>' : ''}</label></div>`;
          }).join('')}
          </div>
        </section>
        <section class="box">
          <h2>How to learn</h2>
          <p>Study the concept, build a working lab, try a failure scenario, automate the repeatable parts — then document the result so others can reproduce it.</p>
        </section>
      </div>
      <aside>
        <div class="box">
          <h2>Learning progress</h2>
          <p id="progressLabel" aria-live="polite">${pc}% complete</p>
          <div id="progressbar" class="progress" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><span style="width:${pc}%"></span></div>
          <p>These are course outlines — follow the hands-on walkthroughs on YouTube and GitHub.</p>
          <div class="btn-stack"><a class="btn ghost" href="#/courses/${c.id}/00-orientation/00-roadmap">Roadmap article</a>${c.playlist ? `<a class="btn" href="${c.playlist}" target="_blank" rel="noopener noreferrer">Watch playlist ↗</a>` : ''}${btnGhost(c.repo ? 'GitHub repo' : 'GitHub', c.repo || GH)}${btnGhost('YouTube', YT)}</div>
        </div>
      </aside>
    </div>
  </section>`;
}

function attachProgress(id) {
  document.querySelectorAll('#lessonList input:not(:disabled)').forEach((x) => x.addEventListener('change', () => {
    const all = [...document.querySelectorAll('#lessonList input:not(:disabled)')];
    const selected = all.filter((el) => el.checked).map((el) => Number(el.dataset.index));
    const percent = Math.round((selected.length / all.length) * 100);
    try { localStorage.setItem('sts-' + id, JSON.stringify(selected)); } catch { /* private mode */ }
    document.getElementById('progressLabel').textContent = percent + '% complete';
    const bar = document.getElementById('progressbar');
    bar.setAttribute('aria-valuenow', String(percent));
    bar.querySelector('span').style.width = percent + '%';
  }));
}

/* ---------- Article: Docker course roadmap (blog-style lesson page) ---------- */
function dockerRoadmapArticle() {
  const dc = courses.find((c) => c.id === 'docker');
  const avail = availableCount(dc);
  const toc = [
    ['prerequisites', 'Prerequisites'],
    ['part-1', 'Part 1: Foundations'],
    ['ep-01', '1. Introduction to Docker'],
    ['ep-02', '2. Architecture & First Containers'],
    ['part-2', 'Part 2: Building Images'],
    ['ep-03', '3. Dockerfile & Custom Images'],
    ['part-3', 'Part 3: Data and Networking'],
    ['ep-04', '4. Volumes & Persistent Storage'],
    ['ep-05', '5. Docker Networking'],
    ['part-4', 'Part 4: Multi-Container Apps'],
    ['ep-06', '6. Docker Compose'],
    ['ep-07', '7. Multi-Container Applications'],
    ['ep-08', '8. Security & Best Practices'],
    ['project', 'The course project'],
    ['outcomes', 'Final learning outcomes'],
  ];
  const tocLinks = toc.map(([id, label]) => `<a href="#" data-scroll-to="${id}">${label}</a>`).join('');
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  return `
  <div class="article-shell">
    <aside class="article-side" aria-label="Docker for Engineers course navigation">
      <h2 class="side-title">Docker for Engineers</h2>
      ${statusBadge(dc)}
      <p class="side-group-label">Orientation</p>
      <nav class="side-links">
        <a class="side-link active" href="#/courses/docker/00-orientation/00-roadmap" aria-current="page">Roadmap</a>
        <a class="side-link" href="#/courses/docker/00-orientation/01-introduction">Introduction: Why Docker</a>
        <a class="side-link" href="#/courses/docker/00-orientation/02-installing-docker">Installing Docker</a>
        <a class="side-link" href="#/courses/docker/00-orientation/03-docker-vs-vms">Docker vs VMs</a>
      </nav>
      <p class="side-group-label">Episodes</p>
      <nav class="side-links">
        ${dc.lessons.map((l, i) => `<a class="side-link side-episode${i < avail ? '' : ' planned'}" href="#/courses/docker"><span class="side-ep-no">${pad(i + 1)}</span><span>${escapeHTML(l)}</span><span class="side-ep-state">${i < avail ? 'Available' : 'Planned'}</span></a>`).join('')}
      </nav>
      <div class="side-external">
        <a href="#/courses/docker">← Course Outline</a>
        <a href="${dc.playlist}" target="_blank" rel="noopener noreferrer">YouTube Playlist ↗</a>
        <a href="${dc.repo}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
      </div>
    </aside>

    <article class="article-main">
      <div class="article-topbar">
        <span class="article-crumb">Docker · Orientation</span>
        <button type="button" class="copy-md-btn" id="copy-md-btn">⧉ Copy Markdown</button>
      </div>
      <details class="article-toc-mobile">
        <summary>On this page</summary>
        <nav aria-label="On this page">${tocLinks}</nav>
      </details>
      <div class="article-body" id="docker-article">
        <h1 id="overview">Docker for Engineers: Complete Learning Roadmap</h1>
        <p class="article-lead">A structured roadmap for the Systems That Ship <em>Docker for Engineers</em> course. You will go from &ldquo;what is a container?&rdquo; to building custom images, persisting data, networking services and running multi-service applications with Docker Compose — the same workflow used in production teams.</p>

        <h2 id="prerequisites">Prerequisites</h2>
        ${list([
          'Comfortable with the terminal — creating folders, moving between directories and running commands.',
          'Docker installed (Docker Desktop on Windows/macOS, or Docker Engine on Linux). On Windows, WSL 2 is recommended.',
          'An application to containerize. The examples use a small web service, but every concept applies to any stack.',
          'No prior container experience needed — Episode 01 starts from zero.',
        ])}

        <hr>
        <h2 id="part-1">Part 1: Foundations and Your First Containers</h2>
        <h3 id="ep-01">1. Introduction to Docker</h3>
        ${list([
          'Why containers exist — and how they differ from virtual machines',
          'Installing Docker and verifying your setup',
          'Pulling and running your first image',
          'Essential CLI commands: <code>run</code>, <code>ps</code>, <code>images</code>, <code>pull</code>, <code>logs</code>',
        ])}
        <h3 id="ep-02">2. Docker Architecture &amp; First Containers</h3>
        ${list([
          'How the client, daemon (engine) and registry fit together',
          'Images vs containers — and why layers matter',
          'Running containers in the background and reading their output',
          'Debugging with <code>exec</code>, stopping containers and cleaning up',
        ])}

        <hr>
        <h2 id="part-2">Part 2: Building Custom Images</h2>
        <h3 id="ep-03">3. Dockerfile &amp; Building Custom Images</h3>
        ${list([
          'Writing a Dockerfile step by step',
          'Build context and <code>.dockerignore</code>',
          'Choosing base images and ordering instructions for better caching',
          '<code>CMD</code> vs <code>ENTRYPOINT</code>, environment variables and exposed ports',
          'Tagging images and publishing them to a registry',
        ])}

        <hr>
        <h2 id="part-3">Part 3: Data and Networking</h2>
        <h3 id="ep-04">4. Docker Volumes &amp; Persistent Storage</h3>
        ${list([
          'Why container filesystems are temporary by design',
          'Named volumes for databases and application data',
          'Bind mounts for local development',
          'Choosing between volumes and bind mounts',
        ])}
        <h3 id="ep-05">5. Docker Networking</h3>
        ${list([
          'How containers talk to each other on the default bridge network',
          'Publishing ports to reach your app from the host',
          'Custom networks and container DNS (service discovery by name)',
          'Debugging connectivity between containers',
        ])}

        <hr>
        <h2 id="part-4">Part 4: Multi-Container Applications</h2>
        <h3 id="ep-06">6. Docker Compose</h3>
        ${list([
          'Describing a full stack in one <code>compose.yaml</code>',
          'Services, volumes, networks and environment variables',
          '<code>up</code>, <code>down</code>, <code>logs</code> and <code>exec</code> workflows',
          'Using <code>.env</code> files to keep configuration out of images',
        ])}
        <h3 id="ep-07">7. Multi-Container Applications <span class="article-planned">Planned</span></h3>
        ${list([
          'Wiring an app, database and cache together as one stack',
          'Startup order with healthchecks',
          'Profiles for optional services and scaling basics',
        ])}
        <h3 id="ep-08">8. Docker Security &amp; Best Practices <span class="article-planned">Planned</span></h3>
        ${list([
          'Running as a non-root user and keeping images small',
          'Scanning images for vulnerabilities',
          'Secrets, resource limits and production hygiene',
        ])}

        <hr>
        <h2 id="project">The course project</h2>
        <p>Everything builds on one small web application. You start with a single container, package it with your own Dockerfile, give it persistent storage, connect it to a database over a Docker network — then bring the whole stack up with one Compose command:</p>
        <div class="article-code">
          <div class="article-code-head"><span>Project layout</span><button type="button" class="code-copy">Copy code</button></div>
          <pre><code>my-app/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── app/          # your application code

docker compose up   # app + database, networked, one command</code></pre>
        </div>
        <p>Each episode adds one piece. By the end of Episode 06 you can package, run and compose a real application — Episodes 07 and 08 extend it to production-style multi-container setups.</p>

        <h2 id="outcomes">Final learning outcomes</h2>
        ${list([
          'Explain how images, layers, containers and the Docker engine fit together.',
          'Run, inspect, debug and clean up containers from the command line.',
          'Write efficient Dockerfiles that use the build cache well.',
          'Persist data correctly with named volumes and bind mounts.',
          'Network containers and publish ports safely.',
          'Run multi-service applications with Docker Compose and <code>.env</code> configuration.',
        ])}
      </div>

      <div class="article-cta">
        <div>
          <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"></span>Keep learning</p>
          <h2>Watch it, build it, ship it.</h2>
          <p>Follow the full Docker for Engineers playlist on YouTube and grab the code from GitHub.</p>
        </div>
        <div class="cta-actions">
          <a class="btn" href="${dc.playlist}" target="_blank" rel="noopener noreferrer">Watch playlist ↗</a>
          <a class="text-link" href="${dc.repo}" target="_blank" rel="noopener noreferrer">Get the code <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <nav class="article-nav" aria-label="Lesson navigation">
        <a class="article-nav-card" href="#/courses/docker"><span>← Previous</span><strong>Docker Course Outline</strong></a>
        <a class="article-nav-card next" href="#/courses/docker/00-orientation/01-introduction"><span>Next →</span><strong>Introduction: Why Docker</strong></a>
      </nav>
    </article>

    <aside class="article-toc" aria-label="On this page">
      <p class="toc-title">On this page</p>
      <nav>${tocLinks}</nav>
    </aside>
  </div>`;
}

/* Orientation lesson pages (01 Introduction, 02 Installing, 03 Docker vs VMs) */
const ORIENTATION_ORDER = ['00-roadmap', '01-introduction', '02-installing-docker', '03-docker-vs-vms'];
const ORIENTATION_LABELS = {
  '00-roadmap': 'Roadmap',
  '01-introduction': 'Introduction: Why Docker',
  '02-installing-docker': 'Installing Docker',
  '03-docker-vs-vms': 'Docker vs VMs',
};
function orientationArticlePage(slug) {
  const dc = courses.find((c) => c.id === 'docker');
  const avail = availableCount(dc);
  const codeBlock = (title, code) => `
        <div class="article-code">
          <div class="article-code-head"><span>${title}</span><button type="button" class="code-copy">Copy code</button></div>
          <pre><code>${code}</code></pre>
        </div>`;
  const pages = {
    '01-introduction': {
      title: 'Introduction: Why Docker?',
      toc: [['problem', 'The problem Docker solves'], ['answers', 'How Docker answers each failure'], ['what', 'What Docker actually does'], ['one-line', 'Why it exists (the one-line version)'], ['payoff', 'Production-style payoff'], ['when', "When you'll feel the benefit most"], ['practice', 'Practice']],
      body: `
        <h1 id="overview">Introduction: Why Docker?</h1>
        <p class="article-lead">Docker packages your application with everything it needs to run — code, runtime, libraries and configuration — so it behaves the same on your laptop, a teammate&rsquo;s laptop and the production server. That single idea removes a whole category of &ldquo;works on my machine&rdquo; bugs.</p>
        <h2 id="problem">The problem Docker solves</h2>
        <p>Without containers, the environment becomes part of the application — and environments drift. The failures are familiar:</p>
        <ul>
          <li><strong>Different runtime versions.</strong> You develop on a newer runtime; the server still has an older one, and a language feature breaks in production.</li>
          <li><strong>Missing system dependencies.</strong> Your app runs because a system library happens to be installed locally; the server never had it.</li>
          <li><strong>Conflicting setups between apps.</strong> One project needs database version 14, another needs 16 — but a bare server usually gets one &ldquo;the system&rdquo; install.</li>
          <li><strong>Environment drift.</strong> Months of local installs, manual tweaks and leftover files mean a fresh machine can never reproduce your setup from memory.</li>
        </ul>
        <h2 id="answers">How Docker answers each failure</h2>
        <ul>
          <li><strong>Version pinned:</strong> the base image fixes the exact runtime version your app was built with.</li>
          <li><strong>Dependencies declared:</strong> everything the app needs is listed in a committed Dockerfile and installed during the image build, not by hand.</li>
          <li><strong>One environment per app:</strong> each container carries its own libraries and versions, so two apps never fight over the host.</li>
          <li><strong>Reproducible anywhere:</strong> the same image produces the same environment on any machine that can run Docker.</li>
        </ul>
        <h2 id="what">What Docker actually does</h2>
        <p>Docker builds an <strong>image</strong> — a packaged, read-only template containing your app and everything it needs — and runs it as a <strong>container</strong>. The same image starts identically everywhere, because the environment travels with the application instead of depending on whatever happens to be installed on that host.</p>
        <p>Under the hood, Linux features do the isolation: <strong>namespaces</strong> give each container its own view of files, processes and networking, while <strong>cgroups</strong> cap how much CPU and memory it can consume. You do not need to master either to use Docker well — but knowing they exist explains why containers feel like lightweight machines.</p>
        <h2 id="one-line">Why it exists (the one-line version)</h2>
        <p class="article-callout">Docker packages your environment together with your app, so it runs the same — everywhere.</p>
        <h2 id="payoff">Production-style payoff</h2>
        <p>Because the environment is declared in code, building and running become mechanical. A minimal example:</p>
        ${codeBlock('Dockerfile', `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`)}
        ${codeBlock('Build and run', `docker build -t myapp:1.0.0 .
docker run -p 3000:3000 myapp:1.0.0`)}
        <p>The tag (<code>1.0.0</code>) versions the whole environment — app and dependencies together — so &ldquo;which build is in production?&rdquo; always has a precise answer.</p>
        <h2 id="when">When you&rsquo;ll feel the benefit most</h2>
        <ul>
          <li><strong>Reproducing someone else&rsquo;s bug</strong> — run their exact image and version, not a reconstruction.</li>
          <li><strong>Multi-service projects</strong> — an API, a database and a cache, each in its own container with its own setup.</li>
          <li><strong>CI pipelines</strong> — install once into an image, then run the same tests anywhere.</li>
          <li><strong>Onboarding</strong> — a new teammate clones the repo and runs one command instead of a week of setup.</li>
        </ul>
        <h2 id="practice">Practice</h2>
        <ul>
          <li>Think about your last deployment or team project: list three environment-drift problems you faced. Keep the list — Episode 03 (Dockerfile) is how you prevent them.</li>
          <li>If Docker is installed, run <code>docker run --rm hello-world</code> and confirm it prints a success message.</li>
        </ul>`,
    },
    '02-installing-docker': {
      title: 'Installing Docker',
      toc: [['verify', 'Verify first'], ['windows', 'Windows: Docker Desktop + WSL 2'], ['linux', 'Linux: Docker Engine'], ['macos', 'macOS'], ['low-ram', 'Low-RAM machines'], ['problems', 'Common first-run problems'], ['practice', 'Practice']],
      body: `
        <h1 id="overview">Installing Docker</h1>
        <p class="article-lead">Docker runs natively on Linux. On Windows and macOS it runs inside a small Linux environment (WSL 2 on Windows, a lightweight virtual machine on macOS), because containers need a Linux kernel. Pick your platform below, verify with one command, and you are set.</p>
        <h2 id="verify">Verify first</h2>
        <p>If Docker is already installed, two commands prove the client and the engine both work:</p>
        ${codeBlock('Terminal', `docker --version
docker info`)}
        <p><code>docker --version</code> shows the CLI (client); <code>docker info</code> talks to the engine (server). A third check downloads and runs a tiny test container:</p>
        ${codeBlock('Terminal', `docker run --rm hello-world`)}
        <p>If that prints a friendly &ldquo;Hello from Docker!&rdquo; message, you are ready for Episode 01.</p>
        <h2 id="windows">Windows: Docker Desktop + WSL 2 (recommended)</h2>
        <ul>
          <li><strong>Update WSL 2</strong> so the Linux kernel under Docker Desktop is current:</li>
        </ul>
        ${codeBlock('PowerShell', `wsl --update
wsl --set-default-version 2`)}
        <ul>
          <li><strong>Install Docker Desktop</strong> from docker.com and choose the WSL 2 backend during setup.</li>
          <li><strong>Start Docker Desktop</strong> and leave it running — in this mode the engine lives inside Docker Desktop, not as a Windows service.</li>
          <li><strong>Use your WSL distribution&rsquo;s terminal</strong> (Ubuntu/Debian on WSL) or PowerShell — both reach the same engine.</li>
          <li><strong>Keep project files inside the WSL filesystem</strong> (for example <code>~/projects</code> in Ubuntu). Bind mounts crossing between Windows paths and Linux are noticeably slower.</li>
        </ul>
        <h2 id="linux">Linux: Docker Engine</h2>
        <p>On Linux there is no virtual machine layer — the engine uses your real kernel. The current Docker Engine install on Ubuntu/Debian:</p>
        ${codeBlock('Terminal', `sudo apt-get update
sudo apt-get install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
# add Docker's apt repository, then:
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-compose-plugin`)}
        <p>Exact repository steps are documented per distribution at docs.docker.com — the shape above stays the same: add the key, add the repo, install the packages.</p>
        <h2 id="macos">macOS</h2>
        <ul>
          <li>Install <strong>Docker Desktop for Mac</strong> — choose the Apple silicon build on M-series machines, the Intel build on older Macs.</li>
          <li>Start Docker Desktop, wait for the whale icon to settle, then verify with <code>docker run --rm hello-world</code>.</li>
          <li>Containers run inside Docker Desktop&rsquo;s lightweight Linux VM; published ports (for example <code>localhost:3000</code>) are reachable from your browser automatically.</li>
        </ul>
        <h2 id="low-ram">Low-RAM machines</h2>
        <ul>
          <li>Cap the VM&rsquo;s resources: Docker Desktop → Settings → Resources. <strong>2 GB works for learning</strong>; 4 GB is comfortable.</li>
          <li>On Linux there is no VM overhead — the engine uses your real kernel, so even a 2 GB machine is fine.</li>
          <li>Tight on memory? Stop containers you are not using, prune old images regularly (<code>docker system prune</code>), and close heavy background apps.</li>
        </ul>
        <h2 id="problems">Common first-run problems</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Problem</th><th>Meaning</th><th>Fix</th></tr></thead>
          <tbody>
            <tr><td>Cannot connect to the Docker daemon</td><td>The CLI cannot reach the engine</td><td>Start Docker Desktop, or <code>sudo systemctl start docker</code> on Linux</td></tr>
            <tr><td>permission denied … docker.sock</td><td>Your user is not in the docker group</td><td><code>sudo usermod -aG docker $USER</code>, then log out and back in</td></tr>
            <tr><td>WSL 2 installation is incomplete</td><td>The WSL 2 kernel is stale</td><td><code>wsl --update</code>, then restart Docker Desktop</td></tr>
            <tr><td>port is already allocated</td><td>Something on the host already uses that port</td><td>Publish a different host port, e.g. <code>-p 8080:80</code></td></tr>
          </tbody>
        </table></div>
        <h2 id="practice">Practice</h2>
        <ul>
          <li>Run <code>docker run --rm hello-world</code> and read its printed explanation end to end — it describes exactly what just happened.</li>
          <li>Run <code>docker version</code> and note the client and server lines: the client is the CLI binary you type; the server is the engine doing the work.</li>
        </ul>`,
    },
    '03-docker-vs-vms': {
      title: 'Docker vs VMs',
      toc: [['core', 'The core difference'], ['matters', 'Why it matters in practice'], ['windows', 'Where Windows fits'], ['comparison', 'A concrete comparison'], ['vocabulary', 'Vocabulary that sticks'], ['practice', 'Practice']],
      body: `
        <h1 id="overview">Docker vs VMs</h1>
        <p class="article-lead">Docker containers and virtual machines both give you isolated, reproducible environments. The difference is the level at which the isolation is created — and that one architectural decision explains nearly every practical difference you will feel.</p>
        <h2 id="core">The core difference</h2>
        <ul>
          <li>A <strong>virtual machine</strong> virtualizes hardware. A hypervisor presents virtual CPUs, memory and disks, and each guest boots its <strong>own operating-system kernel</strong>.</li>
          <li>A <strong>container</strong> shares the host kernel and isolates only the userland: its filesystem view, process list and network interfaces (Linux namespaces), with resource limits from cgroups.</li>
        </ul>
        ${codeBlock('Where the isolation happens', `Virtual machine                     Container
+---------------------------+    +---------------------------+
| App A          | App B    |    | App A          | App B    |
| Guest OS (own kernel)     |    | Binaries + libraries only |
+---------------------------+    +---------------------------+
| Hypervisor                |    | Docker Engine             |
+---------------------------+    +---------------------------+
| Host OS + host kernel     |    | Host OS + host kernel     |
+---------------------------+    +---------------------------+`)}
        <h2 id="matters">Why it matters in practice</h2>
        <ul>
          <li><strong>Start-up:</strong> a VM boots an entire operating system; a container just starts a process — typically under a second.</li>
          <li><strong>Size:</strong> a VM image carries a full guest OS (gigabytes); a container image carries only the app and its libraries (megabytes).</li>
          <li><strong>Density:</strong> dozens of VMs per server is normal; hundreds of containers on the same hardware is unremarkable.</li>
        </ul>
        <h2 id="windows">Where Windows fits</h2>
        <p>Linux containers need a Linux kernel. On a Windows machine that means a Linux environment underneath — WSL 2 or Docker Desktop&rsquo;s VM provides it. Windows containers do exist (for Windows workloads), but the Linux ecosystem is where Docker tooling, images and tutorials concentrate.</p>
        <p>In production the two usually combine: cloud servers are often VMs, and Docker (or Kubernetes) runs containers on top of them. They solve different layers, not competing ones.</p>
        <h2 id="comparison">A concrete comparison</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Aspect</th><th>VM</th><th>Container</th></tr></thead>
          <tbody>
            <tr><td>Boot time</td><td>10s–60s</td><td>Under 1s — it is a process</td></tr>
            <tr><td>Memory footprint</td><td>GBs (full guest OS)</td><td>MBs (app + dependencies)</td></tr>
            <tr><td>Density on one server</td><td>Tens</td><td>Hundreds</td></tr>
            <tr><td>Image size</td><td>GBs</td><td>MBs to a few hundred MBs</td></tr>
            <tr><td>Isolation strength</td><td>Very strong (separate kernel)</td><td>Strong, shared kernel</td></tr>
            <tr><td>OS flexibility</td><td>Any guest OS</td><td>Linux images on a Linux kernel</td></tr>
          </tbody>
        </table></div>
        <h2 id="vocabulary">Vocabulary that sticks</h2>
        <ul>
          <li><strong>Image</strong> — a read-only template built from layers; like a snapshot of a tuned machine, shared efficiently.</li>
          <li><strong>Container</strong> — a running instance of an image; like the booted machine, minus the kernel.</li>
          <li><strong>Engine</strong> — the daemon that builds and runs containers on a host.</li>
          <li><strong>Registry</strong> — a repository for images you push to and pull from (Docker Hub, GHCR, or a private one).</li>
        </ul>
        <h2 id="practice">Practice</h2>
        <ul>
          <li>Time a VM boot on your machine (or recall one), then time <code>docker run --rm hello-world</code>. Note the orders of magnitude apart.</li>
          <li>Compare kernels: run <code>uname -a</code> on the host and inside a container with <code>docker run --rm alpine uname -a</code> — same kernel version, different userland.</li>
        </ul>`,
    },
  };
  const page = pages[slug];
  const idx = ORIENTATION_ORDER.indexOf(slug);
  const tocLinks = page.toc.map(([id, label]) => `<a href="#" data-scroll-to="${id}">${label}</a>`).join('');
  const prev = idx > 0
    ? { href: `#/courses/docker/00-orientation/${ORIENTATION_ORDER[idx - 1]}`, label: ORIENTATION_LABELS[ORIENTATION_ORDER[idx - 1]], kicker: '← Previous' }
    : { href: '#/courses/docker', label: 'Docker Course Outline', kicker: '← Previous' };
  const next = idx < ORIENTATION_ORDER.length - 1
    ? { href: `#/courses/docker/00-orientation/${ORIENTATION_ORDER[idx + 1]}`, label: ORIENTATION_LABELS[ORIENTATION_ORDER[idx + 1]], kicker: 'Next →' }
    : { href: dc.playlist, label: 'Episode 01: Introduction to Docker', kicker: 'Next · YouTube ↗', external: true };
  return `
  <div class="article-shell">
    <aside class="article-side" aria-label="Docker for Engineers course navigation">
      <h2 class="side-title">Docker for Engineers</h2>
      ${statusBadge(dc)}
      <p class="side-group-label">Orientation</p>
      <nav class="side-links">
        ${ORIENTATION_ORDER.map((s) => `<a class="side-link${s === slug ? ' active' : ''}" href="#/courses/docker/00-orientation/${s}"${s === slug ? ' aria-current="page"' : ''}>${ORIENTATION_LABELS[s]}</a>`).join('')}
      </nav>
      <p class="side-group-label">Episodes</p>
      <nav class="side-links">
        ${dc.lessons.map((l, i) => `<a class="side-link side-episode${i < avail ? '' : ' planned'}" href="#/courses/docker"><span class="side-ep-no">${pad(i + 1)}</span><span>${escapeHTML(l)}</span><span class="side-ep-state">${i < avail ? 'Available' : 'Planned'}</span></a>`).join('')}
      </nav>
      <div class="side-external">
        <a href="#/courses/docker">← Course Outline</a>
        <a href="${dc.playlist}" target="_blank" rel="noopener noreferrer">YouTube Playlist ↗</a>
        <a href="${dc.repo}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
      </div>
    </aside>

    <article class="article-main">
      <div class="article-topbar">
        <span class="article-crumb">Docker · Orientation</span>
        <button type="button" class="copy-md-btn" id="copy-md-btn">⧉ Copy Markdown</button>
      </div>
      <details class="article-toc-mobile">
        <summary>On this page</summary>
        <nav aria-label="On this page">${tocLinks}</nav>
      </details>
      <div class="article-body" id="docker-article">
        ${page.body}
      </div>

      <div class="article-cta">
        <div>
          <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"></span>Keep learning</p>
          <h2>Watch it, build it, ship it.</h2>
          <p>Follow the full Docker for Engineers playlist on YouTube and grab the code from GitHub.</p>
        </div>
        <div class="cta-actions">
          <a class="btn" href="${dc.playlist}" target="_blank" rel="noopener noreferrer">Watch playlist ↗</a>
          <a class="text-link" href="${dc.repo}" target="_blank" rel="noopener noreferrer">Get the code <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <nav class="article-nav" aria-label="Lesson navigation">
        <a class="article-nav-card" href="${prev.href}"><span>${prev.kicker}</span><strong>${prev.label}</strong></a>
        <a class="article-nav-card next" href="${next.href}"${next.external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span>${next.kicker}</span><strong>${next.label}</strong></a>
      </nav>
    </article>

    <aside class="article-toc" aria-label="On this page">
      <p class="toc-title">On this page</p>
      <nav>${tocLinks}</nav>
    </aside>
  </div>`;
}

/* Generated roadmap article for every non-Docker course */
function courseRoadmapArticle(c) {
  const avail = availableCount(c);
  const isAvail = c.status === 'available';
  const partNames = ['Part 1: Foundations', 'Part 2: Core Skills', 'Part 3: Hands-On Projects', 'Part 4: Production & Next Steps'];
  const chunks = [c.lessons.slice(0, 2), c.lessons.slice(2, 4), c.lessons.slice(4, 6), c.lessons.slice(6)].filter((g) => g.length);
  const toc = [['prerequisites', 'Prerequisites']];
  chunks.forEach((g, pi) => {
    toc.push([`part-${pi + 1}`, partNames[pi]]);
    g.forEach((lesson) => {
      const n = c.lessons.indexOf(lesson) + 1;
      toc.push([`lesson-${n}`, `${n}. ${lesson}`]);
    });
  });
  toc.push(['project', 'The course project'], ['outcomes', 'Final learning outcomes']);
  const tocLinks = toc.map(([id, label]) => `<a href="#" data-scroll-to="${id}">${escapeHTML(label)}</a>`).join('');
  const lessonState = (i) => (isAvail ? (i < avail ? 'Available' : 'Planned') : 'Private');
  let body = `
        <h1 id="overview">${escapeHTML(c.title)}: Complete Learning Roadmap</h1>
        <p class="article-lead">A structured roadmap for the Systems That Ship <em>${escapeHTML(c.title)}</em> course. ${escapeHTML(c.description)} This page shows exactly how the course is sequenced — what to learn first, how each topic builds on the last, and the project you will build along the way.</p>
        <h2 id="prerequisites">Prerequisites</h2>
        <ul>
          <li>Comfortable with the terminal — creating folders, moving between directories and running commands.</li>
          <li>${escapeHTML(c.prereq || `Basic familiarity with ${c.category.toLowerCase()} concepts helps, but every lesson builds up from the ground.` )}</li>
          <li>A machine you can build and run things on — most lessons need only a laptop and an internet connection.</li>
          <li>Follow the lessons in order: each one builds on the previous, so the sequence matters more than speed.</li>
        </ul>`;
  chunks.forEach((group, pi) => {
    body += `
        <hr>
        <h2 id="part-${pi + 1}">${partNames[pi]}</h2>`;
    group.forEach((lesson) => {
      const n = c.lessons.indexOf(lesson) + 1;
      body += `
        <h3 id="lesson-${n}">${n}. ${escapeHTML(lesson)}</h3>
        <p>This lesson works through ${escapeHTML(lesson.charAt(0).toLowerCase() + lesson.slice(1))} step by step — the core concepts first, then a hands-on exercise you can reproduce locally. By the end you will know how it fits into the wider workflow and which mistakes to avoid.</p>
        <ul>
          <li>Core concepts and the vocabulary you need</li>
          <li>A hands-on lab built around a realistic example</li>
          <li>Common pitfalls, debugging tips and best practices</li>
        </ul>`;
    });
  });
  const projectText = c.project || `a complete ${c.title} implementation you can run, extend and show`;
  body += `
        <hr>
        <h2 id="project">The course project</h2>
        <p>Everything in this course builds toward one project: ${escapeHTML(projectText)}. Each lesson adds one working piece, so by the final lesson the pieces assemble into something you can actually run — and keep extending after the course ends.</p>
        <div class="article-code">
          <div class="article-code-head"><span>Final project</span><button type="button" class="code-copy">Copy code</button></div>
          <pre><code># built lesson by lesson, end state:
# ${escapeHTML(projectText)}</code></pre>
        </div>
        <h2 id="outcomes">Final learning outcomes</h2>
        <ul>
          ${c.lessons.slice(0, 6).map((l) => `<li>Hands-on experience with ${escapeHTML(l.charAt(0).toLowerCase() + l.slice(1))}</li>`).join('')}
          <li>A runnable project you can extend further and show in your portfolio</li>
        </ul>`;
  const next = c.playlist
    ? { href: c.playlist, label: 'Episode 01 on YouTube', kicker: 'Next · YouTube ↗', external: true }
    : { href: '#/courses', label: 'Browse All Courses', kicker: 'Next →' };
  return `
  <div class="article-shell">
    <aside class="article-side" aria-label="${escapeHTML(c.title)} course navigation">
      <h2 class="side-title">${escapeHTML(c.title)}</h2>
      ${statusBadge(c)}
      <p class="side-group-label">Orientation</p>
      <nav class="side-links">
        <a class="side-link active" href="#/courses/${c.id}/00-orientation/00-roadmap" aria-current="page">Roadmap</a>
      </nav>
      <p class="side-group-label">Course Outline</p>
      <nav class="side-links">
        ${c.lessons.map((l, i) => `<a class="side-link side-episode${isAvail && i >= avail ? ' planned' : ''}" href="#/courses/${c.id}"><span class="side-ep-no">${pad(i + 1)}</span><span>${escapeHTML(l)}</span><span class="side-ep-state">${lessonState(i)}</span></a>`).join('')}
      </nav>
      <div class="side-external">
        <a href="#/courses/${c.id}">← Course Outline</a>
        ${c.playlist ? `<a href="${c.playlist}" target="_blank" rel="noopener noreferrer">YouTube Playlist ↗</a>` : `<a href="${YT}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>`}
        <a href="${c.repo || GH}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </aside>

    <article class="article-main">
      <div class="article-topbar">
        <span class="article-crumb">${escapeHTML(c.category)} · Orientation</span>
        <button type="button" class="copy-md-btn" id="copy-md-btn">⧉ Copy Markdown</button>
      </div>
      <details class="article-toc-mobile">
        <summary>On this page</summary>
        <nav aria-label="On this page">${tocLinks}</nav>
      </details>
      <div class="article-body" id="docker-article">
        ${body}
      </div>

      <div class="article-cta">
        <div>
          <p class="eyebrow"><span class="eyebrow-mark" aria-hidden="true"></span>Keep learning</p>
          <h2>Watch it, build it, ship it.</h2>
          <p>Follow the hands-on walkthroughs on YouTube and grab the code from GitHub.</p>
        </div>
        <div class="cta-actions">
          ${c.playlist ? `<a class="btn" href="${c.playlist}" target="_blank" rel="noopener noreferrer">Watch playlist ↗</a>` : btn('Browse courses →', 'courses')}
          <a class="text-link" href="${c.repo || GH}" target="_blank" rel="noopener noreferrer">Get the code <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <nav class="article-nav" aria-label="Lesson navigation">
        <a class="article-nav-card" href="#/courses/${c.id}"><span>← Previous</span><strong>${escapeHTML(c.title)} Outline</strong></a>
        <a class="article-nav-card next" href="${next.href}"${next.external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span>${next.kicker}</span><strong>${next.label}</strong></a>
      </nav>
    </article>

    <aside class="article-toc" aria-label="On this page">
      <p class="toc-title">On this page</p>
      <nav>${tocLinks}</nav>
    </aside>
  </div>`;
}

function copyText(text, btn) {
  const done = () => {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = 'Copied ✓';
    setTimeout(() => { btn.textContent = old; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch { /* clipboard unavailable */ }
  ta.remove();
  done();
}
function initArticle() {
  document.querySelectorAll('[data-scroll-to]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(a.dataset.scrollTo);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.querySelectorAll('.code-copy').forEach((btn) => btn.addEventListener('click', () => {
    const code = btn.closest('.article-code')?.querySelector('code');
    if (code) copyText(code.innerText, btn);
  }));
  const copyBtn = document.getElementById('copy-md-btn');
  if (copyBtn) copyBtn.addEventListener('click', () => {
    const body = document.getElementById('docker-article');
    if (!body) return;
    const lines = [];
    body.querySelectorAll(':scope > h1, :scope > h2, :scope > h3, :scope > p, :scope > ul, :scope > .article-code').forEach((el) => {
      if (el.tagName === 'H1') lines.push(`# ${el.innerText.trim()}\n`);
      else if (el.tagName === 'H2') lines.push(`## ${el.innerText.trim()}\n`);
      else if (el.tagName === 'H3') lines.push(`### ${el.innerText.trim()}\n`);
      else if (el.tagName === 'P') lines.push(`${el.innerText.trim()}\n`);
      else if (el.tagName === 'UL') lines.push([...el.querySelectorAll('li')].map((li) => `- ${li.innerText.trim()}`).join('\n') + '\n');
      else if (el.classList.contains('article-code')) lines.push('```\n' + el.querySelector('code').innerText.trim() + '\n```\n');
    });
    copyText(lines.join('\n'), copyBtn);
  });
}

/* ---------- Roadmap ---------- */
function roadmap() {
  return `
  <div class="wrap">
    <section class="content-hero">
      ${eyebrow('Your learning roadmap')}
      <h1>From infrastructure<br>to <span>intelligent systems.</span></h1>
      <p class="content-intro">A useful sequence of hands-on skills, starting with fundamentals and expanding into platform and AI engineering.</p>
      <div class="hero-actions">${btn('Explore all courses →', 'courses')}</div>
    </section>
    <div class="stages">${STAGES.map(([no, t, topics, p], i) => `
      <article><span class="stage-number">${no}</span><div><h3>${t}</h3><span class="stage-topics">${topics}</span><p>${p}</p></div><span class="stage-arrow" aria-hidden="true">→</span></article>`).join('')}
    </div>
    <div class="two-col">
      <h2>How each stage <span>builds.</span></h2>
      <div class="body-copy">
        <p><strong style="color:#fff">Kubernetes → Docker &amp; Cloud-Native → Argo CD &amp; GitOps → Platform Engineering → AI Agents.</strong></p>
        <p>Each stage assumes the previous one works. You will deploy real workloads, break them on purpose, automate the fix with GitOps and Terraform, then wrap it in a platform developers actually enjoy using — before wiring in AI agents with proper evaluation and safeguards.</p>
      </div>
    </div>
  </div>`;
}

/* ---------- About ---------- */
function about() {
  return `
  <div class="wrap">
    <section class="content-hero" style="max-width:none">
      <div class="about-hero-grid">
        <div>
          ${eyebrow('About Systems That Ship')}
          <h1>Built to <span>understand,</span> build &amp; ship.</h1>
          <p class="content-intro">I&rsquo;m Amit — a Cloud, Infrastructure and Platform Engineering leader sharing hands-on labs, architecture patterns and troubleshooting exercises that connect engineering fundamentals with real-world implementation.</p>
          <div class="social-row">
            <a href="${YT}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
            <a href="${GH}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="${LI}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <div class="profile-card">
          <span class="profile-label">ENGINEER PROFILE</span>
          <h2>Amit</h2>
          <p>Cloud-Native &amp; Platform Engineering — from Kubernetes to AI.</p>
          <div class="profile-facts">
            <div><span>FOCUS</span><strong>Kubernetes · GitOps · Platforms · AI Agents</strong></div>
            <div><span>WORKSPACE</span><strong>Systems That Ship</strong></div>
            <div><span>APPROACH</span><strong>Understand → Build → Test failure → Automate → Document</strong></div>
          </div>
        </div>
      </div>
    </section>
    <section class="pillars">
      <article><span>01</span><h3>Start with architecture</h3><p>Understand the problem and how the pieces fit together before touching a tool.</p></article>
      <article><span>02</span><h3>Build &amp; break it</h3><p>Ship a working implementation, then test failure scenarios and troubleshoot for real.</p></article>
      <article><span>03</span><h3>Automate &amp; document</h3><p>Automate repeatable workflows and write it up so others can reproduce the outcome.</p></article>
    </section>
    <section class="cta-band">
      <div>${eyebrow('Open engineering workspace')}<h2>Engineering beyond the demo.</h2><p>Hands-on projects, manifests, scripts and lessons learned — on GitHub.</p></div>
      <div class="cta-actions">${btnGhost('Explore GitHub', GH)}${btn('Browse courses →', 'courses')}</div>
    </section>
  </div>`;
}

/* ---------- Contact ---------- */
function contact() {
  return `
  <div class="wrap">
    <section class="content-hero">
      ${eyebrow('Stay connected')}
      <h1>Let&rsquo;s build <span>better systems.</span></h1>
      <p class="content-intro">Find practical walkthroughs, projects and updates through the channels below.</p>
    </section>
    <div class="contact-grid" style="padding-top:44px">
      <a class="course-card contact-card" href="${YT}" target="_blank" rel="noopener noreferrer">
        <div class="card-top"><span class="card-index">YT</span><span class="card-arrow" aria-hidden="true">↗</span></div>
        <div class="card-copy"><span class="card-label">Video walkthroughs</span><h3>YouTube</h3><p>Hands-on labs and project videos on the Systems That Ship channel.</p></div>
        <div class="card-foot"><span class="card-link-label">@SystemsThatShip</span></div>
      </a>
      <a class="course-card contact-card" href="${GH}" target="_blank" rel="noopener noreferrer">
        <div class="card-top"><span class="card-index">GH</span><span class="card-arrow" aria-hidden="true">↗</span></div>
        <div class="card-copy"><span class="card-label">Code &amp; projects</span><h3>GitHub</h3><p>Manifests, scripts, architecture notes and end-to-end project walkthroughs.</p></div>
        <div class="card-foot"><span class="card-link-label">github.com/systemsthatship</span></div>
      </a>
      <a class="course-card contact-card" href="${LI}" target="_blank" rel="noopener noreferrer">
        <div class="card-top"><span class="card-index">IN</span><span class="card-arrow" aria-hidden="true">↗</span></div>
        <div class="card-copy"><span class="card-label">Connect professionally</span><h3>LinkedIn</h3><p>Updates on cloud-native, platform engineering and AI agent work.</p></div>
        <div class="card-foot"><span class="card-link-label">Amit Kumar</span></div>
      </a>
    </div>
  </div>`;
}

function notFound() {
  return `<div class="wrap notfound"><h1>Page not found</h1><p>That path doesn&rsquo;t exist.</p>${btn('Back home →', '')}</div>`;
}

/* ---------- Router ---------- */
function route() {
  const path = (location.hash || '#/').replace(/^#/, '').split('?')[0].replace(/\/$/, '') || '/';
  const parts = path.split('/').filter(Boolean);
  const current = parts[0] === 'courses' && parts[1] ? courses.find((c) => c.id === parts[1]) : null;
  const orientationSlug = parts[0] === 'courses' && parts[2] === '00-orientation' ? parts[3] : null;
  const isDockerRoadmap = orientationSlug === '00-roadmap' && !!current && current.id === 'docker';
  const isCourseRoadmap = orientationSlug === '00-roadmap' && !!current && current.id !== 'docker';
  const isDockerOrientation = !!orientationSlug && ORIENTATION_ORDER.includes(orientationSlug);
  const orientationMeta = {
    '01-introduction': ['Introduction: Why Docker', 'Why Docker exists: packaging your app with its environment so it runs the same everywhere — no more "works on my machine".'],
    '02-installing-docker': ['Installing Docker', 'Install Docker on Windows (WSL 2 + Docker Desktop), Linux and macOS, verify with hello-world, and fix common first-run problems.'],
    '03-docker-vs-vms': ['Docker vs VMs', 'Containers vs virtual machines: the kernel-level difference that explains boot time, size, density and isolation.'],
  };

  if (isDockerRoadmap) app.innerHTML = dockerRoadmapArticle();
  else if (isCourseRoadmap) app.innerHTML = courseRoadmapArticle(current);
  else if (isDockerOrientation) app.innerHTML = orientationArticlePage(orientationSlug);
  else if (path === '/') app.innerHTML = home();
  else if (path === '/courses') app.innerHTML = coursesPage();
  else if (parts[0] === 'courses' && current) app.innerHTML = detail(current);
  else if (path === '/roadmap') app.innerHTML = roadmap();
  else if (path === '/about') app.innerHTML = about();
  else if (path === '/contact') app.innerHTML = contact();
  else app.innerHTML = notFound();

  const activePath = parts[0] ? '/' + parts[0] : '/';
  document.querySelectorAll('.top-nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href').slice(1) === activePath);
  });
  document.getElementById('nav-links').classList.remove('open');
  document.getElementById('menu-btn').setAttribute('aria-expanded', 'false');

  /* Per-page title + description (hash routing otherwise leaves them static) */
  const brand = 'Systems That Ship';
  const pageMeta = path === '/' ? ['From Kubernetes to AI', 'Practical, project-led learning from Kubernetes and cloud-native platforms to GitOps, platform engineering and AI.']
    : path === '/courses' ? ['Courses', 'Browse Systems That Ship course outlines: Docker, Kubernetes, GitOps, cloud, platform engineering and AI agents.']
    : orientationMeta[orientationSlug] ? orientationMeta[orientationSlug]
    : isDockerRoadmap ? ['Docker for Engineers: Course Roadmap', 'The complete Docker for Engineers learning roadmap — from your first container to Docker Compose, with episodes, prerequisites and learning outcomes.']
    : isCourseRoadmap ? [`${current.title}: Course Roadmap`, `${current.description} Full course roadmap with prerequisites, sequenced lessons and final project.`]
    : current ? [`${current.title}`, `${current.description} ${current.lessons.length} topics, hands-on and production-minded.`]
    : path === '/roadmap' ? ['Roadmap', 'The Systems That Ship learning roadmap: foundations, automated delivery, then intelligent AI systems.']
    : path === '/about' ? ['About', 'About Systems That Ship and Amit — cloud-native and platform engineering, from Kubernetes to AI.']
    : path === '/contact' ? ['Contact', 'Connect with Systems That Ship on YouTube, GitHub and LinkedIn.']
    : ['Page not found', 'That path does not exist on Systems That Ship.'];
  document.title = `${pageMeta[0]} — ${brand}`;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', pageMeta[1]);

  if (path === '/courses') initializeCatalog();
  if (isDockerRoadmap || isDockerOrientation || isCourseRoadmap) initArticle();
  if (current && !isDockerRoadmap && !isDockerOrientation && !isCourseRoadmap) attachProgress(current.id);

  /* Scroll reveal */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  window.scrollTo(0, 0);
}

/* ---------- Quick search modal (Ctrl/⌘ K) ---------- */
const modal = document.getElementById('search-modal');
const quick = document.getElementById('quick-search');
const quickResults = document.getElementById('quick-results');
let restoreFocus = null;

function closeSearch() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (restoreFocus) restoreFocus.focus();
}
function updateQuick() {
  const query = quick.value.toLowerCase().trim();
  const matches = courses.filter((c) => [c.title, c.category, c.description, ...c.lessons].join(' ').toLowerCase().includes(query)).slice(0, 7);
  quickResults.innerHTML = matches.length
    ? matches.map((c) => `<a class="quick-item" href="#/courses/${c.id}"><span aria-hidden="true">${c.icon}</span><span>${escapeHTML(c.title)}<small>${escapeHTML(c.category)} · ${escapeHTML(c.level)}</small></span></a>`).join('')
    : '<p class="empty">No matching courses.</p>';
  quickResults.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeSearch));
}
function openSearch() {
  restoreFocus = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  quick.value = '';
  updateQuick();
  quick.focus();
}
document.getElementById('search-trigger').addEventListener('click', openSearch);
document.getElementById('close-search').addEventListener('click', closeSearch);
modal.querySelector('[data-close]').addEventListener('click', closeSearch);
quick.addEventListener('input', updateQuick);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeSearch();
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); modal.hidden ? openSearch() : closeSearch(); }
  /* Keep Tab focus inside the open search dialog */
  if (e.key === 'Tab' && !modal.hidden) {
    const focusable = [...modal.querySelectorAll('button, input, a[href]')].filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* Skip link: move focus without changing the hash (the router would 404 on #app) */
document.querySelector('.skip-link').addEventListener('click', (e) => {
  e.preventDefault();
  const main = document.getElementById('app');
  main.focus();
  window.scrollTo(0, 0);
});

/* ---------- Mobile menu + init ---------- */
document.getElementById('menu-btn').addEventListener('click', () => {
  const open = document.getElementById('nav-links').classList.toggle('open');
  document.getElementById('menu-btn').setAttribute('aria-expanded', String(open));
});
document.getElementById('year').textContent = new Date().getFullYear();
window.addEventListener('hashchange', route);
route();
