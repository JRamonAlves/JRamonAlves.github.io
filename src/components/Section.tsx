import type { ReactNode } from 'react'

interface Props {
  id?: string
  className?: string
  children: ReactNode
  labelledBy?: string
}

export function Section({ id, className = '', children, labelledBy }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`wrap py-[clamp(4rem,9vw,9rem)] ${className}`}>
      {children}
    </section>
  )
}
