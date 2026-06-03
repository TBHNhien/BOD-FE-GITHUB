export type BlogType = 'News' | 'Nutrition';
export type BlogStatus = 'Draft' | 'WaitingForPublish' | 'Published';

export interface BlogInterface {
  id: number;
  name: string;
  nameEn: string;
  slug: string;
  priority: number;
  blogType: BlogType;
  blogUrl: string;
  blogStatus: BlogStatus;
  publishTime: string | null;
  isActive: boolean;
  createdTime: string;
  description: string;
}

export interface BlogQueryParams {
  Keyword?: string;
  BlogStatus?: BlogStatus;
  BlogType?: BlogType;
  IsActive?: boolean;
  From?: string;
  To?: string;
  Page?: number;
  PageSize?: number;
}

export interface BlogListInterface {
  totalPage: number;
  pageSize: number;
  page: number;
  nextPage: number | null;
  previousPage: number | null;
  total: number;
  items: BlogInterface[];
}


export interface UnifiedBlogItem {
  id: number;
  title: string;
  description: string;
  image: any;
  slug: string;
  isStatic: boolean;
}