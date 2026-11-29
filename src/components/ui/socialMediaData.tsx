'use client';

import React from 'react';

interface SocialItem {
  name: string;
  href: string;
  ariaLabel: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
}

const socialChannels: SocialItem[] = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/p/1BVp74FQru/',
    ariaLabel: 'Visit Double Fingers on Facebook',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@mnalfarea610?_t=ZS-8ylrSSmHd3v&_r=1',
    ariaLabel: 'Visit Double Fingers on TikTok',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
];

export function FooterSocialLinks() {
  return (
    <div className="flex items-center gap-3 pt-3">
      {socialChannels.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-accent/30 dark:bg-white/5 bg-slate-100 text-slate-800 dark:text-gray-300 hover:bg-accent hover:text-surface-dark dark:hover:text-accent hover:border-accent transition-all duration-300 shadow-sm"
          >
            <Icon className="w-5 h-5" />
          </a>
        );
      })}
    </div>
  );
}
