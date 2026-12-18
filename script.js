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
          ${c.roadmapPage ? `<p><a class="text-link" href="#/${c.roadmapPage}">Read the course roadmap article <span aria-hidden="true">→</span></a></p>` : ''}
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
          <div class="btn-stack">${c.roadmapPage ? `<a class="btn ghost" href="#/${c.roadmapPage}">Roadmap article</a>` : ''}${c.playlist ? `<a class="btn" href="${c.playlist}" target="_blank" rel="noopener noreferrer">Watch playlist ↗</a>` : ''}${btnGhost(c.repo ? 'GitHub repo' : 'GitHub', c.repo || GH)}${btnGhost('YouTube', YT)}</div>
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
        <a class="side-link active" href="#/${dc.roadmapPage}" aria-current="page">Course Roadmap</a>
        <a class="side-link" href="#/courses/docker">Course Outline</a>
      </nav>
      <p class="side-group-label">Episodes</p>
      <nav class="side-links">
        ${dc.lessons.map((l, i) => `<a class="side-link side-episode${i < avail ? '' : ' planned'}" href="#/courses/docker"><span class="side-ep-no">${pad(i + 1)}</span><span>${escapeHTML(l)}</span><span class="side-ep-state">${i < avail ? 'Available' : 'Planned'}</span></a>`).join('')}
      </nav>
      <div class="side-external">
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
        <a class="article-nav-card next" href="${dc.playlist}" target="_blank" rel="noopener noreferrer"><span>Next · YouTube ↗</span><strong>Episode 01: Introduction to Docker</strong></a>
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
  const isDockerRoadmap = path === '/courses/docker/00-orientation/00-roadmap';

  if (isDockerRoadmap) app.innerHTML = dockerRoadmapArticle();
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
    : isDockerRoadmap ? ['Docker for Engineers: Course Roadmap', 'The complete Docker for Engineers learning roadmap — from your first container to Docker Compose, with episodes, prerequisites and learning outcomes.']
    : current ? [`${current.title}`, `${current.description} ${current.lessons.length} topics, hands-on and production-minded.`]
    : path === '/roadmap' ? ['Roadmap', 'The Systems That Ship learning roadmap: foundations, automated delivery, then intelligent AI systems.']
    : path === '/about' ? ['About', 'About Systems That Ship and Amit — cloud-native and platform engineering, from Kubernetes to AI.']
    : path === '/contact' ? ['Contact', 'Connect with Systems That Ship on YouTube, GitHub and LinkedIn.']
    : ['Page not found', 'That path does not exist on Systems That Ship.'];
  document.title = `${pageMeta[0]} — ${brand}`;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', pageMeta[1]);

  if (path === '/courses') initializeCatalog();
  if (isDockerRoadmap) initArticle();
  if (current && !isDockerRoadmap) attachProgress(current.id);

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
