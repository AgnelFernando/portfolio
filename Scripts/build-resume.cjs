const fs = require('node:fs');
const path = require('node:path');
const careerPath = path.resolve(__dirname, '../src/data/career.json');

const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const paragraphs = value => String(value)
  .replace(/<br\s*\/?>|<\/?ul[^>]*>|<\/?li[^>]*>/gi, '\n')
  .replace(/<[^>]*>/g, '').split('\n').map(s => s.trim()).filter(Boolean)
  .map(s => '<p>' + escape(s) + '</p>').join('');
const link = (url, label) => /^https:\/\//i.test(url || '')
  ? '<a href="' + escape(url) + '">' + escape(label) + '</a>' : escape(label);
const ordered = items => [...items].sort((a, b) => (b.startMonth || '').localeCompare(a.startMonth || ''));
const section = (title, content) => '<section><h2>' + title + '</h2>' + content + '</section>';
const entry = item => '<article><h3>' + escape(item.title) + '</h3><p class="meta">' +
  escape(item.subtitle) + ' · ' + escape(item.date) + '</p>' + paragraphs(item.description) + '</article>';

function selected(names, items, field) {
  const byName = new Map(items.map(item => [item[field], item]));
  return names.map(name => {
    if (!byName.has(name)) throw new Error('Unknown résumé entry: ' + name);
    return byName.get(name);
  });
}

function renderResume() {
  const { profile, experience, projects, skills, education, resume } =
    JSON.parse(fs.readFileSync(careerPath, 'utf8'));

  const projectRows = selected(resume.projects, projects, 'name').map(item =>
    '<article><h3>' + link(item.link, item.name) + '</h3>' + paragraphs(item.description) + '</article>').join('');
  const skillList = selected(resume.skills, skills, 'name').map(item => escape(item.name)).join(' · ');
  const contact = [escape(profile.location),
    '<a href="mailto:' + escape(resume.email) + '">' + escape(resume.email) + '</a>',
    link(resume.github, 'GitHub'), link(resume.linkedin, 'LinkedIn')].join(' · ');

  const html = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
    escape(profile.name) + ' | Résumé</title>' +
    '<style>body{font:15px/1.45 system-ui,sans-serif;color:#172033;max-width:52rem;margin:2rem auto;padding:0 1.25rem}h1{font-size:2rem;margin:.4rem 0}h2{font-size:1.08rem;border-bottom:1px solid #aab2c0;padding-bottom:.25rem;margin:1.25rem 0 .5rem}h3{font-size:1rem;margin:.5rem 0 .1rem}p{margin:.25rem 0}article{margin:.55rem 0}.meta{color:#435168}a{color:#164b89}nav{margin-bottom:1rem}button{font:inherit;cursor:pointer}@media print{@page{size:letter;margin:.55in}body{font-size:10.5pt;max-width:none;margin:0;padding:0;color:#000}.no-print{display:none}h2,h3{break-after:avoid}p{orphans:2;widows:2}a{color:inherit;text-decoration:none}}</style>' +
    '</head><body><nav class="no-print" aria-label="Résumé actions"><a href="./">Portfolio</a> · ' +
    '<button type="button" onclick="window.print()">Print / Save as PDF</button></nav><main><header><h1>' +
    escape(profile.name) + '</h1><p>' + escape(profile.headline) + '</p><p>' + contact + '</p></header>' +
    section('Summary', paragraphs(profile.summary)) +
    section('Experience', ordered(experience).map(entry).join('')) +
    section('Selected Projects', projectRows) + section('Education', ordered(education).map(entry).join('')) +
    section('Skills', '<p>' + skillList + '</p>') + '</main></body></html>\n';
  return html;
}

module.exports = { renderResume };

if (require.main === module) {
  const output = path.resolve(process.argv[2] || path.join(__dirname, '..', 'dist', 'resume.html'));
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, renderResume());
}
