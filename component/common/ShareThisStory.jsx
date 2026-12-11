import React from 'react'
import { useRouter } from 'next/router'
import { SocialIconRow } from '@/component/common/SocialLinks'

const SHARE_ORIGIN = 'https://merckmorethanamother.com'

export default function ShareThisStory({
  label = 'Share this story on:',
  title = '',
  url = '',
  className = 'my-6 flex flex-wrap items-center gap-2.5',
}) {
  const router = useRouter()
  const resolvedUrl = url || `${SHARE_ORIGIN}${router.asPath || ''}`
  const encodedUrl = encodeURIComponent(resolvedUrl)
  const encodedTitle = encodeURIComponent(title || '')

  const shareLinks = [
    {
      name: 'Share on Facebook',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: 'https://cdn.simpleicons.org/facebook/ffffff',
      bg: 'bg-[#1877F2]',
    },
    {
      name: 'Share on X',
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: 'https://cdn.simpleicons.org/x/ffffff',
      bg: 'bg-black',
    },
    {
      name: 'Share on LinkedIn',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      bg: 'bg-[#0A66C2]',
      customIcon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-[13px] w-[13px] text-white"
          aria-hidden="true"
        >
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      ),
    },
    {
      name: 'Share on WhatsApp',
      url: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      icon: 'https://cdn.simpleicons.org/whatsapp/ffffff',
      bg: 'bg-[#25D366]',
    },
  ]

  return (
    <div className={className}>
      <span className="text-[14px] font-medium text-[#171717]">{label}</span>
      <SocialIconRow links={shareLinks} sizeClass="h-[24px] w-[24px]" />
    </div>
  )
}
