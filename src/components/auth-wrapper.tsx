'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase'; // Using the mock/placeholder

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // In a real app, onAuthStateChanged would handle session persistence.
    // For this demo, we'll simulate a check.
    const unsubscribe = auth.onAuthStateChanged(user => {
      // Hardcoded check for the admin user as requested
      if (!user || user.email !== 'admin@example.com') {
        router.replace('/login');
      } else {
        setLoading(false);
      }
    });

    // A fallback check in case onAuthStateChanged is slow
    const timer = setTimeout(() => {
        // If still loading after a couple seconds, assume not logged in.
        // This handles cases where the mock doesn't immediately return a user.
        if (loading) {
            router.replace('/login');
        }
    }, 2000);

    return () => {
        unsubscribe();
        clearTimeout(timer);
    };
  }, [router, loading]);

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

  return <>{children}</>;
}
