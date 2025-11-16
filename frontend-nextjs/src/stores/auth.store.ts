import { create } from 'zustand'

interface AuthState {
  step: 'phone' | 'otp'
  countryCode: string
  phoneNumber: string
  otp: string[]
  isLoading: boolean
  
  setStep: (step: 'phone' | 'otp') => void
  setCountryCode: (code: string) => void
  setPhoneNumber: (phone: string) => void
  setOtp: (otp: string[]) => void
  setOtpAtIndex: (index: number, value: string) => void
  setIsLoading: (loading: boolean) => void
  resetOtp: () => void
  reset: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  step: 'phone',
  countryCode: '+56',
  phoneNumber: '',
  otp: ['', '', '', '', '', ''],
  isLoading: false,

  setStep: (step) => set({ step }),
  setCountryCode: (code) => set({ countryCode: code }),
  setPhoneNumber: (phone) => set({ phoneNumber: phone }),
  setOtp: (otp) => set({ otp }),
  setOtpAtIndex: (index, value) =>
    set((state) => {
      const newOtp = [...state.otp]
      newOtp[index] = value
      return { otp: newOtp }
    }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  resetOtp: () => set({ otp: ['', '', '', '', '', ''] }),
  reset: () =>
    set({
      step: 'phone',
      countryCode: '+56',
      phoneNumber: '',
      otp: ['', '', '', '', '', ''],
      isLoading: false,
    }),
}))
