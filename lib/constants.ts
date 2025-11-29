export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const QUERY_STALE_TIME = 5 * 60 * 1000;

export const ROUTES = {
    HOME: '/',
    USER_DETAIL: (id: number | string) => `/users/${id}`,
} as const;