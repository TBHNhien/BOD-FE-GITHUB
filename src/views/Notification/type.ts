export interface NotificationList {
    totalPage: number,
    total: number,
    pageSize: number,
    page: number,
    nextPage: null,
    previousPage: null,
    items: NotificationItems[]
}

export interface NotificationItems{
    id: number,
    userId: string,
    title: string,
    subTitle?: string,
    body: string,
    imageUrl?: string,
    createdTime?: string,
    deeplink?: string,
    read?: boolean,
    status?: string,
    sendTime: string,
    payload?: string
}

export interface QueryParams {
    page?: number,
    page_size?: number,
}