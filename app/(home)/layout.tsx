import { SiteHeader } from '@/components/home/site-header';
import { links } from '@/lib/shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <SiteHeader invite={links.invite} support={links.support} />
      {children}
    </>
  );
}
