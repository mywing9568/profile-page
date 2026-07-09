export type SocialLink = {
  label: string
  href: string
  icon: 'github' | 'x' | 'email'
}

export type Profile = {
  name: string
  title: string
  location: string
  bio: string
  skills: string[]
  links: SocialLink[]
}

// Edit this file to customize the profile page content.
export const profile: Profile = {
  name: 'Jordan Rivera',
  title: 'Frontend Engineer',
  location: 'Remote',
  bio: 'I build fast, accessible web interfaces and enjoy turning rough ideas into polished products. Currently focused on React, TypeScript, and design systems.',
  skills: [
    'React',
    'TypeScript',
    'Vite',
    'Node.js',
    'CSS',
    'Accessibility',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
    { label: 'X', href: 'https://x.com/', icon: 'x' },
    { label: 'Email', href: 'mailto:hello@example.com', icon: 'email' },
  ],
}
