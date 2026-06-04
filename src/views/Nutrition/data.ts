import { appImages } from "@/constants/appInfo";
import { BlogInterface, UnifiedBlogItem } from "@/interface/blog";
import { getBlogImageUrl } from "@/lib/helper";

export interface BlogItem {
  id: number;
  title: string;
  description: string;
  image: any;
  slug: string;
}

export const getUnifiedBlogsNutrition = (
  apiItems: BlogInterface[],
  locale: string
): UnifiedBlogItem[] => {
  if (!apiItems) return [];
  
  return apiItems.map((apiItem) => {
    const imageUrl = getBlogImageUrl(apiItem.blogUrl);
    return {
      id: apiItem.id,
      title: locale === "vi" ? apiItem.name : apiItem.nameEn || apiItem.name,
      description: apiItem.description,
      image: imageUrl,
      slug: apiItem.slug,
      isStatic: false,
    };
  });
};

export const blogMockDataNutrition: BlogItem[] = [];
