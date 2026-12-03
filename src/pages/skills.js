import skills from '../data/skills.json';
import { esc } from '../lib/dom.js';

export default () =>
  `<ul class="tags">${skills.tags.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` +
  `<p class="detail note">${esc(skills.note)}</p>`;
