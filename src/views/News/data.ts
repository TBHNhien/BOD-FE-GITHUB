import { appImages } from "@/constants/appInfo";
import { BlogInterface, UnifiedBlogItem } from "@/interface/blog";
import { StaticImageData } from "next/image";

export interface BlogItem {
    id: number;
    title: string;
    description: string;
    image: StaticImageData;
    slug: string;
}

export const getUnifiedBlogs = (
    apiItems: BlogInterface[],
    locale: string
): UnifiedBlogItem[] => {
    const unified: UnifiedBlogItem[] = blogMockData.map((mock) => {
        const matchedApi = apiItems?.find((api) => api.slug === mock.slug);
        return {
            id: matchedApi ? matchedApi.id : mock.id,
            title: mock.title,
            description: mock.description,
            image: mock.image,
            slug: mock.slug,
            isStatic: true,
        };
    });

    if (apiItems && apiItems.length > 0) {
        apiItems.forEach((apiItem) => {
            const isAlreadyInMock = blogMockData.some((mock) => mock.slug === apiItem.slug);

            if (!isAlreadyInMock) {
                const imageUrl = apiItem.blogUrl
                    ? (apiItem.blogUrl.startsWith('https') || apiItem.blogUrl.startsWith('/')
                        ? apiItem.blogUrl
                        : `${process.env.NEXT_PUBLIC_FILE_URL}/${apiItem.blogUrl}`)
                    : "";

                unified.push({
                    id: apiItem.id,
                    title: locale === "vi" ? apiItem.name : apiItem.nameEn,
                    description: "",
                    image: imageUrl,
                    slug: apiItem.slug,
                    isStatic: false,
                });
            }
        });
    }

    return unified;
};

export const blogMockData: BlogItem[] = [
    {
        id: 1,
        title: "blogs_news.blog_1.title",
        description: "blogs_news.blog_1.description",
        image: appImages.eggBannerMobile,
        slug: "qua-trung-cua-su-tu-te",
    },
    {
        id: 2,
        title: "blogs_news.blog_2.title",
        description: "blogs_news.blog_2.description",
        image: appImages.imgNews1,
        slug: "vcci-dong-bang-song-cuu-long-tham-va-lam-viec-tai-mebifarm",
    },
    {
        id: 3,
        title: "blogs_news.blog_3.title",
        description: "blogs_news.blog_3.description",
        image: appImages.imgNews2,
        slug: "doanh-nghiep-truoc-bai-toan-chuyen-doi-xanh-ky-nguyen-moi",
    },
    {
        id: 4,
        title: "blogs_news.blog_4.title",
        description: "blogs_news.blog_4.description",
        image: appImages.imgNews3,
        slug: "lam-ra-thuc-pham-sach-la-bon-phan-nha-san-xuat",
    },
    {
        id: 5,
        title: "blogs_news.blog_5.title",
        description: "blogs_news.blog_5.description",
        image: appImages.imgNews4,
        slug: "mebi-group-hanh-trinh-tu-chuan-muc-den-he-sinh-thai-nong-nghiep-ben-vung",
    },
    {
        id: 6,
        title: "blogs_news.blog_6.title",
        description: "blogs_news.blog_6.description",
        image: appImages.imgNews5,
        slug: "mebi-farm-duoc-vinh-danh-doanh-nghiep-xanh-tp-hcm-2025-khang-dinh-gia-tri-real-farm-real-food-vi-cong-dong-ben-vung",
    },
    {
        id: 7,
        title: "blogs_news.blog_7.title",
        description: "blogs_news.blog_7.description",
        image: appImages.imgNews6,
        slug: "khi-pinky-egg-buoc-vao-nha-bep-dang-cap-quoc-te",
    },
    {
        id: 8,
        title: "blogs_news.blog_8.title",
        description: "blogs_news.blog_8.description",
        image: appImages.imgNews7,
        slug: "noi-ga-duoc-nghe-nhac-o-may-dieu-hoa-va-an-thuc-an-thuan-chay",
    },
    {
        id: 9,
        title: "blogs_news.blog_9.title",
        description: "blogs_news.blog_9.description",
        image: appImages.imgNews8,
        slug: "doanh-nghiep-bat-tay-dua-trung-ga-thuan-chay-vao-he-thong-ban-le",
    },
    {
        id: 10,
        title: "blogs_news.blog_10.title",
        description: "blogs_news.blog_10.description",
        image: appImages.imgNews9,
        slug: "lan-toa-hop-tac-nang-tam-gia-tri-trung-viet",
    },
    {
        id: 11,
        title: "blogs_news.blog_11.title",
        description: "blogs_news.blog_11.description",
        image: appImages.bannerBlog10,
        slug: "mebi-farm-khang-dinh-vi-the-tien-phong-trong-quan-ly-an-toan-thuc-pham-nganh-trung",
    },
    {
        id: 12,
        title: "blogs_news.blog_12.title",
        description: "blogs_news.blog_12.description",
        image: appImages.bannerBlog11,
        slug: "trung-ga-chan-nuoi-chat-luong-cao-khac-biet-va-an-toan",
    },
    {
        id: 13,
        title: "blogs_news.blog_13.title",
        description: "blogs_news.blog_13.description",
        image: appImages.bannerBlog12,
        slug: "trung-pinky-minh-bach-tu-nong-trai-den-ban-an",
    },
    {
        id: 14,
        title: "blogs_news.blog_14.title",
        description: "blogs_news.blog_14.description",
        image: appImages.blog13Banner,
        slug: "10-diem-khac-biet-noi-bat-giua-trung-pinky-cua-mebifarm-so-voi-cac-loai-trung-tren-thi-truong",
    },
    {
        id: 15,
        title: "blogs_news.blog_15.title",
        description: "blogs_news.blog_15.description",
        image: appImages.bannerBlog14,
        slug: "mebi-farm-hanh-trinh-mang-trung-sach-den-moi-nha",
    },
    {
        id: 16,
        title: "blogs_news.blog_16.title",
        description: "blogs_news.blog_16.description",
        image: appImages.blog15Banner,
        slug: "mebi-farm-nong-trai-ga-de-trung-cong-nghe-cao-xanh-va-sach-hang-dau-viet-nam",
    },
    {
        id: 17,
        title: "blogs_news.blog_17.title",
        description: "blogs_news.blog_17.description",
        image: appImages.bannerBlog16,
        slug: "dua-dien-mat-troi-vao-trang-trai-ga-tiet-kiem-hang-ty-dong",
    },
    {
        id: 18,
        title: "blogs_news.blog_18.title",
        description: "blogs_news.blog_18.description",
        image: appImages.bannerBlog17,
        slug: "can-canh-khu-chan-nuoi-hon-1-trieu-ga-de-cua-mebi-farm",
    },
    {
        id: 19,
        title: "blogs_news.blog_19.title",
        description: "blogs_news.blog_19.description",
        image: appImages.blog18Banner,
        slug: "mebi-farm-khanh-thanh-khu-chan-nuoi-ga-de-trung-cong-nghe-cao",
    },
    {
        id: 20,
        title: "blogs_news.blog_20.title",
        description: "blogs_news.blog_20.description",
        image: appImages.blog19Banner,
        slug: "trang-trai-nuoi-ga-mai-de-trung-mebi-farm-cong-nghe-nhat-ban-bat-dau-hoan-thien",
    },
    {
        id: 21,
        title: "blogs_news.blog_21.title",
        description: "blogs_news.blog_21.description",
        image: appImages.bannr20i,
        slug: "khoi-cong-xay-dung-tram-thuc-an-chan-nuoi-mebifarm",
    },
];