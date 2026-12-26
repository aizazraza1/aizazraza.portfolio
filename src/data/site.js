export const site = {
  name: 'Aizaz Raza',
  email: 'aizazchouhan583@gmail.com',
  whatsapp: 'https://wa.me/923467289802',
  linkedin: 'https://www.linkedin.com/in/aizaz-raza-designdev',
  behance: 'https://www.behance.net/0d51e7e6',
};

// home: position on the home page. phone: has a mobile screen. study: the project's case study page (see cases.js).
// stage: background and text color of its screen on the home page.
// height: pixel height of the 1280px wide image in /public/work.
export const projects = [
  { slug: 'merit-house', name: 'Merit House', type: 'Design and build', phone: true, height: 1456, text: 'Ghostwriting studio. Landing page designed in Figma and built in Elementor.', study: '/work/merit-house' },
  { slug: 'real-life-photography', name: 'Real Life Photography', type: 'Design and build', phone: true, height: 1456, stage: ['#E6DDD0', '#0F0E0C'], text: 'Photo studio in Dublin, Georgia. Redesign with a video hero.', study: '/work/real-life-photography' },
  { slug: 'pergovista', name: 'Pergovista', type: 'Design and build', phone: true, height: 1456, stage: ['#A98C50', '#0C0C0A'], text: 'Aluminum pergolas from Portugal. 11 pages, six of them products.', study: '/work/pergovista' },
  { slug: 'wise-agriculture', name: 'Wise Agriculture', type: 'Design and build', phone: true, height: 2184, stage: ['#0D0E3A', '#FFFFFF'], text: 'Livestock equipment supplier in the UK. New home page, mega menu and quote form.' },
  { slug: 'inovtech', name: 'Inovtech', type: 'Design', phone: true, height: 2702, stage: ['#2C54A8', '#FFFFFF'], text: 'Digital agency. Home, about, services and project pages designed in Figma.', study: '/work/inovtech' },
  { slug: 'up-and-running', name: 'Up & Running', type: 'Design and build', phone: true, height: 2160, stage: ['#FFC61A', '#0C0C0A'], text: 'Web agency in North Dakota. Redesigned in Figma, built in WordPress.' },
  { slug: 'brights-hauling', name: 'Bright’s Hauling', type: 'Design and build', height: 1456 },
  { slug: 'stesh', name: 'Stesh', type: 'Design', height: 2578 },
  { slug: 'kj-foods', name: 'KJ Foods', type: 'Design', height: 2635 },
  { slug: 'launa-wilson-consulting', name: 'Launa Wilson Consulting', type: 'Design and build', height: 720 },
  { slug: 'global-coffee-awards', name: 'Global Coffee Awards', type: 'Design', height: 1991 },
  { slug: 'james-elliott-roofing', name: 'James Elliott Roofing', type: 'WordPress build', height: 720 },
  { slug: 'petal', name: 'Petal', type: 'WordPress build', height: 720 },
];
export const project = (slug) => projects.find((p) => p.slug === slug);

export const problems = [
  ['Work hidden behind stock photos and long blocks of text', 'I plan each page around what a visitor needs to see before they get in touch.'],
  ['Mobile and tablet layouts nobody designed', 'I design every page in Figma for desktop, tablet and mobile.'],
  ['Small changes that need a developer', 'I set it up so you can edit text and photos without breaking the layout.'],
  ['A site that doesn’t feel like the business', 'I start from what you already have. For Pergovista, that was the photos and the gold in their logo.'],
];
export const services = [
  ['Website design', 'Page planning and full Figma designs for desktop, tablet and mobile.'],
  ['WordPress build', 'WordPress and Elementor Pro, set up so you can edit it yourself.'],
  ['Front-end build', 'Hand-coded HTML, CSS and JavaScript when a project needs it.'],
  ['Scroll and text animation', 'GSAP and Lenis, kept light so the site stays fast.'],
  ['White-label for agencies', 'You send the Figma file or the brief. I build it under your brand.'],
];
export const history = [
  ['Pixel Comets', 'Full-time, remote', 'Since Oct 2026'],
  ['UA Digital', 'Front-end developer', 'May 2023 to Oct 2026'],
  ['UA Digital', 'UX designer', 'Dec 2021 to May 2022'],
  ['Iqra University', 'BS Computer Science', 'In progress'],
];
export const questions = [
  ['Do you do both the design and the build?', 'Yes. I design every page in Figma and build it myself, in WordPress with Elementor Pro or in HTML, CSS and JavaScript.'],
  ['Can I edit the site myself afterwards?', 'Yes. I set it up so you can change text and photos without breaking the layout.'],
  ['Do you design the mobile and tablet versions too?', 'Yes. Every page is designed in Figma for desktop, tablet and mobile before I build it.'],
  ['Do you work with agencies?', 'Yes, white-label. You send the Figma file or the brief, and I build it in your process and under your brand.'],
  ['Will the animations slow my site down?', 'No. I use GSAP and Lenis and keep the animation light so the site stays fast.'],
];
