const DEFAULT_APP_URL = 'http://localhost:3000';

export function getAppUrl() {
    const envUrl =
        process.env.NEXT_PUBLIC_CLIENT_URL?.trim() ||
        process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
        process.env.VERCEL_URL?.trim();

    if (!envUrl) {
        return DEFAULT_APP_URL;
    }

    try {
        return new URL(envUrl).toString().replace(/\/$/, '');
    } catch {
        try {
            return new URL(`https://${envUrl}`).toString().replace(/\/$/, '');
        } catch {
            return DEFAULT_APP_URL;
        }
    }
}
