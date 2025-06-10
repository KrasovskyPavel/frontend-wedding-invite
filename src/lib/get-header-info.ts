import {gql} from '@apollo/client';
import {client} from './apollo-client';

const GET_HEADER_INFO = gql`
    query GetHeaderInfo($publicSlug: String!) {
        getHeaderInfo(publicSlug: $publicSlug) {
            coupleNames
            headerDescription
            photoUrl
        }
    }
`;

export async function getHeaderInfo(publicSlug: string) {
    try {
        const {data} = await client.query({
            query: GET_HEADER_INFO,
            variables: {publicSlug},
            fetchPolicy: 'no-cache',
        });

        return data.getHeaderInfo;
    } catch (err) {
        console.error('Failed to fetch header info:', err);
        return null;
    }
}
