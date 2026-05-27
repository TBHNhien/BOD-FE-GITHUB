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
    notificationCode?: string,
    notificationName?: string,
    notificationType?: string,
    description?: string,
    title: string,
    body: string,
    shortBody?: string,
    imageUrl?: string,
    createdTime?: string,
    deeplink?: string,
    read?: boolean,
    status?: string,
    sendTime: string,
    payload:{
        type?: string,
        code?: string,
        detailedContent?: string
    }
}
export interface NotificationPayload {
    from: string,
    messageId: string,
    notification: {
        title: string,
        body: string,
        image: string
    },
    data: {
        type: string,
        detailedContent: string,
        code: string
    }
}

export interface QueryParams {
    read?:boolean
    page?: number,
    page_size?: number,
}

export interface CountParam{
    userId: number
}

export enum DeepLinkType{
    Home,
    NewsDetail,
    OrderDetail,
    RecurringOrderDetail,
    ProductDetail,
    VoucherDetail,
    PromotionDetail,
    PointsHistory,
    Other,
}
