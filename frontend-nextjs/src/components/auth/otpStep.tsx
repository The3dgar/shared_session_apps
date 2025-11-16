'use client';
import { useAuthStore } from '@/stores/auth.store';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Props {
  onVerify: () => void;
  onResend: () => void;
  onBack: () => void;
}

export const OtpStep = ({ onVerify, onResend, onBack }: Props) => {
  const { countryCode, phoneNumber, otp, isLoading, setOtpAtIndex } =
    useAuthStore();

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;

    setOtpAtIndex(index, value);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <Card>
      <CardHeader className='text-center space-y-2 pb-4'>
        <CardTitle className='text-3xl font-bold text-balance'>
          Verify your phone
        </CardTitle>
        <CardDescription className='text-base'>
          Enter the 6-digit code sent to{' '}
          <span className='font-medium text-foreground'>
            {countryCode} {phoneNumber}
          </span>
        </CardDescription>
      </CardHeader>

      <CardContent className='space-y-6'>
        <div className='space-y-4'>
          <Label className='text-base font-medium'>Verification Code</Label>
          <div className='flex gap-2 justify-center'>
            {otp.map((digit, index) => (
              <Input
                key={index}
                id={`otp-${index}`}
                type='text'
                inputMode='numeric'
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                className='w-12 h-14 text-center text-xl font-semibold'
              />
            ))}
          </div>
        </div>

        <Button
          onClick={onVerify}
          disabled={otp.some((d: string) => !d) || isLoading}
          className='w-full h-12 text-base font-medium bg-[#0f1729] hover:bg-[#1a2332] text-white'>
          {isLoading ? 'Verifying...' : 'Verify code'}
        </Button>

        <div className='text-center space-y-2'>
          <p className='text-sm text-muted-foreground'>
            Did not receive the code?
          </p>
          <Button
            variant='link'
            onClick={onResend}
            className='text-sm font-medium p-0 h-auto'>
            Resend code
          </Button>
        </div>

        <Button variant='ghost' onClick={onBack} className='w-full'>
          Back to phone number
        </Button>
      </CardContent>
    </Card>
  );
};
