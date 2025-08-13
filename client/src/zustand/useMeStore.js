import { create } from 'zustand';

const useMeStore = create((set) => ({
    token: null,
    user: null,
    setToken: (token) => set({ token }),
    setUser: (user) => set({ user }),
}))

export default useMeStore;