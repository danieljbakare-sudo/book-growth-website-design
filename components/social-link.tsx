import { MessageCircle, Share2 } from 'lucide-react'
import { SOCIAL_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

const META = {
  whatsapp: { label: 'WhatsApp', icon: MessageCircle },
  facebook: { label: 'Facebook', icon: Share2 },
} as const

export function SocialLink({ network, className }: { network: keyof typeof META; className?: string }) {
  const { label, icon: Icon } = META[network]
  const url = SOCIAL_LINKS[network]

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cn('inline-flex items-center gap-3 hover:underline', className)}>
        <Icon className="size-4" aria-hidden />
        {label}
      </a>
    )
  }

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <Icon className="size-4" aria-hidden />
      <span>
        {label} <span className="opacity-75">(placeholder, link coming soon)</span>
      </span>
    </span>
  )
}
