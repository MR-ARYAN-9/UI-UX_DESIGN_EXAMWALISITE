import { cn } from '../../lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-semibold rounded-card transition-all duration-300 hover:shadow-soft-lg active:scale-95'
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-indigo-600 text-white hover:scale-105',
    secondary: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    outline: 'border-2 border-white/20 text-white hover:border-white/50',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-12 py-4 text-lg',
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}
