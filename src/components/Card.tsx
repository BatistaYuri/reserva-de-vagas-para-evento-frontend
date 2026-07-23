import type { ComponentPropsWithoutRef } from 'react'

type CardProps = ComponentPropsWithoutRef<'div'> & {
  interactive?: boolean
}

export function Card({ children, className, interactive = false, ...divProps }: CardProps) {
  const classes = ['card', interactive ? 'card--interactive' : '', className ?? ''].filter(Boolean).join(' ')

  return (
    <div className={classes} {...divProps}>
      {children}
    </div>
  )
}
