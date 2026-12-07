import React from 'react'

interface XevelLogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export const XevelLogo: React.FC<XevelLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-extrabold tracking-wider text-white select-none ${textSizes[size]} ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <svg
        viewBox="0 0 32 28"
        className={size === 'sm' ? 'h-5 w-6' : size === 'lg' ? 'h-7 w-8' : 'h-6 w-7'}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 3L11.5 14L2 25H8.5L15 17.3L21.5 25H28L18.5 14L28 3H21.5L15 10.7L8.5 3H2Z"
          fill="currentColor"
        />
        <path d="M18.5 14L28 3H22.8L16 11L18.5 14Z" fill="#0070F3" />
      </svg>
      <span>EVEL</span>
    </span>
  )
}
