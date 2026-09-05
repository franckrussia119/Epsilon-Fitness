export type Program = {
  slug: string
  name: string
  tagline: string
  description: string
  image: string
  benefits: string[]
  intensity: number
}

export const PROGRAMS: Program[] = [
  { slug: 'power-lift', name: 'Power Lift', tagline: 'Build Muscle', intensity: 5, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=80', description: 'Our signature strength program built around progressive overload and Olympic lifting fundamentals. Coached by our Head of Strength & Conditioning.', benefits: ['Progressive strength programming', 'Olympic lift technique coaching', 'Small class sizes for form correction', 'Strength benchmarks tracked every cycle'] },
  { slug: 'functional-fire', name: 'Functional Fire', tagline: 'Move Better', intensity: 5, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80', description: 'High-output functional training that builds real-world strength, mobility, and conditioning in one session.', benefits: ['Full-body functional movement patterns', 'Metabolic conditioning built in', 'Scalable for all fitness levels', 'Combines strength and cardio'] },
  { slug: 'cardio-inferno', name: 'Cardio Inferno', tagline: 'Burn More', intensity: 4, image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=900&q=80', description: 'A high-intensity interval format designed to torch calories and build serious cardiovascular capacity.', benefits: ['Heart-rate zone training', 'Interval-based fat burning', 'Music-synced high-energy format', 'Progress tracked via wearable integration'] },
  { slug: 'boxing-fury', name: 'Boxing Fury', tagline: 'Train With Purpose', intensity: 5, image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=900&q=80', description: 'Championship-style boxing conditioning that builds fight-ready fitness — no experience necessary.', benefits: ['Technique-first coaching', 'Full-body conditioning', 'Stress relief through controlled intensity', 'Pad work and bag work combinations'] },
  { slug: 'yoga-flow', name: 'Yoga Flow', tagline: 'Mind & Body', intensity: 2, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=80', description: 'A challenging vinyasa practice built for athletes — deep stretching, breathwork, and mental recovery.', benefits: ['Improves mobility and flexibility', 'Reduces injury risk from heavy training', 'Mental recovery and stress reduction', 'Suitable alongside any training split'] },
  { slug: 'personal-training', name: 'Personal Training', tagline: 'One-on-One Coaching', intensity: 4, image: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=900&q=80', description: 'Fully personalized coaching built around your specific goals, schedule, and starting point.', benefits: ['Personalized goal assessment', 'Custom workout programming', 'Ongoing progress tracking', 'Nutrition guidance included'] },
]

export function getProgramBySlug(slug: string) {
  return PROGRAMS.find((p) => p.slug === slug)
}
