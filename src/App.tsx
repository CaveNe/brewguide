import React from 'react'
import { motion } from 'framer-motion'
import { Coffee, Zap, Smartphone } from 'lucide-react'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-crema">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-espresso" />
              <h1 className="text-2xl font-serif font-semibold text-espresso">
                PWA Stack
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-charcoal hover:text-espresso transition-colors">
                Home
              </a>
              <a href="#" className="text-charcoal hover:text-espresso transition-colors">
                About
              </a>
              <a href="#" className="text-charcoal hover:text-espresso transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-espresso mb-6">
              Modern PWA Stack
            </h2>
            <p className="text-xl text-charcoal mb-8 max-w-3xl mx-auto">
              Built with Vite + React + TypeScript, featuring Tailwind CSS, Framer Motion, 
              and PWA capabilities for a seamless web experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Get Started
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-serif font-bold text-espresso mb-4">
              Built for Performance
            </h3>
            <p className="text-lg text-charcoal max-w-2xl mx-auto">
              Every aspect of this stack is optimized for modern web development
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card text-center"
            >
              <Zap className="h-12 w-12 text-espresso mx-auto mb-4" />
              <h4 className="text-xl font-serif font-semibold mb-3">
                Lightning Fast
              </h4>
              <p className="text-charcoal">
                Vite provides instant hot module replacement and optimized builds
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card text-center"
            >
              <Smartphone className="h-12 w-12 text-espresso mx-auto mb-4" />
              <h4 className="text-xl font-serif font-semibold mb-3">
                PWA Ready
              </h4>
              <p className="text-charcoal">
                Full Progressive Web App support with offline capabilities
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card text-center"
            >
              <Coffee className="h-12 w-12 text-espresso mx-auto mb-4" />
              <h4 className="text-xl font-serif font-semibold mb-3">
                Developer Experience
              </h4>
              <p className="text-charcoal">
                TypeScript, ESLint, Prettier, and modern tooling out of the box
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-espresso text-crema py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-serif mb-2">PWA Stack</p>
          <p className="text-latte">
            Built with ❤️ using modern web technologies
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
