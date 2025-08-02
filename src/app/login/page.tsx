'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';
import { auth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from '@/lib/firebase';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('supersecure123');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (email !== 'admin@example.com') {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'Access denied. This email is not authorized for admin access.',
      });
      setIsLoading(false);
      return;
    }
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
        toast({
            title: 'Login Successful',
            description: "Welcome back, Admin!",
        });
        router.push('/admin/dashboard');
    } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
            // If admin user does not exist, create it
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                toast({
                    title: 'Admin Account Created',
                    description: "Your admin account has been set up. Welcome!",
                });
                router.push('/admin/dashboard');
            } catch (creationError: any) {
                 toast({
                    variant: 'destructive',
                    title: 'Account Creation Failed',
                    description: 'Could not create the admin account. Please check console for details.',
                });
            }
        } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
             toast({
                variant: 'destructive',
                title: 'Authentication Error',
                description: 'Invalid password. Please try again.',
            });
        }
        else {
            toast({
                variant: 'destructive',
                title: 'Authentication Error',
                description: 'An unknown error occurred. Please try again later.',
            });
        }
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] bg-background">
      <Card className="w-full max-w-sm mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <CardDescription>Enter your credentials to access the dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="space-y-2 relative">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                autoComplete="current-password"
              />
               <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-1/2 right-1 h-8 w-8 -translate-y-[-0.5rem]"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span className="sr-only">{showPassword ? 'Hide password' : 'Show password'}</span>
              </Button>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
