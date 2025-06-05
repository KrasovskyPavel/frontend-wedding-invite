import {ApolloError} from '@apollo/client';

export const errorHandler = (error: unknown): string => {
    if (error instanceof ApolloError) {
        return (
            error.graphQLErrors?.[0]?.message ||
            error.message ||
            'Произошла ошибка'
        );
    }

    if (error instanceof Error) {
        return error.message;
    }

    return 'Произошла неизвестная ошибка';
};
