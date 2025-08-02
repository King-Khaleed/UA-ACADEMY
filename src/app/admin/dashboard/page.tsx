'use client';
import { AuthWrapper } from '@/components/auth-wrapper';
import { DashboardClient } from '@/components/admin/dashboard-client';

export default function AdminDashboardPage() {
  return (
    <AuthWrapper>
      <DashboardClient />
    </AuthWrapper>
  );
}
