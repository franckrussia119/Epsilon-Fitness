// ---------------------------------------------------------------------------
// Default content of the site. Everything here can be changed from the admin
// page (/admin); saved changes are stored in DATA_DIR/content.json.
// ---------------------------------------------------------------------------
import type { Img } from '@/cms/types'
import { PROGRAMS } from '@/lib/programs'
import { BLOG_POSTS } from '@/lib/blog'

const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80`
const im = (src: string, alt = '', pos = 'center'): Img => ({ src, pos, alt })
type TD = { title: string; desc: string }

const SCHEDULE: [string, string, string, string, string][] = [
  ['Monday', '06:00 AM', 'Epsilon Dark', '60 min', '5'], ['Monday', '08:30 AM', 'Power Lift', '60 min', '5'], ['Monday', '12:00 PM', 'Cardio Inferno', '45 min', '4'], ['Monday', '05:30 PM', 'Yoga Flow', '60 min', '2'], ['Monday', '07:00 PM', 'Boxing Fury', '60 min', '5'],
  ['Tuesday', '06:00 AM', 'Cycle Surge', '45 min', '4'], ['Tuesday', '08:30 AM', 'Functional Fire', '60 min', '5'], ['Tuesday', '12:00 PM', 'Stretch & Recover', '60 min', '1'], ['Tuesday', '05:30 PM', 'Power Lift', '60 min', '5'], ['Tuesday', '07:00 PM', 'Epsilon Dark', '60 min', '5'],
  ['Wednesday', '06:00 AM', 'Epsilon Dark', '60 min', '5'], ['Wednesday', '08:30 AM', 'Power Lift', '60 min', '5'], ['Wednesday', '12:00 PM', 'Cardio Inferno', '45 min', '4'], ['Wednesday', '05:30 PM', 'Yoga Flow', '60 min', '2'], ['Wednesday', '07:00 PM', 'Boxing Fury', '60 min', '5'],
  ['Thursday', '06:00 AM', 'Cycle Surge', '45 min', '4'], ['Thursday', '08:30 AM', 'Functional Fire', '60 min', '5'], ['Thursday', '12:00 PM', 'Stretch & Recover', '60 min', '1'], ['Thursday', '05:30 PM', 'Power Lift', '60 min', '5'], ['Thursday', '07:00 PM', 'Epsilon Dark', '60 min', '5'],
  ['Friday', '06:00 AM', 'Epsilon Dark', '60 min', '5'], ['Friday', '08:30 AM', 'Power Lift', '60 min', '5'], ['Friday', '12:00 PM', 'Cardio Inferno', '45 min', '4'], ['Friday', '05:30 PM', 'Yoga Flow', '60 min', '2'], ['Friday', '07:00 PM', 'Boxing Fury', '60 min', '5'],
  ['Saturday', '08:00 AM', 'Cycle Surge', '45 min', '4'], ['Saturday', '09:30 AM', 'Power Lift', '60 min', '5'], ['Saturday', '11:00 AM', 'Epsilon Dark', '60 min', '5'], ['Saturday', '01:00 PM', 'Yoga Flow', '60 min', '2'],
  ['Sunday', '08:30 AM', 'Functional Fire', '60 min', '5'], ['Sunday', '10:00 AM', 'Stretch & Recover', '60 min', '1'], ['Sunday', '11:30 AM', 'Epsilon Dark', '60 min', '5'],
]

export const DEFAULT_CONTENT = {
  site: {
    name: 'Epsilon Fitness',
    shortName: 'EPSILON',
    tagline: 'Train Hard. Live Strong.',
    description: 'Strength and conditioning gym with expert coaching, immersive class formats and a community built for real results.',
    announcement: 'TRAIN HARD. LIVE STRONG.',
    phone: '',
    whatsapp: '',
    email: 'info@epsilonfitness.com',
    address: '',
    hours: 'Mon – Fri: 5:00 AM – 11:00 PM | Sat – Sun: 6:00 AM – 9:00 PM',
    mapQuery: '',
    ctaLabel: 'Join Now',
    url: 'https://epsilonfitness.com',
    social: { instagram: '', facebook: '', tiktok: '', youtube: '', x: '' },
  },

  home: {
    hero: {
      image: im(U('photo-1517836357463-d25dfeac3438', 1920), 'Athlete lifting weights'),
      tag: 'Train • Perform • Transform',
      title: 'Build A Stronger',
      title2: 'Version of You',
      text: 'Professional coaching, powerful workouts, and a community built to help you achieve your goals.',
      primary: 'Join Now',
      secondary: 'Explore Programs',
    },
    quick: [
      { title: 'Personal Training', desc: 'One-on-one coaching built around your goals.', link: '/programs/personal-training' },
      { title: 'Group Classes', desc: 'Train together. Push harder.', link: '/classes' },
      { title: 'Fitness Programs', desc: 'Programs designed for your goals.', link: '/programs' },
      { title: 'Memberships', desc: 'Flexible plans for every level.', link: '/pricing' },
    ],
    about: {
      image: im(U('photo-1534438327276-14e5300c3a48', 900), 'Gym floor'),
      tag: 'About Epsilon',
      title: 'More Than a Gym. A Community Built for Results.',
      paragraphs: [
        'Epsilon Fitness brings expert coaching, immersive class formats and modern facilities together under one roof — built for people serious about transformation.',
        'Every program is backed by measurable progress tracking, and every member becomes part of a community that pushes each other further.',
      ],
      checklist: ['Qualified coaches', 'Modern equipment', 'Personalised training programs', 'Supportive, results-driven community'],
    },
    stats: [] as { value: string; label: string }[],
    programsTag: 'What We Offer',
    programsTitle: 'Our Programs',
    featured: {
      image: im(U('photo-1571731956672-f2b94d7dd0cb', 900), 'Personal training session'),
      tag: 'Featured Program',
      title: 'Transform Your Body. Transform Your Mind.',
      text: 'Our Personal Training program pairs you with a dedicated coach for fully personalised programming, nutrition guidance and progress tracking every step of the way.',
      points: ['Personalised coaching', 'Progressive training', 'Nutrition guidance', 'Performance tracking'],
      button: 'Start Training',
      link: '/programs/personal-training',
    },
    trainersTag: 'Our Team',
    trainersTitle: 'Meet Our Trainers',
    whyTag: 'Our Promise',
    whyTitle: 'Why Train With Us?',
    why: [
      { title: 'Expert Coaches', desc: 'Qualified professionals who coach technique first.' },
      { title: 'Modern Equipment', desc: 'Equipment maintained to a high standard.' },
      { title: 'Personalised Programs', desc: 'Training built around your goals and starting point.' },
      { title: 'Supportive Community', desc: 'A culture that pushes you further, together.' },
      { title: 'Flexible Memberships', desc: 'Plans that adapt to your schedule and commitment level.' },
      { title: 'Results-Focused Training', desc: 'Every program is designed around measurable progress.' },
    ] as TD[],
    testimonialsTag: 'Testimonials',
    testimonialsTitle: 'What Our Members Say',
    testimonials: [] as { quote: string; name: string; detail: string }[],
    cta: {
      image: im(U('photo-1571902943202-507ec2618e8f', 1600), 'Athlete training'),
      title: 'Your Strongest Self Starts Today',
      text: 'Join a community built for real results — coached, supported and pushed further every session.',
    },
  },

  programs: {
    headerImage: im(U('photo-1571019613454-1cb2f99b2d8b', 1920)),
    items: PROGRAMS.map((p) => ({
      slug: p.slug, name: p.name, tagline: p.tagline, image: im(p.image, p.name),
      description: p.description.replace(' Coached by our Head of Strength & Conditioning.', ''),
      benefits: p.benefits,
    })),
  },

  trainers: {
    headerImage: im(U('photo-1583454110551-21f2fa2afe61', 1920)),
    items: [] as { slug: string; name: string; role: string; specialty: string; bio: string; image: Img; certifications: string[]; quote: string; instagram: string }[],
  },

  classes: {
    headerImage: im(U('photo-1518611012118-696072aa579a', 1920)),
    intro: '',
    items: SCHEDULE.map(([day, time, name, duration, intensity]) => ({ day, time, name, coach: '', duration, intensity })),
  },

  pricing: {
    headerImage: im(U('photo-1534438327276-14e5300c3a48', 1920)),
    note: 'Final rates confirmed during sign-up.',
    plans: [
      { name: 'Basic', price: '', period: 'per month', highlighted: '', features: ['Gym floor access', 'Locker access', 'Selected group classes', 'Standard hours access'] },
      { name: 'Pro', price: '', period: 'per month', highlighted: 'yes', features: ['Full gym access', 'All group classes included', 'Training assessment', 'Extended hours access', 'Guest passes (2/month)'] },
      { name: 'Elite', price: '', period: 'per month', highlighted: '', features: ['Unlimited access', 'All group classes included', 'Monthly personal training session', 'Nutrition guidance', 'Recovery area access', 'Unlimited guest passes'] },
    ],
  },

  gallery: {
    headerImage: im(U('photo-1540497077202-7c8a3999166f', 1920)),
    images: [
      im(U('photo-1534438327276-14e5300c3a48', 800), 'Gym floor with free weights'),
      im(U('photo-1571902943202-507ec2618e8f', 800), 'Weight training area'),
      im(U('photo-1518611012118-696072aa579a', 800), 'Cardio area'),
      im(U('photo-1540497077202-7c8a3999166f', 800), 'Group fitness studio'),
      im(U('photo-1600965962102-9d260a71890d', 800), 'Locker room'),
      im(U('photo-1637666062326-7789cbd82b57', 800), 'Functional training zone'),
      im(U('photo-1549476464-37392f717541', 800), 'Group workout class'),
      im(U('photo-1583454110551-21f2fa2afe61', 800), 'Boxing training area'),
    ] as Img[],
  },

  blog: {
    tag: 'Fitness & Wellness',
    title: 'Latest Articles',
    posts: BLOG_POSTS.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, date: p.date, image: im(p.image, p.title), content: p.content })),
  },

  about: {
    headerImage: im(U('photo-1571902943202-507ec2618e8f', 1920)),
    image: im(U('photo-1517836357463-d25dfeac3438', 900), 'Training floor'),
    tag: 'Our Story',
    title: 'Your Home for Real Results',
    paragraphs: [
      'Epsilon Fitness was built around a simple idea: coaching should be measurable, community should be real, and every session should move you closer to your goal.',
      'Whether you’re chasing a strength milestone, a body composition goal or simply consistency, our programs are built to meet you where you are and push you forward.',
    ],
    values: [
      { title: 'Mission', desc: 'Help every member build a stronger, more capable version of themselves through expert coaching.' },
      { title: 'Vision', desc: 'Set the standard for fitness coaching — measurable results, not just memberships.' },
      { title: 'Values', desc: 'Discipline, community and results guide every program and every session we run.' },
    ] as TD[],
  },

  contact: { tag: 'Visit Us', title: 'Contact Us', formTitle: 'Send Us a Message', success: 'Message sent! Our team will reply within 24 hours.' },
  join: { tag: 'Get Started', title: 'Join Epsilon', text: 'Tell us a little about yourself and our team will contact you to get you started.', success: 'Request received! Our team will contact you within 24 hours to get you started.' },

  legal: {
    privacy: ['Replace this text with your privacy policy, reviewed by a qualified lawyer, before collecting member data.'],
    terms: ['Replace this text with your terms of service, reviewed by a qualified lawyer, covering membership cancellation, liability waivers and injury disclaimers.'],
  },
}

export type Content = typeof DEFAULT_CONTENT
