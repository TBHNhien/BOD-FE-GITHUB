import { BannerInterface } from "@/interface/banner";

export const getApprovedBanners = (banners: BannerInterface[]) => {
  return banners
    .filter((banner) => banner.approve === true)
    .sort((a, b) => a.order - b.order);
};