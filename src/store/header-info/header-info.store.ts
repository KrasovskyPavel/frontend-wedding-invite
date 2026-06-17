import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import {HeaderInfoStore} from './header-info.types';
import {SITE_CONTENT} from '@/constants/site-content';

export const headerInfoStore = create(
    persist<HeaderInfoStore>(
        (set) => ({
            coupleNames: SITE_CONTENT.coupleNames,
            date: SITE_CONTENT.weddingDate,
            setCoupleNames: (value) => set({coupleNames: value}),
            setDate: (value) => set({date: value}),
        }),
        {
            name: 'header-info',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
