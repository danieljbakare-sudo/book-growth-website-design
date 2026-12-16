import { MessageCircle, Share2 } from 'lucide-react'
import { SOCIAL_LINKS, WHATSAPP_DISPLAY } from '@/lib/site'
import { cn } from '@/lib/utils'

const META = {
  whatsapp: { label: 'WhatsApp', text: WHATSAPP_DISPLAY, icon: MessageCircle },
  facebook: { label: 'Facebook', text: 'Facebook', icon: Share2 },
} as const

export function SocialLink({ network, className }: { network: keyof typeof META; className?: string }) {
  const { label, text, icon: Icon } = META[network]
  const url = SOCIAL_LINKS[network]

  if (!url) return null

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${text} (opens in a new tab)`}
      className={cn('inline-flex items-center gap-3 hover:underline', className)}
    >
      <Icon className="size-4" aria-hidden />
      {text}
    </a>
  )
}
