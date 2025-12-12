import React from 'react'
import { motion, MotionProps } from 'framer-motion'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hover?: boolean
  motionProps?: MotionProps
}

const Card: React.FC<CardProps> = ({
  children,
  hover = false,
  className = '',
  motionProps,
  ...props
}) => {
  const baseClasses = 'bg-white rounded-xl shadow-lg p-6 border border-beige'
  const hoverClasses = hover ? 'hover:shadow-xl transition-shadow duration-200' : ''
  const classes = `${baseClasses} ${hoverClasses} ${className}`
  
  const CardComponent = hover ? motion.div : 'div'
  const defaultMotionProps = hover ? {
    whileHover: { y: -4 },
    transition: { duration: 0.2 }
  } : {}
  
  return (
    <CardComponent
      className={classes}
      {...(defaultMotionProps as any)}
      {...(motionProps as any)}
      {...(props as any)}
    >
      {children}
    </CardComponent>
  )
}

export default Card
