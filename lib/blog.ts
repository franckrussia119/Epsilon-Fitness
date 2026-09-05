export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  content: string[]
  category: string
  date: string
  image: string
}

// PLACEHOLDER ARTICLES — replace with real content when available.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'progressive-overload-explained',
    title: 'Progressive Overload: The One Principle That Actually Builds Strength',
    excerpt: 'Why gradually increasing training demands is the single most important variable in any strength program.',
    category: 'Training',
    date: 'August 2026',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    content: [
      'Of all the training principles thrown around gym floors, progressive overload is the one backed by the most consistent evidence — and also the most commonly misunderstood.',
      'At its core, it simply means giving your body a reason to adapt: more weight, more reps, more sets, or better technique over time. Without that gradual increase in demand, plateaus are inevitable.',
      'The mistake most lifters make is trying to overload everything at once. Pick one variable to progress at a time, track it consistently, and let the results compound.',
    ],
  },
  {
    slug: 'protein-timing-myths',
    title: 'Protein Timing: Separating Fact From Gym Folklore',
    excerpt: 'The research on post-workout "anabolic windows" is more forgiving than most people think.',
    category: 'Nutrition',
    date: 'July 2026',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
    content: [
      'The idea of a narrow post-workout window where protein intake matters most has been popularized for years, but more recent research shows that window is far wider than once believed.',
      'What actually matters more is your total daily protein intake relative to your training volume and goals — hitting that target consistently outweighs precise timing.',
      'That said, having a convenient protein source on hand after training still helps most people simply hit their targets more reliably, which is where the real benefit lies.',
    ],
  },
  {
    slug: 'recovery-is-training-too',
    title: 'Recovery Is Part of Your Training, Not a Break From It',
    excerpt: 'Why skipping recovery days undermines the very adaptations you\'re training for.',
    category: 'Wellness',
    date: 'June 2026',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    content: [
      'Muscle isn\'t built in the gym — it\'s built during recovery, when your body repairs the microscopic damage caused by training.',
      'Sleep quality, in particular, has an outsized effect on recovery, hormone regulation, and even next-session performance. Cutting sleep to train more often is usually counterproductive.',
      'Treat recovery days as an active part of your program, not a guilty afterthought — your results depend on both halves of the equation.',
    ],
  },
]

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug)
}
