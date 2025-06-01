import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import {HeaderInfoStore} from './header-info.types';

export const headerInfoStore = create(
    persist<HeaderInfoStore>(
        (set) => ({
            coupleNames: '',
            date: '',
            setCoupleNames: (value) => set({coupleNames: value}),
            setDate: (value) => set({date: value}),
        }),
        {
            name: 'header-info',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
