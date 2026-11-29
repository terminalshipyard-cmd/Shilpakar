/**
 * Update these URLs with your official firm Facebook and LinkedIn pages.
 */
export const SOCIAL_LINKS = [
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    ariaLabel: 'Prashidhda & Associates on Facebook',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    ariaLabel: 'Prashidhda & Associates on LinkedIn',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
      </svg>
    ),
  },
];

export default function SocialLinks({ variant = 'light', showLabels = false }) {
  const isDark = variant === 'dark';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          title={item.name}
          className={`inline-flex items-center gap-2 rounded-xl transition-[background-color,border-color,color,transform] hover:-translate-y-0.5 ${
            showLabels ? 'px-3.5 py-2 text-sm font-medium' : 'w-10 h-10 justify-center'
          } ${
            isDark
              ? 'bg-white/10 border border-white/15 text-on-primary-container hover:bg-white/20 hover:text-on-primary hover:border-secondary-container/60'
              : 'glass-panel text-primary hover:text-secondary hover:border-secondary-container/60'
          }`}
        >
          {item.icon}
          {showLabels && <span>{item.name}</span>}
        </a>
      ))}
    </div>
  );
}
