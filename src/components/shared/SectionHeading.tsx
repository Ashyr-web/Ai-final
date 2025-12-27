import React from 'react'

type Props = {
  eyebrow?: string
  title: string
  children?: React.ReactNode
}

export default function SectionHeading({ eyebrow, title, children }: Props) {
  return (
    <div>
      {eyebrow && <div className="text-sm font-semibold text-sky-700">{eyebrow}</div>}
      <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h2>
      {children && <p className="mt-3 text-slate-600 max-w-2xl">{children}</p>}
    </div>
  )
}