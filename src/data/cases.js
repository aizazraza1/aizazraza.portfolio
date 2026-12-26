// One entry per case study. The key is the project slug in site.js, and the page is /work/<slug>.
// Images and videos live in public/case/<slug>/. To add a case study: add the files, add an entry here, set `study` in site.js.
const serif = { name: 'Instrument Serif', family: "'Instrument Serif', serif", use: 'Headings, numbers and quotes' };
const sans = { name: 'Manrope', family: "'Manrope Variable', sans-serif", use: 'Body text, buttons and navigation', weight: 500 };

export const cases = {
  'merit-house': {
    title: 'Merit House landing page design and WordPress build | Aizaz Raza',
    description: 'How I redesigned the Merit House landing page in Figma and built it in WordPress and Elementor: before and after, type, color, offers, mobile and animation.',
    lead: 'Landing page for a ghostwriting studio that writes newsletters, Substacks and LinkedIn content.',
    hero: ['hero', 1440, 926], phone: 'm1',
    facts: [['Scope', 'Landing page design, WordPress build, animation'], ['Tools', 'Figma, WordPress, Elementor, JavaScript'], ['Year', '2026']],
    font: serif.family, tones: { main: ['#5E001C', '#FFF8F1', '#D9B9BF'], light: ['#FFF8F1', '#1A0A0F', '#6B5A5E'], alt: ['#FCF0E2', '#1A0A0F', '#6B5A5E'], dark: ['#1A0A0F', '#FFF8F1', '#C9A9AF'] },
    sections: [
      { tone: 'light', title: 'A one-page site for a ghostwriting studio, rebuilt to lead to one action: booking a call.', blocks: [
        { type: 'columns', items: [
          ['The brief', 'The old home page had the right content, but the offers, the founder and the proof were spread out, and the page felt like a template. Merit House wanted one landing page that explains the service, shows the results and sends people to a Reach Audit call.'],
          ['What I did', 'I redesigned the page in Figma and built it in WordPress with Elementor. I changed the order of the sections, added the founder story, a three-step process and a results slider, and put the offers side by side with their prices.'],
        ] },
      ] },
      { tone: 'dark', blocks: [{ type: 'video', src: 'v-home', w: 1240, h: 774, alt: 'Scrolling the Merit House landing page on desktop' }] },
      { tone: 'alt', title: 'Before and after', text: 'Same company, same offers. The new page puts a face on the brand, shows proof before the prices and answers what people ask before they book.', blocks: [
        { type: 'compare', before: 'before', after: 'after' },
        { type: 'table', head: ['', 'Before', 'After'], rows: [
          ['Hero', 'Centered headline on a gradient, no image.', 'Headline on the left, Lauren’s photo collage on the right and a link to meet the founder.'],
          ['Offers', 'One long block with mixed card styles.', 'A three-step path to work together, then three offers side by side with prices.'],
          ['Proof', 'Client logos and testimonials.', 'Client logos, published books, a results case study with numbers and a testimonial slider.'],
          ['Type and color', 'Satoshi and DM Serif Display with several reds and gradients.', 'Instrument Serif and Manrope, one wine red on two cream tones.'],
        ] },
      ] },
      { tone: 'main', title: 'Typography', text: 'A tall, narrow serif gives the page the feel of a printed book, which suits a writing studio. A clean sans keeps body text and buttons easy to read.', blocks: [
        { type: 'fonts', items: [serif, sans] },
        { type: 'colors', items: [['Wine', '#5E001C', '#FFF8F1'], ['Black', '#000000', '#FFF8F1'], ['Cream', '#FCF0E2', '#1A0A0F'], ['Paper', '#FFF8F1', '#1A0A0F']] },
      ] },
      { tone: 'light', title: 'Hero, services and books', text: 'The hero says what Merit House does in one line. Client logos, the three services and the books the team has written for follow right after.', blocks: [
        { type: 'shot', img: ['hero-logos', 1440, 1096], cap: 'Hero and moving client logos' },
        { type: 'pair', imgs: [['services', 1440, 800, 'Three services'], ['books', 1440, 659, 'Books the team has written for']] },
      ] },
      { tone: 'alt', title: 'Founder and process', text: 'A short founder story gives the brand a person. The process is three steps joined by a line that draws itself as you scroll.', blocks: [
        { type: 'pair', imgs: [['founder', 1440, 846, 'Meet the founder'], ['process', 1440, 1022, 'How to work with Merit House']] },
      ] },
      { tone: 'main', title: 'Results and testimonials', text: 'Real numbers come first, then what clients say. Both are sliders, so the page can hold more stories without getting longer.', blocks: [
        { type: 'shot', img: ['results', 1440, 961], cap: 'Results slider' },
        { type: 'shot', img: ['testimonials', 1440, 845], cap: 'Testimonials' },
      ] },
      { tone: 'light', title: 'Offers, questions and booking', text: 'Three offers with their prices, the middle one in wine. The FAQ answers what people ask next, and the page ends with one booking block.', blocks: [
        { type: 'shot', img: ['offers', 1440, 902], cap: 'Work with Merit House' },
        { type: 'pair', imgs: [['faq', 1440, 645, 'Questions'], ['booking', 1440, 446, 'Booking block']] },
      ] },
      { tone: 'dark', title: 'Mobile', text: 'Every section was laid out again for phones. Buttons go full width, the process line runs down the left side and the menu opens full screen.', blocks: [
        { type: 'phones', video: ['v-mobile', 360, 778], imgs: ['m2', 'm3', 'm4'], w: 560, h: 1212 },
      ] },
    ],
  },

  'real-life-photography': {
    title: 'Photography website design in WordPress: Real Life Photography | Aizaz Raza',
    description: 'A new website for a photo studio in Dublin, Georgia, open since 1982. Designed in Figma and built in WordPress with Elementor Pro: galleries, service pages, portfolio and mobile.',
    lead: 'New website for a photo studio in Dublin, Georgia, that has been taking pictures since 1982.',
    hero: ['hero', 1440, 900], phone: 'm1', cover: 'alt',
    facts: [['Scope', 'UI/UX design, WordPress build, on-page SEO setup'], ['Tools', 'Figma, WordPress, Elementor Pro'], ['Year', '2026']],
    font: serif.family, tones: { main: ['#0F0E0C', '#F2ECE3', '#A79F94'], dark: ['#0F0E0C', '#F2ECE3', '#A79F94'], light: ['#F2ECE3', '#0F0E0C', '#6E675E'], alt: ['#E6DDD0', '#0F0E0C', '#5F584F'] },
    sections: [
      { tone: 'light', title: 'The photos come first. Everything else helps people ask for a quote.', blocks: [
        { type: 'columns', items: [
          ['The brief', 'Real Life Photography covers weddings, families, proms, events, real estate and drone work across Middle Georgia. The client wanted a site that puts the photos first, explains each service clearly and makes asking for a quote quick. It also had to stay fast and be ready for local search.'],
          ['What I did', 'I designed every page in Figma, then built the site in WordPress with Elementor Pro. Each service has a draggable gallery, text and photos reveal on scroll, and the mobile menu opens full screen.'],
        ] },
      ] },
      { tone: 'dark', blocks: [{ type: 'video', src: 'v-hero', w: 1120, h: 700, alt: 'The home page opening with its video hero' }] },
      { tone: 'light', title: 'Five services, one studio', text: 'Each service has its own row on the home page and its own page, so visitors see the work before they read about it.', blocks: [
        { type: 'photos', imgs: [['wedding', 'Wedding'], ['family', 'Family and portrait'], ['prom', 'Proms and events'], ['house', 'Real estate'], ['drone', 'Aerial drone']] },
      ] },
      { tone: 'main', title: 'Typography and color', text: 'A condensed serif gives the headings an editorial, print-like feel. The warm neutrals come from paper and film, and one ember tone marks small details.', blocks: [
        { type: 'fonts', items: [{ ...serif, use: 'Display, headings and lead text' }, { ...sans, use: 'Body, labels, buttons and navigation' }] },
        { type: 'colors', items: [['Ink', '#0F0E0C', '#F2ECE3'], ['Stone', '#6E675E', '#F2ECE3'], ['Mist', '#A79F94', '#0F0E0C'], ['Sand', '#E6DDD0', '#0F0E0C'], ['Ivory', '#F2ECE3', '#0F0E0C'], ['Ember', '#C2673F', '#0F0E0C']] },
      ] },
      { tone: 'alt', title: 'Home page', text: 'Right after the hero, a short story explains who the studio is. The services follow on a dark band, then six recent sessions in a staggered grid.', blocks: [
        { type: 'shot', img: ['gallery', 1440, 900], cap: 'Service row with a gallery you can drag' },
        { type: 'pair', imgs: [['story', 1440, 900, 'Our story'], ['selected', 1440, 900, 'Selected work']] },
      ] },
      { tone: 'light', title: 'A page for each service', text: 'Every service page follows the same order, so visitors know where to look: a full-screen hero, what’s covered, what’s included, a gallery and questions.', blocks: [
        { type: 'video', src: 'v-wedding', w: 1120, h: 700, alt: 'Scrolling the wedding photography page' },
        { type: 'pair', imgs: [['day', 1440, 900, 'The whole day, covered'], ['included', 1440, 900, 'What’s included']] },
      ] },
      { tone: 'main', title: 'Portfolio', text: 'Each project gets a full-screen photo, a short story of the shoot, its details and the full gallery, with links to more work.', blocks: [
        { type: 'shot', img: ['recent', 1440, 900], cap: 'Recent work' },
        { type: 'video', src: 'v-portfolio', w: 1120, h: 700, alt: 'Scrolling the Golden Hour Vows project page', cap: 'Golden Hour Vows project page' },
      ] },
      { tone: 'alt', title: 'About page', text: 'Photo cards drift up over the title as you scroll, one for each kind of work. The rest of the page tells the studio’s story and how a shoot works.', blocks: [
        { type: 'video', src: 'v-about', w: 1120, h: 700, alt: 'Photo cards moving over the Our Story title' },
      ] },
      { tone: 'dark', title: 'Mobile', text: 'Every section was rebuilt for phones, not just scaled down. Galleries swipe, headings have their own sizes and the menu opens full screen.', blocks: [
        { type: 'phones', video: ['v-mobile', 308, 666], imgs: ['m2', 'm3', 'm4'], w: 560, h: 1212 },
      ] },
    ],
  },

  pergovista: {
    title: 'Product website design and WordPress build: Pergovista | Aizaz Raza',
    description: 'Pergovista sells six aluminum pergola systems through installers, retailers and contractors. An 11-page website designed in Figma and built in WordPress with Elementor.',
    lead: 'Website for a maker of aluminum pergola systems, designed in Portugal and sold to the trade.',
    hero: ['/work/pergovista.webp', 1280, 1456], phone: 'm1',
    facts: [['Scope', 'UI/UX design and WordPress build'], ['Pages', '11, including six product pages'], ['Tools', 'Figma, WordPress, Elementor'], ['Year', '2026']],
    link: ['Visit pergovista.com', 'https://pergovista.com'],
    font: "'Cormorant Garamond', serif", body: "'DM Sans', sans-serif", tones: { main: ['#1C2737', '#FFFFFF', '#CDD3DC'], dark: ['#1E1E1E', '#FFFFFF', '#C9C4BB'], light: ['#F2F0ED', '#1E1E1E', '#5F5C57'], alt: ['#FFFFFF', '#1E1E1E', '#5F5C57'] },
    sections: [
      { tone: 'light', title: 'Six pergola systems, sold through installers, retailers and contractors. The site shows each one clearly and makes it easy to become a distributor.', blocks: [] },
      { tone: 'main', flush: true, blocks: [{ type: 'full', img: ['hero', 1440, 872], alt: 'A Pergovista pergola over a restaurant terrace at dusk' }] },
      { tone: 'light', title: 'Six systems, one layout', text: 'Every product page is built the same way, so a buyer can compare systems without learning a new page each time.', blocks: [
        { type: 'systems', imgs: [['solaro', 'Solaro', 'Retractable roof'], ['luxo', 'Luxo', 'Bioclimatic pergola'], ['fixo', 'Fixo', 'Fixed glass roof'], ['aura', 'Aura', 'Signature pergola'], ['brisa', 'Brisa', 'Premium pergola'], ['lumo', 'Lumo', 'Lightweight pergola']] },
      ] },
      { tone: 'dark', title: 'Typography and color', text: 'The gold comes from the logo. A light serif carries the product names and a simple sans does the technical work.', blocks: [
        { type: 'fonts', items: [{ name: 'Cormorant Garamond', family: "'Cormorant Garamond', serif", use: 'Headings', weight: 500 }, { name: 'DM Sans', family: "'DM Sans', sans-serif", use: 'Body text and buttons', weight: 500 }] },
        { type: 'colors', items: [['Gold', '#997D46', '#000000'], ['Dark', '#1E1E1E', '#FFFFFF'], ['Stone', '#F2F0ED', '#1E1E1E'], ['White', '#FFFFFF', '#1E1E1E']] },
      ] },
      { tone: 'alt', title: 'Built for trade', text: 'Installers and retailers get their own pages, with a clear list of what a partner receives.', blocks: [
        { type: 'shot', img: ['trade', 1440, 930], cap: 'Trade partnerships' },
        { type: 'shot', img: ['support', 1440, 1000], cap: 'What partners receive' },
      ] },
      { tone: 'main', title: 'Mobile', text: 'Screens from the live site.', blocks: [{ type: 'phones', imgs: ['m1', 'm2', 'm3', 'm4'], w: 485, h: 950 }] },
    ],
  },
  inovtech: {
    title: 'Agency website design in Figma: Inovtech | Aizaz Raza',
    description: 'UI design for Inovtech, an agency offering design, development and marketing. Home, about, projects, services and a service detail page, designed in Figma.',
    lead: 'Website design for an agency that offers design, development and marketing.',
    hero: ['hero', 1440, 1212], phone: '/work/inovtech-m.webp',
    facts: [['Scope', 'UI design'], ['Pages', 'Home, about, projects, services and service detail'], ['Tools', 'Figma']],
    font: "'Syne', sans-serif", body: "'Quicksand', sans-serif", tones: { main: ['#3358A5', '#FFFFFF', '#DCE6F3'], light: ['#FFFFFF', '#000000', '#4C5665'], alt: ['#E6EEF6', '#000000', '#4C5665'] },
    sections: [
      { tone: 'light', title: 'For an agency, the website is the first piece of work a client judges.', blocks: [
        { type: 'columns', items: [
          ['The goal', 'Show the agency’s style straight away, then make its services and work easy to find.'],
          ['The idea', 'Very large type, plenty of white space and one main blue. Photos are cut into stepped shapes, and thin line art connects every page.'],
        ] },
      ] },
      { tone: 'alt', title: 'Home page', text: 'Lines, circles and a hand-drawn arrow keep a simple layout from feeling plain.', blocks: [
        { type: 'shot', img: ['hero', 1440, 1212], cap: 'Hero with the photo cut into a stepped shape' },
        { type: 'shot', img: ['numbers', 1440, 740], cap: 'Two overlapping circles hold the main figures, so they get noticed first' },
        { type: 'shot', img: ['cards', 1440, 1000], cap: 'Each service card has a small illustration that explains it before the text does' },
      ] },
      { tone: 'main', title: 'Type and color', text: 'Syne is wide and has a lot of character, so it carries the headings. Quicksand is rounder and quieter for everything else.', blocks: [
        { type: 'fonts', items: [{ name: 'Syne', family: "'Syne', sans-serif", use: 'Headings and menu', weight: 500 }, { name: 'Quicksand', family: "'Quicksand', sans-serif", use: 'Body text and numbers', weight: 500 }] },
        { type: 'colors', items: [['Blue', '#3358A5', '#FFFFFF'], ['Mid blue', '#6D91C3', '#000000'], ['Light blue', '#AAC5E2', '#000000'], ['White', '#FFFFFF', '#000000']] },
      ] },
      { tone: 'light', title: 'Inner pages', text: 'The same header, line art and moving text strip connect every page.', blocks: [
        { type: 'pair', imgs: [['about', 1440, 1366, 'About'], ['projects', 1440, 1366, 'Projects']] },
        { type: 'pair', imgs: [['services', 1440, 1366, 'Services'], ['detail', 1440, 1366, 'Service detail']] },
      ] },
      { tone: 'alt', title: 'Start a project', text: 'The contact form opens in a popup. People pick a service and a budget first, then leave their details.', blocks: [
        { type: 'shot', img: ['form', 1440, 1000], cap: 'Contact popup' },
      ] },
    ],
  },
};
