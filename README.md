# PWA Stack

A modern Progressive Web App stack built with **Vite + React + TypeScript**, featuring Tailwind CSS, Framer Motion, and comprehensive PWA capabilities.

## 🚀 Features

- **React 18** with TypeScript for type safety
- **Vite** for lightning-fast development and optimized builds
- **Tailwind CSS** with custom color palette (espresso/latte/crema/beige/charcoal)
- **Framer Motion** for smooth animations
- **Lucide React** for beautiful icons
- **PWA Ready** with service worker, manifest, and offline support
- **ESLint + Prettier** for code quality
- **Vitest** for testing with jsdom
- **Mobile-first responsive design**

## 🛠️ Tech Stack

### Core
- React 18.2.0
- TypeScript 5.2.2
- Vite 4.5.0

### Styling & UI
- Tailwind CSS 3.3.5
- Google Fonts (Inter + Playfair Display)
- Framer Motion 10.16.4
- Lucide React 0.292.0

### PWA & Performance
- Vite PWA Plugin 0.16.7
- Workbox for service worker
- Optimized caching strategies

### Development Tools
- ESLint 8.53.0
- Prettier (configured)
- Vitest 0.34.6
- Testing Library 13.4.0

## 🎨 Design System

### Colors
- **Espresso**: `#2C1810` - Primary dark color
- **Latte**: `#E8D5C4` - Light brown accent
- **Crema**: `#F5F1E8` - Background color
- **Beige**: `#F0E6D6` - Neutral accent
- **Charcoal**: `#36454F` - Text secondary

### Typography
- **Sans-serif**: Inter (body text)
- **Serif**: Playfair Display (headings)

## 📱 PWA Features

- **Installable**: Add to home screen on mobile and desktop
- **Offline Ready**: Service worker with intelligent caching
- **App Manifest**: Complete PWA configuration
- **Icons**: 192x192 and 512x512 PNG icons
- **Theme Colors**: Branded colors for browser UI

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Build for production:**
```bash
npm run build
```

4. **Preview production build:**
```bash
npm run preview
```

5. **Run tests:**
```bash
npm run test
```

6. **Lint code:**
```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Animated button component
│   └── Card.tsx        # Hoverable card component
├── pages/              # Page components
│   └── HomePage.tsx    # Main landing page
├── hooks/              # Custom React hooks
│   └── usePWA.ts       # PWA installation hook
├── data/               # Constants and configuration
│   └── constants.ts    # App constants
├── styles/             # Global styles
│   └── globals.css     # Tailwind + custom styles
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── test/               # Test files and setup
    ├── setup.ts        # Test environment setup
    └── App.test.tsx    # Component tests
```

## 🔧 Configuration

### Vite PWA
The PWA configuration is in `vite.config.ts` with:
- Auto-updating service worker
- Optimized caching strategies
- Complete web app manifest
- Offline functionality

### Tailwind CSS
Custom configuration in `tailwind.config.js` with:
- Extended color palette
- Custom font families
- Responsive design utilities

### TypeScript
Strict TypeScript configuration with:
- Modern ES2020 target
- React JSX support
- Path aliases (`@` points to `/src`)

## 🎯 Key Components

### Button Component
- Multiple variants (primary, secondary, outline)
- Size options (sm, md, lg)
- Loading states with spinner
- Framer Motion animations
- Icon support

### Card Component
- Hover animations
- Consistent styling
- Motion props support
- Responsive design

### usePWA Hook
- Installation prompt handling
- Online/offline detection
- Installation status tracking
- Automatic PWA registration

## 🌐 Browser Support

- Modern browsers with ES2020 support
- PWA features require HTTPS in production
- Service Worker support required for offline functionality

## 📦 Build Output

The production build includes:
- Optimized and minified assets
- Service worker for offline support
- PWA manifest for installation
- Static assets with proper caching

## 🧪 Testing

- Vitest for unit testing
- jsdom for browser environment simulation
- Testing Library for component testing
- IntersectionObserver mocking for Framer Motion

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run test suite
- `npm run lint` - Check code quality

## 🎨 Styling Approach

- Mobile-first responsive design
- Utility-first with Tailwind CSS
- Custom design tokens for consistency
- Smooth animations with Framer Motion
- Accessible color contrast ratios

## 🔒 Performance

- Code splitting with Vite
- Optimized bundle sizes
- Efficient caching strategies
- Lazy loading ready
- Lighthouse PWA score optimization

---

**Built with ❤️ using modern web technologies**
