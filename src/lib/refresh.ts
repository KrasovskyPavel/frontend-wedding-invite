import {onError} from '@apollo/client/link/error';
import {gql, fromPromise} from '@apollo/client';
import {authStore} from '@/store/auth/auth.store';
import {client} from './apollo-client';

const REFRESH_QUERY = gql`
    query Refresh {
        refresh {
            accessToken
            userId
        }
    }
`;

let isRefreshing = false;
let pendingRequests: (() => void)[] = [];

const resolvePendingRequests = () => {
    pendingRequests.forEach((callback) => callback());
    pendingRequests = [];
};

export const errorLink = onError(({graphQLErrors, operation, forward}) => {
    const unauthenticated = graphQLErrors?.some(
        (err) => err.extensions?.code === 'UNAUTHENTICATED'
    );

    if (unauthenticated) {
        if (!isRefreshing) {
            isRefreshing = true;

            return fromPromise(
                client
                    .query({
                        query: REFRESH_QUERY,
                        fetchPolicy: 'no-cache',
                    })
                    .then(({data}) => {
                        const newToken = data.refresh.accessToken;
                        authStore.getState().setAccessToken(newToken);

                        operation.setContext(({headers = {}}) => ({
                            headers: {
                                ...headers,
                                Authorization: `Bearer ${newToken}`,
                            },
                        }));

                        resolvePendingRequests();
                        return newToken;
                    })
                    .catch((error) => {
                        pendingRequests = [];
                        authStore.getState().setAccessToken(null);
                        throw error;
                    })
                    .finally(() => {
                        isRefreshing = false;
                    })
            ).flatMap(() => forward(operation));
        } else {
            return fromPromise(
                new Promise<void>((resolve) => {
                    pendingRequests.push(() => resolve());
                })
            ).flatMap(() => forward(operation));
        }
    }
});
