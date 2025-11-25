import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

interface OnboardingState {
  hasCompletedOnboarding: boolean;
  setOnboardingComplete: () => Promise<void>;
  checkOnboardingStatus: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  hasCompletedOnboarding: false,

  setOnboardingComplete: async () => {
    try {
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      set({ hasCompletedOnboarding: true });
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  },

  checkOnboardingStatus: async () => {
    try {
      const status = await AsyncStorage.getItem('hasCompletedOnboarding');
      set({ hasCompletedOnboarding: status === 'true' });
    } catch (error) {
      console.error('Error checking onboarding status:', error);
    }
  },
}));