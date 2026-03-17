import * as React from 'react'
import { cn } from '@/lib/utils'

const Typography = React.forwardRef<
    HTMLHeadingElement | HTMLParagraphElement,
    React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement> & { variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'lead' | 'large' | 'small' | 'muted' }
>(({ className, variant = 'p', ...props }, ref) => {
    const isHeader = variant.startsWith('h')
    const Comp = isHeader ? variant : 'p'

    const variants = {
        h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl text-text-main',
        h2: 'scroll-m-20 border-b border-border-dim pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0 text-text-main',
        h3: 'scroll-m-20 text-2xl font-semibold tracking-tight text-text-main',
        h4: 'scroll-m-20 text-xl font-semibold tracking-tight text-text-main',
        p: 'leading-7 [&:not(:first-child)]:mt-6 text-text-main opacity-90',
        lead: 'text-xl text-text-muted',
        large: 'text-lg font-semibold text-text-main',
        small: 'text-sm font-medium leading-none text-text-main',
        muted: 'text-sm text-text-muted',
    }

    const Tag = Comp as any

    return (
        <Tag
            ref={ref}
            className={cn(variants[variant], className)}
            {...props}
        />
    )
})
Typography.displayName = 'Typography'

export { Typography }
