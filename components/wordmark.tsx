import { cn } from '@/lib/utils'

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex flex-col font-serif text-2xl font-semibold leading-none tracking-tight', className)}>
      <span>Book</span>
      <span>
        Growth<span className="text-rose">.</span>
      </span>
    </span>
  )
}
