import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '4000',
                pathname: '/uploads/**',
            },
            {
                protocol: 'https',
                hostname: 'api.your-wedding-invite.ru',
                pathname: '/uploads/**',
            },
        ],
    },
};

export default nextConfig;
