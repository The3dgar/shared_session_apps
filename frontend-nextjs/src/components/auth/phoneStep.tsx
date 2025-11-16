'use client';
import Image from 'next/image';
import { useAuthStore } from '@/stores/auth.store';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Props {
  onSendCode: () => void;
}

export const PhoneStep = ({ onSendCode }: Props) => {
  const {
    countryCode,
    phoneNumber,
    isLoading,
    setCountryCode,
    setPhoneNumber,
  } = useAuthStore();

  return (
    <Card>
      <CardHeader className='text-center space-y-2 pb-4'>
        <CardTitle className='text-3xl font-bold text-balance'>
          Login to your account
        </CardTitle>
        <CardDescription className='text-base'>
          Please enter your details to continue
        </CardDescription>
      </CardHeader>

      <CardContent className='space-y-6'>
        <div className='flex justify-center py-6'>
          <Image
            src='/image.png'
            alt='Login illustration'
            width={200}
            height={150}
            className='object-contain'
          />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='phone' className='text-base font-medium'>
            Phone Number
          </Label>
          <div className='flex gap-2'>
            <Select value={countryCode} onValueChange={setCountryCode}>
              <SelectTrigger className='w-24 bg-muted border-input'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='+1'>+1</SelectItem>
                <SelectItem value='+52'>+52</SelectItem>
                <SelectItem value='+34'>+34</SelectItem>
                <SelectItem value='+44'>+44</SelectItem>
                <SelectItem value='+54'>+54</SelectItem>
                <SelectItem value='+56'>+56</SelectItem>
              </SelectContent>
            </Select>

            <Input
              id='phone'
              type='tel'
              placeholder='9 1234 5678'
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className='flex-1 text-lg'
            />
          </div>
        </div>

        <Button
          onClick={onSendCode}
          disabled={!phoneNumber || isLoading}
          className='w-full h-12 text-base font-medium bg-[#0f1729] hover:bg-[#1a2332] text-white'>
          {isLoading ? 'Sending...' : 'Send verification code'}
        </Button>

        <p className='text-xs text-center text-muted-foreground leading-relaxed'>
          By continuing, you agree to our{' '}
          <a href='#' className='underline hover:text-foreground'>
            Terms of Service
          </a>{' '}
          and{' '}
          <a href='#' className='underline hover:text-foreground'>
            Privacy Policy
          </a>
        </p>
      </CardContent>
    </Card>
  );
};
