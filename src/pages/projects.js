import projects from '../data/projects.json';
import { esc } from '../lib/dom.js';

/* iconos pixel 16x16 que heredan el color de la tinta */
const ICON = {
  web: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v12H1zM2 5v8h12V5zM3 3h1v1H3zm2 0h1v1H5zm2 0h1v1H7z" fill-rule="evenodd"/></svg>',
  code: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h2v2H5zM3 5h2v2H3zM1 7h2v2H1zm2 2h2v2H3zm2 2h2v2H5zm4-8h2v2H9zm2 2h2v2h-2zm2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2H9z"/></svg>',
};

const link = (href, icon, label) =>
  `<a class="plink" href="${esc(href)}" target="_blank" rel="noopener">${ICON[icon]}${label}</a>`;

const links = p => {
  const out = [];
  if (p.url) out.push(link(p.url, 'web', 'Web'));
  if (p.repo) out.push(link(p.repo, 'code', 'GitHub'));
  return out.length ? out.join('') : '<span class="plink na">Link not available</span>';
};

export default () => projects.map(p => `
  <h2>${esc(p.name)}</h2>
  <p>${esc(p.description)}</p>
  <p class="plinks">${links(p)}</p>`).join('');
