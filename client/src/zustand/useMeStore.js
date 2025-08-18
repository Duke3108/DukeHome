import { apiGetUser } from '@/apis/user';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useMeStore = create(
    persist((set) => ({
        token: null,
        user: null,
        googleData: null,
        setToken: (token) => set({ token }),
        setUser: (user) => set({ user }),
        setGoogleData: (data) => set({ googleData: data }),
        getUser: async () => {
            const user = await apiGetUser();
            if (user.data.success) {
                set({ user: user.data.user });
            } else {
                set({ user: null })
            }
        },
        logout: () => {
            set({ token: null, user: null });
        }
    }), {
        name: "DukeHome/user",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => Object.fromEntries(
            Object.entries(state).filter((el) => el[0] === "token" || el[0] === "user")
        )
    })
)

export default useMeStore;