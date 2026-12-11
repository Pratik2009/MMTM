import React from 'react'

export const SOCIAL_GROUPS = [
  {
    id: 'follow-us',
    label: 'Follow us :',
    links: [
      {
        name: 'Facebook',
        url: 'https://www.facebook.com/merckmorethanamother',
        icon: 'https://cdn.simpleicons.org/facebook/ffffff',
        bg: 'bg-[#1877F2]',
      },
      {
        name: 'X',
        url: 'https://x.com/MerckAndMothers',
        icon: 'https://cdn.simpleicons.org/x/ffffff',
        bg: 'bg-black',
      },
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/mfmorethanamother/',
        icon: 'https://cdn.simpleicons.org/instagram/ffffff',
        bg: 'bg-[#E4405F]',
      },
      {
        name: 'YouTube',
        url: 'https://www.youtube.com/channel/UCMFyBcu8YQgnYv_ecFaPkOg',
        icon: 'https://cdn.simpleicons.org/youtube/ffffff',
        bg: 'bg-[#FF0000]',
      },
      {
        name: 'Threads',
        url: 'https://www.threads.com/@mfmorethanamother',
        icon: 'https://cdn.simpleicons.org/threads/ffffff',
        bg: 'bg-black',
      },
    ],
  },
  {
    id: 'follow-merck-foundation',
    label: 'Follow Merck Foundation :',
    links: [
      {
        name: 'Facebook',
        url: 'https://www.facebook.com/merckfoundation',
        icon: 'https://cdn.simpleicons.org/facebook/ffffff',
        bg: 'bg-[#1877F2]',
      },
      {
        name: 'X',
        url: 'https://twitter.com/MerckFoundation',
        icon: 'https://cdn.simpleicons.org/x/ffffff',
        bg: 'bg-black',
      },
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/merckfoundation/',
        icon: 'https://cdn.simpleicons.org/instagram/ffffff',
        bg: 'bg-[#E4405F]',
      },
      {
        name: 'YouTube',
        url: 'https://www.youtube.com/channel/UCwU6L6rvR-6q0-5Jw03wscg',
        icon: 'https://cdn.simpleicons.org/youtube/ffffff',
        bg: 'bg-[#FF0000]',
      },
      {
        name: 'Threads',
        url: 'https://www.threads.net/@merckfoundation',
        icon: 'https://cdn.simpleicons.org/threads/ffffff',
        bg: 'bg-black',
      },
    ],
  },
  {
    id: 'follow-ceo',
    label: 'Follow CEO of Merck Foundation, Dr. Rasha Kelej :',
    links: [
      {
        name: 'Facebook',
        url: 'https://www.facebook.com/KelejRasha/',
        icon: 'https://cdn.simpleicons.org/facebook/ffffff',
        bg: 'bg-[#1877F2]',
      },
      {
        name: 'X',
        url: 'https://twitter.com/Rashakelej',
        icon: 'https://cdn.simpleicons.org/x/ffffff',
        bg: 'bg-black',
      },
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/rasha_kelej/',
        icon: 'https://cdn.simpleicons.org/instagram/ffffff',
        bg: 'bg-[#E4405F]',
      },
      {
        name: 'YouTube',
        url: 'https://www.youtube.com/channel/UCO_bN_T_NodcOYwcPjknaog',
        icon: 'https://cdn.simpleicons.org/youtube/ffffff',
        bg: 'bg-[#FF0000]',
      },
      {
        name: 'Threads',
        url: 'https://www.threads.net/@rasha_kelej',
        icon: 'https://cdn.simpleicons.org/threads/ffffff',
        bg: 'bg-black',
      },
      {
        name: 'Flickr',
        url: 'https://www.flickr.com/photos/rashakelej/',
        icon: 'https://cdn.simpleicons.org/flickr/ffffff',
        bg: 'bg-[#0063DC]',
      },
      {
        name: 'Substack',
        url: 'https://rashakelej.substack.com/',
        icon: 'https://cdn.simpleicons.org/substack/ffffff',
        bg: 'bg-[#FF6719]',
      },
    ],
  },
]

export function SocialIconRow({ links, sizeClass = 'h-[24px] w-[24px]' }) {
  return (
    <div className="flex flex-nowrap items-center gap-1.5">
      {links.map((social) => (
        <a
          key={`${social.name}-${social.url}`}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-full ${social.bg} transition-transform hover:scale-110`}
        >
          {social.customIcon ? (
            social.customIcon
          ) : (
            <img
              src={social.icon}
              alt=""
              className="h-[13px] w-[13px] object-contain"
            />
          )}
        </a>
      ))}
    </div>
  )
}

export default function SocialBar({
  groups = SOCIAL_GROUPS,
  className = '',
  labelClassName = 'text-white',
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 ${className}`}
    >
      {groups.map((group) => (
        <div key={group.id} className="flex flex-nowrap items-center gap-2">
          <p
            className={`m-0 whitespace-nowrap text-[12px] font-semibold leading-[24px] ${labelClassName}`}
          >
            {group.label}
          </p>
          <SocialIconRow links={group.links} />
        </div>
      ))}
    </div>
  )
}
