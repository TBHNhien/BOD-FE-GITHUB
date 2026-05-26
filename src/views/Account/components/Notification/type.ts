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
        detailedContent?: string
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