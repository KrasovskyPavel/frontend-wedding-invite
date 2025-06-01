import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import type {AuthStore} from './auth.types';

export const authStore = create(
    persist<AuthStore>(
        (set) => ({
            isAuthenticated: false,
            accessToken: null,
            userId: null,
            setIsAuthenticated: (value) => set({isAuthenticated: value}),
            setAccessToken: (token) => set({accessToken: token}),
            setUserId: (userId) => set({userId}),
        }),
        {
            name: 'auth',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
