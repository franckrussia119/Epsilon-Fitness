// Admin page forms: which fields can be edited, with labels and help texts.
import { type Section, img, text, area, url, email, strings, list, at } from '@/cms/types'

const td = [text('title', 'Title'), area('desc', 'Description')]
const header = (k: string) => img(k, 'Top photo of the page')

export const ITEM_TEMPLATES: Record<string, unknown> = {
  'home.stats': { value: '', label: '' },
  'home.testimonials': { quote: '', name: '', detail: '' },
  'trainers.items': { slug: '', name: '', role: '', specialty: '', bio: '', image: { src: '', pos: 'center 20%', alt: '' }, certifications: [], quote: '', instagram: '' },
}

export const SECTIONS: Section[] = [
  {
    id: 'site', label: 'Gym & contact', page: '/contact',
    intro: 'Name, phone, email, address, hours and social links. They appear in the top bar, footer and contact page.',
    fields: [
      text('site.name', 'Gym name'),
      text('site.shortName', 'Logo text', 'Short name shown next to the logo, e.g. EPSILON.'),
      text('site.tagline', 'Slogan'),
      area('site.description', 'Short description', 'Footer and Google results.'),
      text('site.announcement', 'Top bar message', 'e.g. NEW: 6AM CLASSES. Leave empty to show only the contact details.'),
      text('site.phone', 'Phone'),
      text('site.whatsapp', 'WhatsApp number (optional)', 'With country code. Adds a WhatsApp button.'),
      email('site.email', 'Email', 'Form messages are also sent here when email is set up.'),
      area('site.address', 'Address'),
      text('site.hours', 'Opening hours'),
      text('site.mapQuery', 'Map location', 'Address or place name for the map on the contact page. Leave empty to hide the map.'),
      text('site.ctaLabel', 'Main button text'),
      url('site.social.instagram', 'Instagram link', 'Full address starting with https://. Leave empty to hide.'),
      url('site.social.facebook', 'Facebook link'),
      url('site.social.tiktok', 'TikTok link'),
      url('site.social.youtube', 'YouTube link'),
      url('site.social.x', 'X (Twitter) link'),
      url('site.url', 'Website address'),
    ],
  },
  {
    id: 'home', label: 'Home page', page: '/',
    fields: [
      ...at('home.hero', [img('image', 'Banner photo', 'Wide photo, at least 1920 px.'), text('tag', 'Banner: small line'), text('title', 'Banner: title, line 1'), text('title2', 'Banner: title, line 2'), area('text', 'Banner: text'), text('primary', 'Banner: main button'), text('secondary', 'Banner: second button')]),
      list('home.quick', 'Quick links under the banner', 'link', [text('title', 'Title'), text('desc', 'Text'), text('link', 'Goes to', 'e.g. /classes, /pricing, /programs')]),
      ...at('home.about', [img('image', 'About: photo'), text('tag', 'About: small line'), text('title', 'About: title'), strings('paragraphs', 'About: paragraphs', 'paragraph'), strings('checklist', 'About: check list', 'point')]),
      list('home.stats', 'Figures', 'figure', [text('value', 'Figure', 'e.g. 1,200+'), text('label', 'Label', 'e.g. Members')], { titleKey: 'label', hint: 'Only real figures. Hidden while empty.' }),
      text('home.programsTag', 'Programs: small line'), text('home.programsTitle', 'Programs: title', 'The programs themselves are in the "Programs" tab.'),
      ...at('home.featured', [img('image', 'Featured program: photo'), text('tag', 'Featured: small line'), text('title', 'Featured: title'), area('text', 'Featured: text'), strings('points', 'Featured: points', 'point'), text('button', 'Featured: button'), text('link', 'Featured: button goes to', 'e.g. /programs/personal-training')]),
      text('home.trainersTag', 'Trainers: small line'), text('home.trainersTitle', 'Trainers: title', 'Shown once trainers are added in the "Trainers" tab.'),
      text('home.whyTag', '"Why us": small line'), text('home.whyTitle', '"Why us": title'),
      list('home.why', '"Why us" points', 'point', td),
      text('home.testimonialsTag', 'Testimonials: small line'), text('home.testimonialsTitle', 'Testimonials: title'),
      list('home.testimonials', 'Member testimonials', 'testimonial', [area('quote', 'Quote'), text('name', 'Name'), text('detail', 'Detail', 'e.g. Member since 2024 · Lost 12 kg')], { titleKey: 'name', hint: 'Only real quotes, with the member’s permission. Hidden while empty.' }),
      ...at('home.cta', [img('image', 'Final band: photo'), text('title', 'Final band: title'), area('text', 'Final band: text')]),
    ],
  },
  {
    id: 'programs', label: 'Programs', page: '/programs',
    fields: [
      list('programs.items', 'Programs', 'program', [text('name', 'Name'), text('slug', 'Web address', 'Short, lowercase, no spaces, e.g. power-lift. Leave empty to make it from the name.'), text('tagline', 'Short tagline'), img('image', 'Photo'), area('description', 'Description'), strings('benefits', 'What to expect', 'point')], { titleKey: 'name' }),
      header('programs.headerImage'),
    ],
  },
  {
    id: 'trainers', label: 'Trainers', page: '/trainers',
    intro: 'The Trainers page and menu link appear once at least one trainer is added.',
    fields: [
      list('trainers.items', 'Trainers', 'trainer', [text('name', 'Name'), text('slug', 'Web address', 'Leave empty to make it from the name.'), text('role', 'Role', 'e.g. Head Coach'), text('specialty', 'Specialty'), img('image', 'Photo'), area('bio', 'Biography'), strings('certifications', 'Certifications', 'certification'), text('quote', 'Personal motto (optional)'), url('instagram', 'Instagram link (optional)')], { titleKey: 'name' }),
      header('trainers.headerImage'),
    ],
  },
  {
    id: 'classes', label: 'Class timetable', page: '/classes',
    fields: [
      list('classes.items', 'Classes', 'class', [text('day', 'Day', 'Monday, Tuesday, … Sunday'), text('time', 'Time', 'e.g. 06:00 AM'), text('name', 'Class name'), text('coach', 'Coach (optional)'), text('duration', 'Duration', 'e.g. 60 min'), text('intensity', 'Intensity', '1 (gentle) to 5 (very intense)')], { titleKey: 'name' }),
      area('classes.intro', 'Text above the timetable (optional)'),
      header('classes.headerImage'),
    ],
  },
  {
    id: 'pricing', label: 'Memberships & prices', page: '/pricing',
    fields: [
      list('pricing.plans', 'Membership plans', 'plan', [text('name', 'Name'), text('price', 'Price', 'e.g. 25,000 FCFA. Leave empty to show "Ask us".'), text('period', 'Period', 'e.g. per month'), text('highlighted', 'Mark as "Most popular"', 'Type yes to highlight this plan.'), strings('features', 'Included', 'feature')], { titleKey: 'name' }),
      text('pricing.note', 'Note under the plans'),
      header('pricing.headerImage'),
    ],
  },
  {
    id: 'gallery', label: 'Gallery', page: '/gallery',
    fields: [list('gallery.images', 'Photos', 'photo', [img('', 'Photo')], { titleKey: 'alt' }), header('gallery.headerImage')],
  },
  {
    id: 'blog', label: 'Blog', page: '/blog',
    fields: [
      text('blog.tag', 'Small line'), text('blog.title', 'Title'),
      list('blog.posts', 'Articles', 'article', [text('title', 'Title'), text('slug', 'Web address', 'Leave empty to make it from the title.'), text('category', 'Category'), text('date', 'Date', 'e.g. August 2026'), img('image', 'Photo'), area('excerpt', 'Summary'), strings('content', 'Text', 'paragraph')]),
    ],
  },
  {
    id: 'about', label: 'About page', page: '/about',
    fields: [header('about.headerImage'), img('about.image', 'Photo'), text('about.tag', 'Small line'), text('about.title', 'Title'), strings('about.paragraphs', 'Paragraphs', 'paragraph'), list('about.values', 'Mission, vision, values', 'item', td)],
  },
  {
    id: 'contact', label: 'Contact & join pages', page: '/contact',
    fields: [
      text('contact.tag', 'Contact: small line'), text('contact.title', 'Contact: title'), text('contact.formTitle', 'Contact: form title'), area('contact.success', 'Contact: message after sending'),
      text('join.tag', 'Join page: small line'), text('join.title', 'Join page: title'), area('join.text', 'Join page: text'), area('join.success', 'Join page: message after sending'),
    ],
  },
  {
    id: 'legal', label: 'Privacy & terms', page: '/privacy',
    fields: [strings('legal.privacy', 'Privacy policy', 'paragraph'), strings('legal.terms', 'Terms of service', 'paragraph')],
  },
]
