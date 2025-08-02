'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, onAuthStateChanged } from '@/lib/firebase';
import type { User } from 'firebase/auth';

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && currentUser.email === 'admin@example.com') {
        setUser(currentUser);
      } else {
        setUser(null);
        router.replace('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
            <p className="text-lg font-semibold">Verifying authentication...</p>
            <p className="text-muted-foreground">Please wait.</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // While the redirect is happening, we can return null to avoid flashing content.
    return null;
  }

  return <>{children}</>;
}
