const root = document.documentElement;
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;

const themeButton = document.getElementById('theme-button');
const menuButton = document.getElementById('menu-button');
const siteNav = document.getElementById('site-nav');
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

function updateThemeLabel() {
  if (!themeButton) return;
  themeButton.setAttribute('aria-label', `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} theme`);
  themeButton.textContent = root.dataset.theme === 'dark' ? '☀' : '☾';
}
updateThemeLabel();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', root.dataset.theme);
  updateThemeLabel();
});

menuButton?.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuButton.textContent = open ? '×' : '☰';
});
siteNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open menu');
  if (menuButton) menuButton.textContent = '☰';
}));

const projectGrid = document.getElementById('project-grid');
const projectDetails = document.getElementById('project-details');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderProject(slug, project, index) {
  const id = `case-${slug}`;
  const title = project.title?.replace(/ \(Frappe App\)$/, '') || slug;
  const summary = project.description || '';
  const card = el('a', 'project-card');
  card.href = `#${id}`;
  card.append(el('span', 'project-number', String(index + 1).padStart(2, '0') + ' / CASE STUDY'));
  card.append(el('h3', '', title));
  card.append(el('p', '', summary.length > 170 ? summary.slice(0, 167).trimEnd() + '…' : summary));
  const tags = el('div', 'tag-row');
  (project.technologies || []).slice(0, 3).forEach(tech => tags.append(el('span', 'tag', tech)));
  card.append(tags);
  projectGrid.append(card);

  const detail = el('article', 'project-details');
  detail.id = id;
  detail.hidden = true;
  detail.append(el('p', 'kicker', project.role || 'Engineering work'));
  detail.append(el('h3', '', title));
  detail.append(el('p', '', summary));
  if (Array.isArray(project.keyResults) && project.keyResults.length) {
    const list = el('ul');
    project.keyResults.slice(0, 5).forEach(result => list.append(el('li', '', result)));
    detail.append(list);
  }
  const detailTags = el('div', 'tag-row');
  (project.technologies || []).slice(0, 6).forEach(tech => detailTags.append(el('span', 'tag', tech)));
  detail.append(detailTags);
  if (project.githubLink && project.githubLink !== '#') {
    const source = el('a', 'text-link', 'View source ↗');
    source.href = project.githubLink;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    detail.append(source);
  }
  const close = el('button', 'button button-secondary', 'Close case study');
  close.type = 'button';
  close.addEventListener('click', () => {
    detail.hidden = true;
    history.replaceState(null, '', '#case-study-list');
    projectGrid.scrollIntoView({ behavior: 'smooth' });
  });
  detail.append(close);
  card.addEventListener('click', event => {
    event.preventDefault();
    projectDetails.querySelectorAll('.project-details').forEach(item => { item.hidden = true; });
    detail.hidden = false;
    history.replaceState(null, '', `#${id}`);
    detail.scrollIntoView({ behavior: 'smooth' });
  });
  projectDetails.append(detail);
}

if (projectGrid && projectDetails) {
  fetch('projects.json')
    .then(response => {
      if (!response.ok) throw new Error('Project data unavailable');
      return response.json();
    })
    .then(data => {
      projectGrid.replaceChildren();
      Object.entries(data).forEach(([slug, project], index) => renderProject(slug, project, index));
      if (location.hash.startsWith('#case-')) {
        const selected = document.getElementById(location.hash.slice(1));
        if (selected) { selected.hidden = false; selected.scrollIntoView(); }
      }
    })
    .catch(() => {
      projectGrid.replaceChildren(el('p', 'small-lead', 'Project summaries are temporarily unavailable. You can explore my public code on GitHub.'));
    });
}
