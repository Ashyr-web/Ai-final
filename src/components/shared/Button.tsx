import React from 'react'
import clsx from 'clsx'

type Props = {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  small?: boolean
}

export default function Button({ children, href, onClick, variant = 'ghost', small }: Props) {
  const base = 'btn'
  const size = small ? 'py-2 px-3 text-sm' : 'py-3 px-5 text-base'
  const style =
    variant === 'primary'
      ? 'bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-md hover:shadow-lg'
      : 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50'
  const className = clsx(base, size, style, 'rounded-md')

  if (href) {
    return (
      <a href={href} className={className} onClick={onClick} aria-label={typeof children === 'string' ? children : undefined}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  )
}