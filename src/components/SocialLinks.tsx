import type { SocialLink } from '../data/profile'

const EMAIL_ICON_PATH =
  'M2.5 4.5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-14a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z M2 5l8 6 8-6'

function LinkIcon({ icon }: { icon: SocialLink['icon'] }) {
  if (icon === 'email') {
    return (
      <svg
        className="link-icon link-icon-stroke"
        viewBox="0 0 19 19"
        role="presentation"
        aria-hidden="true"
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.35"
          d={EMAIL_ICON_PATH}
        />
      </svg>
    )
  }

  return (
    <svg className="link-icon" role="presentation" aria-hidden="true">
      <use href={`/icons.svg#${icon}-icon`}></use>
    </svg>
  )
}

export function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <ul className="social-links">
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noreferrer">
            <LinkIcon icon={link.icon} />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
