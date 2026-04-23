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

export const getRankBackgroundLabel = (rankName?: string): React.CSSProperties => {
    const normalizedRank = rankName?.trim().toLowerCase();

    switch (normalizedRank) {
        case 'silver':
            return { background: "linear-gradient(320.59deg, #60A5FA -33.35%, #64748B 106.68%)" };
        case 'gold':
            return {background: "linear-gradient(296.21deg, #FDB78C -75.45%, #F59E0B 97.07%)"};
        case 'platinum':
            return {background: "background: linear-gradient(120.53deg, #0891B2 -16.89%, #D8B4FE 161.16%)"};
        case 'diamond':
            return { background: "linear-gradient(118.86deg, #A855F7 44.28%, #CFFAFE 234.59%)" };
        default:
            return {};
    }

}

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