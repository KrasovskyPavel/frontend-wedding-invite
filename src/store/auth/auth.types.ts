export interface AuthStore {
    isAuthenticated: boolean;
    accessToken: string | null;
    userId: string | null;
    setIsAuthenticated: (value: boolean) => void;
    setAccessToken: (token: string | null) => void;
    setUserId: (userId: string | null) => void;
}
