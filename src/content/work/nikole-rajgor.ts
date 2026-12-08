import type { CaseStudy } from './types.ts'

/*
 * Public-site redesign and working content management, with the ongoing
 * admin redesign identified separately. Every 'TODO' is hidden on the page.
 * Media is built from portfolio-assets/nikole-rajgor/ with `npm run work:assets`.
 */
export const nikoleRajgor: CaseStudy = {
  slug: 'nikole-rajgor',
  published: true,
  title: 'Nikole Rajgor',
  summary:
    'Redesigning a journalist’s portfolio for grad-school applications and her ongoing work: an editorial identity shaped in Figma, a React site, and a private admin app that gives her control over her content.',
  cover: {
    type: 'image',
    src: 'cover.webp',
    alt: 'Nikole Rajgor’s finished About page, with a black serif masthead on cream, navigation links, and her portrait beside her biography.',
  },
  snapshot: {
    role: 'Designer and developer. I designed the site in Figma and built both the public site and the admin app.',
    team: 'Me, with Nikole Rajgor as the client',
    timeline: 'Jan 2026 public-site launch · Oct 2026 content management · Admin redesign ongoing',
    tools: ['Figma', 'React', 'Tailwind CSS', 'Supabase', 'Netlify'],
    platforms: ['Web', 'Mobile web', 'Private admin app'],
    metrics: [
      { value: '4', label: 'public pages' },
    ],
  },
  problem:
    'Nikole is a journalist and a coworker of mine at CUNY. She already had a Wix portfolio with her reporting, production work and highlights. As she applied to grad school, the brief was to give that work a new presentation, bringing her clips, creative projects and resume together.\n\nShe shared a Pinterest board that mixed editorial layouts, expressive typography and personal portfolios. She wanted a site that felt familiar to her journalism audience while still feeling fresh and modern, with a say in the design and the ability to keep her work current without depending on a developer.',
  users: [
    {
      name: 'Nikole, the editor',
      description:
        'Posts new articles and creative work, and keeps her bio, headshot and resume current. She isn’t a developer, so every task has to be possible without one.',
    },
    {
      name: 'Admissions readers and editors',
      description:
        'Visitors who skim quickly to judge her work. They need to find her clips and resume fast and come away trusting her.',
    },
  ],
  decisions: [
    {
      title: 'Translate her references into an editorial identity',
      why:
        'Nikole’s Pinterest board included magazine-like compositions, oversized type, serif and script pairings, and cream backgrounds alongside bolder colors and collage layouts. Those references gave us a range to explore in Figma, and we used her feedback to narrow the typography, color and layout.\n\nThe designs move from a stark white page with a bold sans-serif name, to a warm cream page with a serif masthead, to a full bio beside a photo with a dark section below. The final site carries through the expressive typography and cream backgrounds, with a serif nameplate and script section headings. Simple article lists and project grids give her work a clear structure within that visual direction.',
      media: {
        type: 'image',
        src: 'v2-about-band.webp',
        alt: 'Figma frame of the About page in the second direction: cream background, a serif NIKOLE RAJGOR masthead, a circular headshot overlapping a brown band, and the nav About, Journalism, Resume, Creative.',
      },
      caption: 'The second Figma direction: cream, serif and a circular headshot.',
    },
    {
      title: 'Make the name a newspaper masthead',
      why:
        'The journalism page opens with NIKOLE RAJGOR in a widely spaced Playfair Display serif, with JOURNALIST beneath it. That nameplate connects the visual identity to her profession, while the charcoal background and cream text carry the editorial direction into the article list.\n\nThe serif arrived in the second Figma direction, replacing the bold sans-serif of the first. Pairing it with a script Publications heading gives the page the expressive typography she was drawn to in her references.',
      media: {
        type: 'image',
        src: 'final-journalism.webp',
        alt: 'Finished Journalism page: a cream serif nameplate and script Publications heading above a searchable article list on charcoal.',
      },
      caption: 'The shipped Journalism page puts the masthead and editorial typography in context.',
    },
    {
      title: 'Give journalism and creative work separate homes',
      why:
        'Her portfolio needs to represent both reporting and creative production. Journalism uses article rows with headlines, excerpts and dates; Creative uses image-led tiles with a title and her role. Separate pages let each kind of work use a format suited to its content, while the shared navigation keeps both easy to find.\n\nCreative wasn’t in the first Figma direction, which had only About, Journalism and Resume. It became its own nav item in the second. The later About direction introduced Highlights to bring selected work onto her introduction page, and Creative kept its own page in the build.',
      media: {
        type: 'image',
        src: 'final-creative.webp',
        alt: 'Finished Creative page: a two-column grid of image-led projects, each labeled with its title and Nikole’s role.',
      },
      caption: 'Creative work has its own page and shows her contribution to each project.',
    },
    {
      title: 'Keep the design open while building',
      why:
        'I continued refining the design with Nikole’s feedback during development, using the Figma directions as a starting point. The shipped journalism page brings the serif masthead together with a dark charcoal background and cream text. The contact form explored in the designs was left out of the final site.',
    },
    {
      title: 'Keep her content in a database, not in the code',
      why:
        'The portfolio needs to keep up with her work after launch. I stored articles, creative pieces, her headshot, bio and resume in Supabase and built a separate private admin app to manage them. Nikole can add, remove and update her content without asking me to edit the code or redeploy the public site.\n\nKeeping content editing separate from the public presentation lets her maintain the portfolio while preserving the layouts we designed. The working admin already supports that independence; its interface redesign is ongoing.',
    },
    {
      title: 'Admin v1 to v2: from plain forms to a reporter’s memo journal',
      why: 'TODO',
    },
    {
      title: 'Ongoing: refine the editing experience',
      why:
        'The current redesign explores a Copy Desk direction: a cream workspace, serif headings and a burgundy accent. An article-editing screen groups the headline, description, publication date, link, outlet, image and category in one form, with a clear Save Changes action.\n\nThis is a local mock with fictional content, not a capture of the admin Nikole currently uses. It has not been tested with her, so I’m treating it as a design direction to evaluate rather than a demonstrated usability improvement.',
      media: {
        type: 'image',
        src: 'admin-redesign-mock.webp',
        alt: 'In-progress admin mock with fictional content: an Edit Article form beside navigation for Home, Articles, Creatives and Site Content, with a burgundy Save Changes button.',
      },
      caption: 'In-progress local mock with fictional content and a placeholder account. This redesign has not been user-tested or shipped.',
    },
  ],
  process: [
    {
      label: 'Before: Nikole’s existing Wix portfolio',
      src: 'before-wix.webp',
      alt: 'Previous Wix portfolio homepage with Home, About Me, Work, Resume, Contact and Blog navigation, a Nikole (with a K) introduction, and Recent & Highlights below.',
    },
    {
      label: 'First direction: white and sans-serif',
      src: 'v1-about-hero.webp',
      alt: 'Figma frame of the first About direction: white background, a bold sans-serif NIKOLE RAJGOR, a gray image placeholder and a contact form.',
    },
    {
      label: 'Second direction: cream, serif and a circular headshot',
      src: 'v2-about-band.webp',
      alt: 'Figma frame of the second About direction: cream background, a serif NIKOLE RAJGOR masthead and a circular headshot over a brown band.',
    },
    {
      label: 'Third direction: bio and Highlights, with the earlier headshot',
      src: 'v3-about-bio-highlights.webp',
      alt: 'Figma frame of the third About direction: a headshot beside a full bio, then a dark Highlights section with article cards.',
    },
  ],
  finalDesign: {
    text:
      'The shipped site keeps the serif masthead and the cream and charcoal pairing. Journalism is a dark, searchable article list with headlines, excerpts, dates, thumbnails and outlet labels where provided. Creative is a two-column grid of her video and production work with her role on each piece. About, Journalism, Creative and Resume remain accessible in the navigation on desktop and mobile.',
    media: [
      {
        type: 'image',
        src: 'final-journalism.webp',
        alt: 'The live Journalism page: a cream serif NIKOLE RAJGOR masthead on charcoal, a script Publications heading, a search field, and article cards with an outlet label, headline, excerpt, date and thumbnail.',
      },
      {
        type: 'image',
        src: 'final-creative.webp',
        alt: 'The live Creative page: the serif masthead on cream, a script Creative heading, and a two-column grid of project tiles, each with a title and her role.',
      },
      {
        type: 'image',
        src: 'final-about-mobile.webp',
        alt: 'The live About page on a phone: the masthead wrapped onto two lines, navigation links, and a large portrait below.',
      },
    ],
  },
  links: [
    { label: 'Visit the finished site', href: 'https://nikolerajgor.netlify.app/' },
    { label: 'View the previous Wix site', href: 'https://nikolerajgor1.wixsite.com/nikolewithak' },
    { label: 'View Nikole’s inspiration board', href: 'https://www.pinterest.com/nikolerxse/portfolio-website-design/' },
  ],
  outcome:
    'Nikole has a live portfolio that brings her journalism, creative work and resume together. Through the private admin app, she can add, remove and update her articles and creative projects, and change her bio, headshot and resume without asking me to edit the code.\n\nShe was admitted to grad school and uses the site to promote her work. The existing admin gives her control over the content today; its redesign is still in progress.',
  reflection:
    'This was my first project with a personal client, and it taught me how closely consulting, freelance development and product design connect. I had to translate someone else’s references and goals into a site that represented her work and made sense for her audience. The Pinterest references gave us something concrete to discuss, and her feedback helped shape the design from Figma through development.\n\nThe project also expanded how I think about delivery. Alongside the public portfolio, I needed to consider how Nikole would keep it current herself. Giving her control over the content became an important part of the product, and the ongoing admin redesign is a chance to improve that editing experience.\n\nFor my next client project, I would make the scope, feedback checkpoints and handoff expectations clearer at the start. I would also bring content-management tasks into the early design conversations, so the experience of maintaining the site gets attention alongside the experience of visiting it.',
}
