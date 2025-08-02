'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!supabase) {
        setLoading(false);
        // Maybe show a toast or a message that Supabase is not configured
        return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const currentUser = session?.user;
        if (currentUser && currentUser.email === 'admin@example.com') {
          setUser(currentUser);
        } else {
          setUser(null);
          // If there is an active session for a non-admin user, sign them out.
          if (session) {
            supabase.auth.signOut();
          }
          router.replace('/login');
        }
        setLoading(false);
      }
    );
    
    // Check initial session
    const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        const currentUser = session?.user;
        if (currentUser && currentUser.email === 'admin@example.com') {
          setUser(currentUser);
        } else {
          setUser(null);
           if (session) {
            supabase.auth.signOut();
          }
          router.replace('/login');
        }
        setLoading(false);
    }
    
    checkUser();


    return () => {
      subscription?.unsubscribe();
    };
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
