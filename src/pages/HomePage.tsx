import React from 'react'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import Card from '../components/Card'
import { Coffee, Zap, Smartphone, Heart } from 'lucide-react'

const HomePage: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Vite provides instant hot module replacement and optimized builds for superior development experience.'
    },
    {
      icon: Smartphone,
      title: 'PWA Ready',
      description: 'Full Progressive Web App support with offline capabilities and install prompts.'
    },
    {
      icon: Heart,
      title: 'Developer Experience',
      description: 'TypeScript, ESLint, Prettier, and modern tooling configured out of the box.'
    }
  ]

  return (
    <div className="min-h-screen bg-crema">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-espresso mb-6">
              Modern PWA Stack
            </h1>
            <p className="text-xl text-charcoal mb-8 max-w-3xl mx-auto text-balance">
              Built with Vite + React + TypeScript, featuring Tailwind CSS, Framer Motion, 
              and PWA capabilities for a seamless web experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" icon={Coffee}>
                Get Started
              </Button>
              <Button variant="outline">
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-espresso mb-4">
              Built for Performance
            </h2>
            <p className="text-lg text-charcoal max-w-2xl mx-auto">
              Every aspect of this stack is optimized for modern web development
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover>
                  <feature.icon className="h-12 w-12 text-espresso mx-auto mb-4" />
                  <h3 className="text-xl font-serif font-semibold mb-3 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-charcoal text-center">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-serif font-bold text-espresso mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-charcoal mb-8">
              Start your next project with this modern, production-ready PWA stack.
            </p>
            <Button variant="primary" size="lg" icon={Coffee}>
              Start Building
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
