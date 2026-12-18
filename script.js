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
  { id: 'langchain', title: 'LangChain & LLM Apps', icon: '🦜', category: 'AI', level: 'Advanced', prereq: 'Intermediate Python and familiarity with LLM APIs.', project: 'a document question-answering assistant built with LangChain and RAG', description: 'Build LLM-powered applications with models, prompts, tools, retrieval and agents using LangChain.', lessons: ['Intro to Agentic AI', 'Intro to LangChain', 'Model Configuration', 'Prompt Engineering', 'Structured Output', 'Tools', 'What is RAG', 'RAG Implementation', 'LangChain Agent', 'Middleware', 'Guardrails', 'Memory', 'Runtime', 'Context Engineering', 'MCP Overview', 'MCP Tools', 'MCP Connections', 'MCP Auth'] },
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
            const lesHref = (allCourseLessons(c).find((x) => x.title === l || slugify(x.title) === slugify(l)) || {}).href;
            const titleHtml = lesHref ? `<a class="lesson-link" href="${lesHref}">${escapeHTML(l)}</a>` : escapeHTML(l);
            return `
            <div class="lesson${planned ? ' planned' : ''}"><label><input type="checkbox" data-index="${i}" ${planned ? 'disabled' : saved.includes(i) ? 'checked' : ''}><span>${pad(i + 1)} · ${titleHtml}</span>${planned ? '<span class="lesson-status">Planned</span>' : ''}</label></div>`;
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
      ${sidebarSections(dc, '#/courses/docker/00-orientation/00-roadmap')}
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
      ${sidebarSections(dc, '#/courses/docker/00-orientation/' + slug)}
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
  const partSections = courseSections(c).slice(1);
  const partNames = partSections.map((s) => s.name);
  const chunks = partSections.map((s) => s.lessons.map((l) => l.title)).filter((g) => g.length);
  const manyLessons = allCourseLessons(c).length > 12;
  const toc = [['prerequisites', 'Prerequisites']];
  chunks.forEach((g, pi) => {
    toc.push([`part-${pi + 1}`, partNames[pi]]);
    if (!manyLessons) g.forEach((lesson) => {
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
        <h2 id="part-${pi + 1}">${escapeHTML(partNames[pi])}</h2>`;
    if (manyLessons) {
      body += `<ul>${partSections[pi].lessons.map((l) => `<li><a class="lesson-link" href="${l.href}">${escapeHTML(l.title)}</a></li>`).join('')}</ul>`;
      return;
    }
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
  const firstChild = allCourseLessons(c).find((l) => !l.href.endsWith('00-roadmap'));
  const next = firstChild
    ? { href: firstChild.href, label: firstChild.title, kicker: 'Next →' }
    : { href: '#/courses', label: 'Browse All Courses', kicker: 'Next →' };
  return `
  <div class="article-shell">
    <aside class="article-side" aria-label="${escapeHTML(c.title)} course navigation">
      <h2 class="side-title">${escapeHTML(c.title)}</h2>
      ${statusBadge(c)}
      ${sidebarSections(c, '#/courses/' + c.id + '/00-orientation/00-roadmap')}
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

/* ---------- Child lesson pages (sections per course) ---------- */
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function courseSections(c) {
  const L = c.lessons;
  const state = (i) => (c.status === 'available' ? (i < availableCount(c) ? 'Available' : 'Planned') : 'Private');
  const ep = (i, sec) => ({ slug: `${pad(i + 1)}-${slugify(L[i])}`, title: L[i], href: `#/courses/${c.id}/${sec}/${pad(i + 1)}-${slugify(L[i])}`, no: pad(i + 1), state: state(i) });
  const roadmap = { slug: '00-roadmap', title: 'Roadmap', href: `#/courses/${c.id}/00-orientation/00-roadmap` };
  if (c.id === 'docker') {
    const cat = (window.SITE_CATALOG || {})[c.id];
    const catSections = cat ? cat.filter((s) => s.slug !== '00-orientation').map((s) => ({
      slug: s.slug, name: s.title,
      lessons: s.lessons.map((l) => ({ slug: l.slug, title: l.title, href: `#/courses/docker/${s.slug}/${l.slug}`, no: l.no, state: 'Available' })),
    })) : null;
    return [
      { slug: '00-orientation', name: 'Orientation', lessons: [
        roadmap,
        { slug: '01-introduction', title: 'Introduction: Why Docker', href: '#/courses/docker/00-orientation/01-introduction' },
        { slug: '02-installing-docker', title: 'Installing Docker', href: '#/courses/docker/00-orientation/02-installing-docker' },
        { slug: '03-docker-vs-vms', title: 'Docker vs VMs', href: '#/courses/docker/00-orientation/03-docker-vs-vms' },
      ] },
      ...(catSections && catSections.length ? catSections : [
        { slug: '01-foundations', name: 'Foundations', lessons: [ep(0, '01-foundations'), ep(1, '01-foundations')] },
        { slug: '02-building-images', name: 'Building Images', lessons: [ep(2, '02-building-images')] },
        { slug: '03-data-and-networking', name: 'Data & Networking', lessons: [ep(3, '03-data-and-networking'), ep(4, '03-data-and-networking')] },
        { slug: '04-compose-projects', name: 'Compose & Projects', lessons: [ep(5, '04-compose-projects'), ep(6, '04-compose-projects'), ep(7, '04-compose-projects')] },
      ]),
    ];
  }
  if (c.id === 'langchain') {
    const lc = (i, sec, slug) => ({ slug, title: L[i], href: `#/courses/langchain/${sec}/${slug}`, no: pad(i + 1), state: 'Private' });
    return [
      { slug: '00-orientation', name: 'Orientation', lessons: [roadmap] },
      { slug: '01-foundations', name: 'Stage 1: Foundations', lessons: [lc(0, '01-foundations', '01-intro-to-agentic-ai'), lc(1, '01-foundations', '02-intro-to-langchain'), lc(2, '01-foundations', '03-model-configuration')] },
      { slug: '02-build-with-llms', name: 'Stage 2: Build with LLMs', lessons: [lc(3, '02-build-with-llms', '04-prompt-engineering'), lc(4, '02-build-with-llms', '05-structured-output'), lc(5, '02-build-with-llms', '06-tools')] },
      { slug: '03-knowledge-rag', name: 'Stage 3: Knowledge (RAG)', lessons: [lc(6, '03-knowledge-rag', '07-what-is-rag'), lc(7, '03-knowledge-rag', '08-rag-implementation')] },
      { slug: '04-production-agents', name: 'Stage 4: Production Agents', lessons: [lc(8, '04-production-agents', '09-langchain-agent'), lc(9, '04-production-agents', '10-middleware'), lc(10, '04-production-agents', '11-guardrails'), lc(11, '04-production-agents', '12-memory'), lc(12, '04-production-agents', '13-runtime')] },
      { slug: '05-context-integrations', name: 'Stage 5: Agent Context & Integrations', lessons: [lc(13, '05-context-integrations', '14-context-engineering'), lc(14, '05-context-integrations', '15-mcp-overview'), lc(15, '05-context-integrations', '16-mcp-tools'), lc(16, '05-context-integrations', '17-mcp-connections'), lc(17, '05-context-integrations', '18-mcp-auth')] },
    ];
  }
  const catGeneric = (window.SITE_CATALOG || {})[c.id];
  if (catGeneric && catGeneric.length) {
    return [
      { slug: '00-orientation', name: 'Orientation', lessons: [roadmap] },
      ...catGeneric.map((s) => ({
        slug: s.slug, name: s.title,
        lessons: s.lessons.map((l) => ({ slug: l.slug, title: l.title, href: `#/courses/${c.id}/${s.slug}/${l.slug}`, no: l.no, state: 'Private' })),
      })),
    ];
  }
  const generic = [
    { slug: '00-orientation', name: 'Orientation', lessons: [roadmap] },
    { slug: '01-foundations', name: 'Foundations', lessons: L.slice(0, 3).map((_, i) => ep(i, '01-foundations')) },
    { slug: '02-core-skills', name: 'Core Skills', lessons: L.slice(3, 6).map((_, j) => ep(j + 3, '02-core-skills')) },
  ];
  if (L.length > 6) generic.push({ slug: '03-projects-production', name: 'Projects & Production', lessons: L.slice(6).map((_, j) => ep(j + 6, '03-projects-production')) });
  return generic;
}
function sidebarSections(course, activeHref) {
  return courseSections(course).map((sec) => `
      <p class="side-group-label">${escapeHTML(sec.name)}</p>
      <nav class="side-links">
        ${sec.lessons.map((l) => `<a class="side-link side-episode${l.state === 'Planned' ? ' planned' : ''}${l.href === activeHref ? ' active' : ''}" href="${l.href}"${l.href === activeHref ? ' aria-current="page"' : ''}>${l.no ? `<span class="side-ep-no">${l.no}</span>` : ''}<span>${escapeHTML(l.title)}</span>${l.state ? `<span class="side-ep-state">${l.state}</span>` : ''}</a>`).join('')}
      </nav>`).join('');
}
function allCourseLessons(course) {
  return courseSections(course).flatMap((s) => s.lessons);
}

/* Hand-authored lesson content for LangChain & LLM Apps (original writing) */
const LANGCHAIN_LESSONS = {
  '01-intro-to-agentic-ai': {
    lead: "An agentic system is an LLM that can act in a loop: look at its context, decide what to do next, call a tool, read the result, and repeat until the task is done. This lesson separates real agents from ordinary chatbots — and shows when each is the right tool.",
    concepts: [
      "A chatbot answers; an <strong>agent</strong> pursues a goal through several steps, choosing actions as results come back.",
      "Core components: the <strong>model</strong> (decision-maker), <strong>tools</strong> (hands), <strong>memory/context</strong> (state), and <strong>guardrails</strong> (limits).",
      "The loop is always: observe → think/decide → act (tool call) → observe the result → repeat or finish.",
      "Agents trade cost, latency and determinism for autonomy — use them when steps are unpredictable, not for fixed workflows.",
      "LangChain supplies the building blocks; LangGraph supplies the controlled, stateful graph an agent runs on.",
    ],
    practice: [
      "List three tasks you do weekly that need unpredictable multi-step work — those are agent candidates.",
      "On paper, write the observe–decide–act loop for one of them, including where it should stop.",
    ],
  },
  '02-intro-to-langchain': {
    lead: "LangChain is a framework for building applications on top of LLMs. It does not replace the model — it standardises the plumbing around it: models, prompts, parsers, tools, retrievers and agents, so you assemble rather than reinvent.",
    concepts: [
      "Chat models, prompts and output parsers are the core building blocks; chains compose them.",
      "The <code>|</code> pipe (LCEL) connects components into a runnable pipeline with streaming built in.",
      "Integrations live in partner/community packages — pick the package per provider, keep app code stable.",
      "LangChain for application logic; LangGraph when you need explicit state and control flow.",
    ],
    code: { title: 'Your first chain', code: 'pip install langchain langchain-openai\n\nfrom langchain.chat_models import init_chat_model\n\nmodel = init_chat_model("gpt-5-mini", model_provider="openai")\nresult = model.invoke("In one sentence: what is Docker?")\nprint(result.content)' },
    practice: [
      "Run the snippet above with your own API key, then swap the provider name — the calling code should not change.",
      "Pipe the model through a simple prompt template and print the raw message object, not just its content.",
    ],
  },
  '03-model-configuration': {
    lead: "Model configuration decides which model you call, with what parameters, and how results come back. Done well, swapping providers becomes a one-line change instead of a refactor.",
    concepts: [
      "Chat models return <strong>message objects</strong> (content, role, metadata) — not plain strings like legacy completion models.",
      "<code>init_chat_model()</code> creates a model from a provider + name pair, hiding vendorclient differences.",
      "Key parameters: <code>temperature</code> (randomness), <code>max_tokens</code>, timeout and retries — set them deliberately, not by default.",
      "API keys belong in environment variables, never in code.",
      "The same interface supports streaming, batching and async calls, so performance work does not rewrite your app.",
    ],
    code: { title: 'Configure once, call anywhere', code: '# .env\nOPENAI_API_KEY=sk-...\n\nfrom langchain.chat_models import init_chat_model\n\nmodel = init_chat_model(\n    "gpt-5-mini",\n    model_provider="openai",\n    temperature=0.2,\n)' },
    practice: [
      "Instantiate the same model with temperature 0 and 1.2 — compare how deterministic the answers feel.",
      "Change only the provider/model pair and run the identical invoke() call.",
    ],
  },
  '04-prompt-engineering': {
    lead: "Prompts are the interface between your application and the model. LangChain turns prompt strings into reusable, testable templates with named variables instead of fragile string concatenation.",
    concepts: [
      "<strong>System prompts</strong> set role and rules; <strong>human prompts</strong> carry the actual task and data.",
      "<code>ChatPromptTemplate</code> builds a list of messages from a template with <code>{variables}</code>.",
      "<code>MessagesPlaceholder</code> injects chat history where it belongs in the sequence.",
      "<strong>Few-shot examples</strong> (a few input/output pairs) teach format more reliably than instructions alone.",
      "Partial variables and composition let one template serve many contexts without copy-paste.",
    ],
    code: { title: 'A reusable chat template', code: 'from langchain_core.prompts import ChatPromptTemplate\n\nprompt = ChatPromptTemplate.from_messages([\n    ("system", "You are a concise tutor for {topic}."),\n    ("human", "Explain {concept} in two sentences."),\n])\n\nmessages = prompt.format_messages(topic="Docker", concept="containers")' },
    practice: [
      "Convert a prompt you use often into a ChatPromptTemplate with named variables.",
      "Add two few-shot examples and compare the output format before and after.",
    ],
  },
  '05-structured-output': {
    lead: "Free-text answers are hard to use in code. Structured output makes the model return exactly the fields your application needs — validated, typed and ready to consume.",
    concepts: [
      "Define the shape first with a Pydantic model: field names, types and descriptions.",
      "<code>model.with_structured_output(Schema)</code> binds the model to that schema (usually via tool/function calling under the hood).",
      "Validation errors become visible exceptions you can retry on — instead of silently bad parses.",
      "Give fields clear descriptions: the model uses them as instructions for what belongs in each field.",
    ],
    code: { title: 'Structured output with Pydantic', code: 'from pydantic import BaseModel, Field\n\nclass Recipe(BaseModel):\n    title: str\n    minutes: int = Field(description="Total cooking time")\n    vegetarian: bool\n\nstructured = model.with_structured_output(Recipe)\nresult = structured.invoke("Give me a 20-minute vegetarian pasta")' },
    practice: [
      "Define a schema for a domain you work in (tickets, invoices, notes) and extract it from one paragraph of text.",
      "Deliberately request something that cannot fit the schema and observe the failure mode.",
    ],
  },
  '06-tools': {
    lead: "Tools are how a model acts on the world: functions with a name, a description and a typed schema that the model can choose to call. This lesson covers defining tools and the calling loop around them.",
    concepts: [
      "A tool is a function plus metadata: <strong>name, description and argument schema</strong> — the description is effectively prompt text, so write it for the model.",
      "The <code>@tool</code> decorator turns any Python function into a LangChain tool automatically.",
      "<code>bind_tools()</code> advertises tools to the model; it decides when to call them and with what arguments.",
      "Tool results (including errors) are fed back to the model as messages — handle failures as data, not crashes.",
      "Keep tools least-privilege: give the model only the capabilities the task actually needs.",
    ],
    code: { title: 'Define a tool', code: 'from langchain_core.tools import tool\n\n@tool\ndef get_weather(city: str) -> str:\n    """Get the current weather for a city."""\n    return f"sunny in {city}"\n\nmodel_with_tools = model.bind_tools([get_weather])' },
    practice: [
      "Turn an existing helper function from your code into a tool with the @tool decorator.",
      "Ask a question that requires the tool and one that does not — compare the model\u2019s behaviour.",
    ],
  },
  '07-what-is-rag': {
    lead: "Retrieval-Augmented Generation grounds an LLM in your own documents. Instead of relying only on what the model memorised, the app retrieves relevant passages at question time and answers from them.",
    concepts: [
      "LLMs have cut-off dates and no access to your private data — RAG fixes both by supplying context per question.",
      "The pipeline: <strong>load → chunk → embed → store → retrieve → augment prompt → generate</strong>.",
      "Embeddings turn text into vectors so search matches meaning, not just keywords.",
      "Chunk size and how many passages you retrieve (top-k) are the two knobs that most affect answer quality.",
      "RAG reduces hallucination but does not eliminate it — citations and confidence checks still matter.",
    ],
    practice: [
      "Pick ten pages of your own notes and sketch the pipeline for questions over them.",
      "Write three questions whose answers exist only in those notes — your acceptance test for Lesson 08.",
    ],
  },
  '08-rag-implementation': {
    lead: "This lesson assembles a working RAG pipeline end to end: load documents, split them into chunks, embed and index them, retrieve the relevant ones per question, and answer with sources.",
    concepts: [
      "Loaders read PDFs, web pages, markdown and more into a common Document shape.",
      "Text splitters cut documents into overlapping chunks sized for retrieval, not reading.",
      "An embedding model + vector store (FAISS, Chroma) makes chunks searchable by meaning.",
      "A retriever returns the top-k most relevant chunks for a query.",
      "The final prompt includes those chunks explicitly — ask the model to answer from them and cite sources.",
    ],
    code: { title: 'RAG pipeline sketch', code: 'from langchain_community.document_loaders import TextLoader\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\n\nloader = TextLoader("notes.md")\ndocs = loader.load()\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000).split_documents(docs)\n# embed + index chunks -> vector store -> retriever -> QA prompt' },
    practice: [
      "Build the pipeline over your own notes from Lesson 07 and ask your three test questions.",
      "Change chunk_size and top-k; note which answers improve and which degrade.",
    ],
  },
  '09-langchain-agent': {
    lead: "A LangChain agent is a model plus tools plus a loop: the model inspects the goal, calls tools, reads results and iterates. This lesson builds that loop and the controls that keep it safe.",
    concepts: [
      "The agent decides the next action each iteration — you supply tools and a stopping condition, not a fixed script.",
      "Modern LangChain provides agent factories that wire model + tools + prompt into a runnable loop.",
      "Tool results and errors go back into the conversation as observations for the next decision.",
      "Always cap iterations/steps: an unbounded loop is a cost and reliability incident waiting to happen.",
    ],
    code: { title: 'Agent with tools', code: 'from langchain.agents import create_agent\n\nagent = create_agent(\n    model="gpt-5-mini",\n    tools=[get_weather],\n    system_prompt="You are a helpful assistant.",\n)\nresult = agent.invoke({"messages": [{"role": "user", "content": "Weather in Berlin?"}]})' },
    practice: [
      "Give your Lesson 06 tool to an agent and ask a two-step question that needs it twice.",
      "Feed the agent an impossible request and watch how it handles the error observation.",
    ],
  },
  '10-middleware': {
    lead: "Middleware wraps the moments around model and tool calls — before, after and around — so logging, retries, prompt changes and policy checks live in one reusable layer instead of scattered code.",
    concepts: [
      "Think of middleware as hooks: before the model runs, after tools return, around the whole call.",
      "Common jobs: logging inputs/outputs, caching equivalent calls, retrying transient failures, trimming history.",
      "Middleware can modify the request (extra instructions, retrieved context) before the model sees it.",
      "Keeping cross-cutting behaviour in middleware keeps your agent logic readable and testable.",
    ],
    practice: [
      "List three behaviours your app needs on every call (logging, limits, redaction) — those are middleware candidates.",
      "Sketch the hook order for a request lifecycle: request → model → tool → model → response.",
    ],
  },
  '11-guardrails': {
    lead: "Guardrails are the checks that keep an LLM feature inside its intended behaviour: validating inputs, constraining outputs, and stopping dangerous actions before they run.",
    concepts: [
      "Input guardrails: reject off-topic, abusive or injection-style prompts before they cost a model call.",
      "Output guardrails: schema validation, banned-content and PII checks on results before users see them.",
      "Action guardrails: tools that delete, send or pay require explicit approval or strict allow-lists.",
      "Defence in depth: combine prompt instructions, validation code and human review — no single layer is enough.",
    ],
    practice: [
      "Write five adversarial prompts for your own app idea and decide which guardrail should catch each.",
      "Add one human-approval gate to a destructive tool in your design and justify its placement.",
    ],
  },
  '12-memory': {
    lead: "Memory is how an app carries information across turns and sessions. LangChain separates short-term conversation history from long-term stored knowledge — and both have failure modes worth knowing.",
    concepts: [
      "Short-term memory is the message history sent with each call; it grows until the context window pushes back.",
      "Manage it: trim old turns, or summarise history into a state the model can keep using.",
      "Sessions are keyed (for example by thread/user id) so conversations do not leak into each other.",
      "Long-term memory (preferences, facts) belongs in a store you control — retrieved deliberately, not pasted wholesale.",
    ],
    practice: [
      "Run a ten-turn conversation and print your message list each turn — watch the growth.",
      "Implement a trimming rule (keep last N turns) and compare answers before and after.",
    ],
  },
  '13-runtime': {
    lead: "Runtime is everything about executing the app: configuration passed per call, streaming responses, limits, cancellation and observability. It is the difference between a demo loop and a service.",
    concepts: [
      "Per-call config carries thread/session ids, recursion/step limits and callbacks.",
      "Streaming surfaces tokens and intermediate tool events as they happen — essential for responsive UIs.",
      "Timeouts and cancellation stop runaway loops from becoming runaway bills.",
      "Callbacks/hooks are your observability points: log tokens, latency and tool calls per run.",
    ],
    practice: [
      "Stream a response and timestamp when the first token arrives versus the last.",
      "Set a low step limit on an agent task and observe the controlled failure.",
    ],
  },
  '14-context-engineering': {
    lead: "Context engineering is the discipline of deciding exactly what the model sees on every call: system prompt, history, retrieved passages, tool descriptions and state. Relevant context beats maximum context.",
    concepts: [
      "The model only knows what is in context — missing facts look exactly like wrong answers.",
      "More context is not better: irrelevant passages crowd out signal and inflate cost.",
      "Budget tokens deliberately across instructions, history, retrieval and tool results.",
      "Tool descriptions and schemas are context too — vague descriptions produce vague tool use.",
      "Evaluate context quality separately from the model: garbage in, gospel-sounding garbage out.",
    ],
    practice: [
      "Print the exact prompt your app sends for one request and audit every block in it.",
      "Remove one context block at a time and measure which removals actually hurt answer quality.",
    ],
  },
  '15-mcp-overview': {
    lead: "The Model Context Protocol (MCP) is an open standard for connecting AI hosts to tools and data through servers. Instead of bespoke integrations per app, you build one MCP server and any compliant client can use it.",
    concepts: [
      "Three roles: the <strong>host</strong> app (your AI assistant), <strong>clients</strong> inside it, and <strong>servers</strong> exposing capabilities.",
      "Servers offer three primitives: <strong>tools</strong> (actions), <strong>resources</strong> (readable data) and <strong>prompts</strong> (templates).",
      "Local servers often run over stdio; remote servers use HTTP transports.",
      "MCP replaces one-off glue code with a shared contract: discover capabilities, then call them uniformly.",
    ],
    practice: [
      "Sketch a server that exposes one tool from a system you already use.",
      "List which primitive (tool/resource/prompt) fits each capability in your sketch.",
    ],
  },
  '16-mcp-tools': {
    lead: "MCP tools are functions a server advertises with name, description and input schema. Clients list them, the model chooses one, and the server executes it — this lesson builds that contract cleanly.",
    concepts: [
      "Tool descriptions are instructions to an LLM — write them like API docs for a smart but literal reader.",
      "Input schemas (types, required fields) prevent malformed calls before your code runs.",
      "Results can be plain text or structured content; errors should be returned as readable results the model can react to.",
      "Mark read-only tools clearly, and keep destructive operations behind explicit names and confirmations.",
    ],
    practice: [
      "Write tool descriptions for your Lesson 15 sketch and read them as the model would.",
      "Call your tool with a missing required argument and design the error message it should receive.",
    ],
  },
  '17-mcp-connections': {
    lead: "Connections are the transport layer: how a client launches or reaches a server, keeps a session, and calls tools over it. Local stdio and remote HTTP behave differently — choose consciously.",
    concepts: [
      "Local servers: the client spawns the process and talks over stdio — simple, same-machine only.",
      "Remote servers: streamable HTTP (or SSE) endpoints reachable over the network, with headers for auth.",
      "Client configuration declares servers, commands/env or URLs, and is usually plain JSON.",
      "Lifecycle matters: connect, list capabilities, call, then close cleanly — sessions are stateful.",
      "Multiple servers can be connected at once; tool namespacing prevents collisions.",
    ],
    practice: [
      "Write the client config JSON for one local and one remote server (fake the remote URL).",
      "Decide for your Lesson 15 server: stdio or HTTP — justify by who runs it and where.",
    ],
  },
  '18-mcp-auth': {
    lead: "An MCP server is a capability endpoint, so it needs the same security discipline as any API: authentication, least-privilege scopes, and audit trails on every call.",
    concepts: [
      "Local stdio servers inherit your machine\u2019s trust boundary — still keep secrets out of tool arguments and logs.",
      "Remote servers should require authentication: API keys for simple cases, OAuth for user-delegated access.",
      "Scope tools narrowly: a read-only reporting server should never hold write credentials.",
      "Log every tool call (caller, tool, arguments shape, result) — MCP servers are audit points by design.",
      "Assume prompts are adversarial input: validate arguments server-side, never trust the model\u2019s formatting.",
    ],
    practice: [
      "List the credentials your Lesson 15 server would hold and the blast radius if each leaked.",
      "Design scopes for two roles (viewer, operator) over your tool list.",
    ],
  },
};

const LESSON_TIPS = {
  AI: ['Skipping evaluation and trusting the first output you see', 'Hard-coding API keys and prompts inside application code', 'Ignoring per-call cost and latency until they surprise you'],
  Backend: ['Testing only the happy path', 'Validating input only in the frontend', 'Committing secrets or environment-specific configuration'],
  Frontend: ['Fetching data without loading and error states', 'Storing derived values in state instead of computing them', 'Skipping accessibility checks until the end'],
  MLOps: ['Shipping a model without a rollback plan', 'Training and serving with different preprocessing code', 'No monitoring for data drift after launch'],
  Kubernetes: ['Ignoring resource requests and limits', 'Debugging only inside the pod, never the events', 'Applying changes by hand instead of declaratively'],
  Containers: ['Running everything as root', 'Baking secrets into images', 'Skipping .dockerignore and shipping huge build contexts'],
  GitOps: ['Editing cluster state by hand', 'No rollback path when a sync fails', 'Secrets stored in plain text in Git'],
  Cloud: ['Leaving permissive network rules in place', 'No cost alarms on the account', 'Assuming every region behaves identically'],
  Platform: ['Building golden paths nobody asked for', 'Skipping the developer feedback loop', 'Ignoring observability until adoption stalls'],
  Foundations: ['Guessing commands instead of reading error messages', 'Changing three things at once while debugging', 'Skipping the basics and copying advanced configs blindly'],
};
function genericLessonBody(c, lesson) {
  const t = lesson.title;
  const low = t.charAt(0).toLowerCase() + t.slice(1);
  const tips = LESSON_TIPS[c.category] || LESSON_TIPS.Foundations;
  return {
    toc: [['learn', 'What you will learn'], ['concepts', 'Key concepts'], ['lab', 'Hands-on lab'], ['mistakes', 'Common mistakes'], ['practice', 'Practice'], ['takeaways', 'Key takeaways']],
    body: `
        <h1 id="overview">${escapeHTML(t)}</h1>
        <p class="article-lead">In this lesson from <em>${escapeHTML(c.title)}</em>, you will work through ${escapeHTML(low)} from first principles to a working hands-on example — the concepts first, then the practice, then the mistakes that usually follow.</p>
        <h2 id="learn">What you will learn</h2>
        <ul>
          <li>What ${escapeHTML(low)} is, and where it sits in the ${escapeHTML(c.category.toLowerCase())} workflow</li>
          <li>The core vocabulary and mental model behind it</li>
          <li>How to apply it in a small, realistic example</li>
          <li>How to recognise — and recover from — the common failure modes</li>
        </ul>
        <h2 id="concepts">Key concepts</h2>
        <p>${escapeHTML(c.description)} Everything in this lesson connects back to that workflow: understand the inputs, transform them deliberately, and verify the output before moving on. Keep the previous lesson&rsquo;s result open beside you — this builds directly on it.</p>
        <div class="article-code">
          <div class="article-code-head"><span>Hands-on lab</span><button type="button" class="code-copy">Copy code</button></div>
          <pre><code>Lab checklist — ${escapeHTML(t)}
[ ] Read or watch the lesson end to end
[ ] Reproduce the example in your own workspace
[ ] Break it on purpose, read the error, fix it
[ ] Write down what surprised you</code></pre>
        </div>
        <h2 id="mistakes">Common mistakes</h2>
        <ul>${tips.map((x) => `<li>${escapeHTML(x)}</li>`).join('')}</ul>
        <h2 id="practice">Practice</h2>
        <ul>
          <li>Redo the lab without looking — if you get stuck, note exactly where and why.</li>
          <li>Change one variable (an input, a version, a setting) and predict the result before you run it.</li>
          <li>Explain ${escapeHTML(low)} out loud in two sentences, as if teaching a teammate.</li>
        </ul>
        <h2 id="takeaways">Key takeaways</h2>
        <ul>
          <li>${escapeHTML(t)} is a building block of ${escapeHTML(c.title)}, not an isolated trick.</li>
          <li>The lab matters more than the reading: reproduce it, break it, fix it.</li>
          <li>Next lesson builds on this one — finish the practice before moving on.</li>
        </ul>`,
  };
}
function lessonArticlePage(c, sec, lesson) {
  const flat = allCourseLessons(c);
  const idx = flat.findIndex((l) => l.href === lesson.href);
  const authored = c.id === 'langchain' ? LANGCHAIN_LESSONS[lesson.slug] : null;
  let toc;
  let body;
  if (authored) {
    toc = [['concepts', 'Key concepts']];
    if (authored.code) toc.push(['example', 'Example']);
    toc.push(['practice', 'Practice'], ['takeaways', 'Key takeaways']);
    body = `
        <h1 id="overview">${escapeHTML(lesson.title)}</h1>
        <p class="article-lead">${authored.lead}</p>
        <h2 id="concepts">Key concepts</h2>
        <ul>${authored.concepts.map((x) => `<li>${x}</li>`).join('')}</ul>
        ${authored.code ? `<h2 id="example">Example</h2>
        <div class="article-code">
          <div class="article-code-head"><span>${escapeHTML(authored.code.title)}</span><button type="button" class="code-copy">Copy code</button></div>
          <pre><code>${escapeHTML(authored.code.code)}</code></pre>
        </div>` : ''}
        <h2 id="practice">Practice</h2>
        <ul>${authored.practice.map((x) => `<li>${x}</li>`).join('')}</ul>
        <h2 id="takeaways">Key takeaways</h2>
        <ul>${authored.concepts.slice(0, 3).map((x) => `<li>${x}</li>`).join('')}</ul>`;
  } else {
    const g = genericLessonBody(c, lesson);
    toc = g.toc;
    body = g.body;
  }
  const tocLinks = toc.map(([id, label]) => `<a href="#" data-scroll-to="${id}">${escapeHTML(label)}</a>`).join('');
  const prev = flat[idx - 1] || { title: `${c.title} Outline`, href: `#/courses/${c.id}` };
  const next = flat[idx + 1] || (c.playlist
    ? { title: 'Episode 01 on YouTube', href: c.playlist, external: true }
    : { title: 'Browse All Courses', href: '#/courses' });
  return `
  <div class="article-shell">
    <aside class="article-side" aria-label="${escapeHTML(c.title)} course navigation">
      <h2 class="side-title">${escapeHTML(c.title)}</h2>
      ${statusBadge(c)}
      ${sidebarSections(c, lesson.href)}
      <div class="side-external">
        <a href="#/courses/${c.id}">← Course Outline</a>
        ${c.playlist ? `<a href="${c.playlist}" target="_blank" rel="noopener noreferrer">YouTube Playlist ↗</a>` : `<a href="${YT}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>`}
        <a href="${c.repo || GH}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </aside>

    <article class="article-main">
      <div class="article-topbar">
        <span class="article-crumb">${escapeHTML(c.category)} · ${escapeHTML(sec.name)}</span>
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
        <a class="article-nav-card" href="${prev.href}"><span>← Previous</span><strong>${escapeHTML(prev.title)}</strong></a>
        <a class="article-nav-card next" href="${next.href}"${next.external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span>${next.external ? 'Next · YouTube ↗' : 'Next →'}</span><strong>${escapeHTML(next.title)}</strong></a>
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

  let lessonPage = null;
  if (!isDockerRoadmap && !isCourseRoadmap && !isDockerOrientation && current && parts[2] && parts[3]) {
    const sec = courseSections(current).find((s) => s.slug === parts[2]);
    const les = sec ? sec.lessons.find((l) => l.slug === parts[3]) : null;
    if (sec && les) lessonPage = { sec, les };
  }

  if (isDockerRoadmap) app.innerHTML = dockerRoadmapArticle();
  else if (isCourseRoadmap) app.innerHTML = courseRoadmapArticle(current);
  else if (isDockerOrientation) app.innerHTML = orientationArticlePage(orientationSlug);
  else if (lessonPage) app.innerHTML = lessonArticlePage(current, lessonPage.sec, lessonPage.les);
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
    : lessonPage ? [lessonPage.les.title, `${current.title} — ${lessonPage.les.title}: concepts, hands-on lab, common mistakes and practice.`]
    : current ? [`${current.title}`, `${current.description} ${current.lessons.length} topics, hands-on and production-minded.`]
    : path === '/roadmap' ? ['Roadmap', 'The Systems That Ship learning roadmap: foundations, automated delivery, then intelligent AI systems.']
    : path === '/about' ? ['About', 'About Systems That Ship and Amit — cloud-native and platform engineering, from Kubernetes to AI.']
    : path === '/contact' ? ['Contact', 'Connect with Systems That Ship on YouTube, GitHub and LinkedIn.']
    : ['Page not found', 'That path does not exist on Systems That Ship.'];
  document.title = `${pageMeta[0]} — ${brand}`;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', pageMeta[1]);

  if (path === '/courses') initializeCatalog();
  if (isDockerRoadmap || isDockerOrientation || isCourseRoadmap || lessonPage) initArticle();
  if (current && !isDockerRoadmap && !isDockerOrientation && !isCourseRoadmap && !lessonPage) attachProgress(current.id);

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
