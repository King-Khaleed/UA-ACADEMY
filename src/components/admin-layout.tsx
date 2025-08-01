'use client';

import { usePathname } from 'next/navigation';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
        <div className="relative flex min-h-dvh flex-col bg-secondary/30">
            {children}
        </div>
    );
  }

  return <>{children}</>;
}
