import { site as me, projects, services, questions } from '../data/site.js';
export const GET = ({ site }) => {
  const link = (text, path) => `[${text}](${new URL(path, site)})`;
  return new Response([
    '# Aizaz Raza', '', '> UI/UX designer and front-end developer. Designs websites in Figma and builds them in WordPress, Elementor Pro or HTML, CSS and JavaScript. Freelance and white-label work for clients in the US and EU.', '',
    '## Pages', `- ${link('Home', '/')}: Selected work, services, about, questions and contact form.`, `- ${link('Work', '/work')}: All ${projects.length} projects.`, `- ${link('Privacy', '/privacy')}: How contact form messages are handled.`, '',
    '## Case studies', ...projects.filter((p) => p.study).map((p) => `- ${link(p.name, p.study)}: ${p.text}`), '',
    '## Other projects', ...projects.filter((p) => !p.study).map((p) => `- ${p.name} (${p.type})${p.text ? `: ${p.text}` : ''}`), '',
    '## Services', ...services.map(([a, b]) => `- ${a}: ${b}`), '',
    '## Questions', ...questions.flatMap(([q, a]) => [`### ${q}`, a, '']),
    '## Contact', `- ${link('Contact form', '/#contact')}`, `- [Email](mailto:${me.email})`, `- [WhatsApp](${me.whatsapp})`, `- [LinkedIn](${me.linkedin})`, `- [Behance](${me.behance})`, ''].join('\n'));
};
