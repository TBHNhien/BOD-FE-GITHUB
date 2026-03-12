import * as React from 'react'
import { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  startIcon?: React.ReactNode
  endIcon?: LucideIcon
  isSvgIcon?: boolean
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'date' | 'file'
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type = 'text', startIcon, endIcon, isSvgIcon, ...props },
    ref
  ) => {
    const StartIcon = startIcon
    const EndIcon = endIcon

    return (
      <div className="relative flex-1">
        {StartIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 transform">
            {StartIcon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-4 py-2 text-sm  ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-gray-ed disabled:opacity-50',
            startIcon ? 'pl-10' : '',
            endIcon ? 'pr-10' : '',
            type === 'password' ? '[&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden' : '',
            className
          )}
          ref={ref}
          {...props}
        />
        {EndIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 transform">
            <EndIcon className="text-muted-foreground" size={18} />
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
