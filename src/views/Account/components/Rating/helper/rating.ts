import { appImages } from "@/constants/appInfo";

export const getRankBackground = (rankName?: string) => {
    const normalizedRank = rankName?.trim().toLowerCase();

    switch (normalizedRank) {
        case 'silver':
            return appImages.silver;
        case 'gold':
            return appImages.gold;
        case 'platinum':
            return appImages.platinum;
        case 'diamond':
            return appImages.diamond;
        default:
            return appImages.silver;
    }
};