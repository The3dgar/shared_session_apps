'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle, LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { apiFetch } from '@/lib/api';
import { useCheckAuth } from '@/hooks/useCheckAuth';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const router = useRouter();
  const { isLoading } = useCheckAuth('protected');

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const handleLogout = async () => {
    await apiFetch('/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  return (
    <div className='min-h-screen bg-background'>
      <header className='border-b bg-card'>
        <div className='container mx-auto px-4 h-16 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <span className='font-semibold'>Dashboard</span>
          </div>
          <Button
            variant='ghost'
            size='sm'
            onClick={handleLogout}
            className='flex items-center gap-2'>
            <LogOut className='w-4 h-4' />
            Logout
          </Button>
        </div>
      </header>

      <main className='container mx-auto px-4 py-8'>
        <div className='flex items-center justify-center min-h-[calc(100vh-8rem)]'>
          <Card className='max-w-md w-full'>
            <CardHeader className='text-center'>
              <div className='flex justify-center mb-4'>
                <CheckCircle className='w-16 h-16 text-green-500' />
              </div>
              <CardTitle className='text-2xl'>Welcome to Dashboard!</CardTitle>
            </CardHeader>
            <CardContent className='text-center text-muted-foreground'>
              <p>You have successfully logged in.</p>

              <Button
                className='mt-4 hover:bg-green-600'
                onClick={() => {
                  router.push('http://localhost:4200');
                }}>
                Go To Angular App
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
