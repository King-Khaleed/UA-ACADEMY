import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-primary transition-colors hover:text-primary/80"
      aria-label="UA Academy Home"
    >
      <BookOpen className="h-7 w-7" />
      <span className="text-xl font-bold tracking-tight">UA Academy</span>
    </Link>
  );
}
