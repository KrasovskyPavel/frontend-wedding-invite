'use client';

import {useParams} from 'next/navigation';
import {authStore} from '@/store/auth/auth.store';

export function useQueryVariables() {
    const {isAuthenticated, userId} = authStore();
    const params = useParams();

    const publicSlug =
        typeof params?.slug === 'string' ? params.slug : undefined;

    const variables = userId ? {userId} : {publicSlug};
    const shouldFetch = isAuthenticated || !!publicSlug;

    return {variables, shouldFetch};
}
