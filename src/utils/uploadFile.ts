import {authStore} from '@/store/auth/auth.store';
import {axiosInstance} from '../lib/axios';
import {AxiosError} from 'axios';
import {gql} from '@apollo/client';
import {client} from '@/lib/apollo-client';

const REFRESH_QUERY = gql`
    query Refresh {
        refresh {
            accessToken
        }
    }
`;

export async function uploadWeddingPhoto(
    file: File,
    type: 'headerPhoto' | 'location'
): Promise<string> {
    let {accessToken} = authStore.getState();

    if (!accessToken) {
        throw new Error('Нет accessToken');
    }

    const formData = new FormData();
    formData.append('file', file);

    console.log('type в uploadWeddingPhoto:', type);

    const upload = async (token: string) => {
        return axiosInstance.post(`/file?type=${type}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
        });
    };

    try {
        const response = await upload(accessToken);
        return response.data.url;
    } catch (error) {
        if (error instanceof AxiosError && error.response?.status === 401) {
            try {
                const {data} = await client.query({
                    query: REFRESH_QUERY,
                    fetchPolicy: 'no-cache',
                });

                const newToken = data.refresh.accessToken;
                authStore.setState({accessToken: newToken});

                const retryResponse = await upload(newToken);
                return retryResponse.data.url;
            } catch (refreshError) {
                console.error('Ошибка при обновлении токена', refreshError);
                throw refreshError;
            }
        }

        throw error;
    }
}
