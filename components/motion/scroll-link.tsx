'use client';

import { usePathname, useRouter } from 'next/navigation';
import { PENDING_SCROLL_KEY, smoothScrollTo } from '@/lib/scroll';

/** A link to a section of the home page: scrolls there smoothly, from any page, and keeps the URL clean */
export function ScrollLink({ to, children, className, onNavigate }: { to: string; children: React.ReactNode; className?: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate?.();

    if (pathname === '/') {
      smoothScrollTo(to);
      return;
    }
    try {
      sessionStorage.setItem(PENDING_SCROLL_KEY, to);
    } catch {
      // Private mode: land at the top of the page instead
    }
    router.push('/');
  };

  return (
    <a href={`/#${to}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
