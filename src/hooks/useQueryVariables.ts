import {authStore} from '@/store/auth/auth.store';

export function useQueryVariables() {
    const {isAuthenticated, userId} = authStore();
    const publicSlug = undefined;

    const variables = userId ? {userId} : {publicSlug: 'newlyweds'};
    const shouldFetch = isAuthenticated || !!publicSlug;

    return {variables, shouldFetch};
}
