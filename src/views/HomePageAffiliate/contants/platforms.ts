import { PLATFORM_ICONS } from '../components/platformIcons';

export interface Platform {
    id: string;
    name: string;
    color: string;
    icon: React.ReactNode;
    links?: Array<{ id: number; url: string }>;
}

export const PLATFORMS: Platform[] = [
    {
        id: 'facebook',
        name: 'Facebook',
        color: '#1877F2',
        icon: PLATFORM_ICONS.facebook,
    },
    {
        id: 'youtube',
        name: 'Youtube',
        color: '#FF0000',
        icon: PLATFORM_ICONS.youtube,
    },
    {
        id: 'instagram',
        name: 'Instagram',
        color: '#E4405F',
        icon: PLATFORM_ICONS.instagram,
    },
    // {
    //     id: 'x',
    //     name: 'X',
    //     color: '#000000',
    //     icon: PLATFORM_ICONS.x,
    // },
    {
        id: 'tiktok',
        name: 'Tiktok',
        color: '#000000',
        icon: PLATFORM_ICONS.tiktok,
    },
    // {
    //     id: 'other',
    //     name: 'Other',
    //     color: '#6B7280',
    //     icon: PLATFORM_ICONS.other,
    // },
];
