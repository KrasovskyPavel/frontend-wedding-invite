import {axiosInstance} from '../lib/axios';

export async function uploadWeddingPhoto(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axiosInstance.post('/uploads', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            withCredentials: true,
        },
    });

    return response.data.path;
}
