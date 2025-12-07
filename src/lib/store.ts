import { create } from 'zustand'

interface UserState {
  isSubscribed: boolean
  planTier: 'Essential' | 'Advanced' | 'Pro' | null
  subscribe: (tier: 'Essential' | 'Advanced' | 'Pro') => void
  unsubscribe: () => void
}

export const useUserStore = create<UserState>((set) => ({
  isSubscribed: false,
  planTier: null,
  subscribe: (tier) => set({ isSubscribed: true, planTier: tier }),
  unsubscribe: () => set({ isSubscribed: false, planTier: null }),
}))
