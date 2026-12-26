import { site as me, projects, services, questions } from '../data/site.js';
export const GET = ({ site }) => new Response([
  '# Aizaz Raza', '', '> UI/UX designer and front-end developer. Designs websites in Figma and builds them in WordPress, Elementor Pro or HTML, CSS and JavaScript. Freelance and white-label work for clients in the US and EU.', '',
  '## Services', ...services.map(([a, b]) => `- ${a}: ${b}`), '', '## Projects', ...projects.map((p) => `- ${p.name} (${p.type})${p.text ? `: ${p.text}` : ''}${p.study ? ` Case study: ${new URL(p.study, site)}` : ''}`), '',
  '## Questions', ...questions.flatMap(([q, a]) => [`### ${q}`, a, '']), '## Contact', `- ${new URL('/#contact', site)}`, `- ${me.email}`, `- ${me.linkedin}`, ''].join('\n'));
