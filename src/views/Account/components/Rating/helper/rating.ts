import { appImages } from "@/constants/appInfo";
import { TabKeyRating } from "../compoents/RatingTab";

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

export const getTabRankName = (tab: TabKeyRating) => {
    switch (tab) {
        case 'sliver': return 'Silver';
        case 'gold': return 'Gold';
        case 'platium': return 'Platinum'; 
        case 'diamond': return 'Diamond';
        default: return '';
    }
};

export const getTabByRankName = (rankName?: string): TabKeyRating => {
    const normalizedRank = rankName?.trim().toLowerCase();

    switch (normalizedRank) {
        case 'silver':
            return 'sliver';
        case 'gold':
            return 'gold';
        case 'platinum':
            return 'platium';
        case 'diamond':
            return 'diamond';
        default:
            return 'sliver';
    }
};