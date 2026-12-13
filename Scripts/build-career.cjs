const fs = require('node:fs');
const path = require('node:path');
const career = require('../src/data/career.json');

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

// Existing timeline descriptions contain HTML for the original Vue view.
const plain = value => String(value)
  .replace(/<\/(?:li|ul)>|<br\s*\/?>/gi, '\n')
  .replace(/<li[^>]*>/gi, '• ')
  .replace(/<[^>]*>/g, '')
  .split('\n').map(line => line.trim()).filter(Boolean).join('\n');

const safeLink = (url, label) => url && /^https?:\/\//i.test(url)
  ? '<p><a href="' + escape(url) + '">' + escape(label) + '</a></p>' : '';

const entry = item => '<article><h3>' + escape(item.title) + '</h3><p>' +
  escape(item.subtitle) + ' · ' + escape(item.date) + '</p><p>' +
  escape(plain(item.description)) + '</p>' + safeLink(item.link, item.title) + '</article>';

const project = item => '<article><h3>' + escape(item.name) + '</h3><p>' +
  escape(item.description) + '</p><p>' + escape(item.technologies.join(', ')) +
  '</p>' + safeLink(item.link, 'Project link') + '</article>';
const section = (label, html) => '<section><h2>' + label + '</h2>' + html + '</section>';
const { profile, experience, projects, skills, education } = career;
const html = '<!doctype html>\n<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
  '<title>' + escape(profile.name) + ' | Career</title>' +
  '<style>body{font:1rem/1.6 system-ui,sans-serif;max-width:48rem;margin:3rem auto;padding:0 1.25rem}p{white-space:pre-line}section{margin:2.5rem 0}article{margin:1.5rem 0}</style>' +
  '<main><header><h1>' + escape(profile.name) + '</h1><p>' +
  escape(profile.headline) + ' · ' + escape(profile.location) + '</p><p>' +
  escape(profile.summary) + '</p><nav><a href="../">Portfolio</a> · <a href="../resume.html">Résumé</a></nav></header>' +
  section('Work Experience', [...experience].reverse().map(entry).join('')) +
  section('Projects', projects.map(project).join('')) +
  section('Skills', [...new Set(skills.map(skill => skill.category))].map(category => '<h3>' + escape(category) + '</h3><p>' + escape(skills.filter(skill => skill.category === category).map(skill => skill.name).join(', ')) + '</p>').join('')) +
  section('Education', [...education].reverse().map(entry).join('')) + '</main></html>\n';

const output = path.resolve(__dirname, '..', 'dist', 'career');
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, 'index.html'), html);
