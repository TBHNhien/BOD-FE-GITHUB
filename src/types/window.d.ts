export {};

declare global {
    interface Window {
        __ENV__?: {
            NEXT_PUBLIC_API_URL?: string;
            NEXT_PUBLIC_APP_URL?: string;
            NEXT_PUBLIC_VIETMAP_KEY?: string;
        };
    }
}