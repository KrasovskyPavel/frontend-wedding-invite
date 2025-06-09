import {authStore} from '@/store/auth/auth.store';
import {
    ApolloClient,
    HttpLink,
    InMemoryCache,
    ApolloLink,
} from '@apollo/client';
import {setContext} from '@apollo/client/link/context';
import {errorLink} from './refresh';

const httpLink = new HttpLink({
    uri: process.env.NEXT_PUBLIC_SERVER_URL_GRAPHQL,
    credentials: 'include',
});

const authLink = setContext((_, {headers}) => {
    const token = authStore.getState().accessToken;

    return {
        headers: {
            ...headers,
            Authorization: token ? `Bearer ${token}` : '',
        },
    };
});

export const client = new ApolloClient({
    link: ApolloLink.from([errorLink, authLink, httpLink]),
    cache: new InMemoryCache(),
});
