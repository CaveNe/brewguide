export const APP_CONFIG = {
  name: 'PWA Stack',
  version: '1.0.0',
  description: 'A modern PWA stack built with Vite + React + TypeScript',
  author: 'Developer',
  email: 'developer@example.com',
  website: 'https://example.com'
}

export const PWA_CONFIG = {
  themeColor: '#2C1810',
  backgroundColor: '#F5F1E8',
  display: 'standalone',
  orientation: 'portrait' as const,
  scope: '/',
  startUrl: '/',
  offlinePage: '/offline.html'
}

export const SOCIAL_LINKS = {
  github: 'https://github.com/your-username',
  twitter: 'https://twitter.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username'
}

export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'About', href: '/about', icon: 'info' },
  { label: 'Contact', href: '/contact', icon: 'mail' },
  { label: 'Settings', href: '/settings', icon: 'settings' }
]

export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  },
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }
}
