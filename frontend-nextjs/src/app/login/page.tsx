'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { useAuthStore } from '@/stores/auth.store';
import { useCheckAuth } from '@/hooks/useCheckAuth';
import { apiFetch } from '@/lib/api';

import { OtpStep } from '@/components/auth/otpStep';
import { PhoneStep } from '@/components/auth/phoneStep';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export default function LoginPage() {
  const router = useRouter();
  const { isLoading: isChecking } = useCheckAuth('guest');

  const step = useAuthStore((state) => state.step);
  const countryCode = useAuthStore((state) => state.countryCode);
  const phoneNumber = useAuthStore((state) => state.phoneNumber);
  const otp = useAuthStore((state) => state.otp);
  const setStep = useAuthStore((state) => state.setStep);
  const setIsLoading = useAuthStore((state) => state.setIsLoading);
  const resetOtp = useAuthStore((state) => state.resetOtp);

  if (isChecking) {
    return <LoadingSpinner />;
  }

  const handleSendCode = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStep('otp');
      resetOtp();
    } catch (error) {
      toast.error('Failed to send code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          phone: countryCode + phoneNumber,
          otp: otp.join(''),
        }),
      });

      if (!res.ok) {
        toast.error('Invalid credentials. Please try again.');
        return;
      }

      router.push('/dashboard');
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setStep('phone');
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-background p-4'>
      <div className='relative w-full max-w-md'>
        <div
          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
            step === 'phone'
              ? 'opacity-100 translate-x-0 pointer-events-auto'
              : 'opacity-0 -translate-x-8 pointer-events-none'
          }`}>
          <PhoneStep onSendCode={handleSendCode} />
        </div>

        <div
          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
            step === 'otp'
              ? 'opacity-100 translate-x-0 pointer-events-auto'
              : 'opacity-0 translate-x-8 pointer-events-none'
          }`}>
          <OtpStep
            onVerify={handleVerifyOtp}
            onResend={handleSendCode}
            onBack={handleBack}
          />
        </div>

        <div className='opacity-0 pointer-events-none'>
          <PhoneStep onSendCode={() => {}} />
        </div>
      </div>
    </div>
  );
}
