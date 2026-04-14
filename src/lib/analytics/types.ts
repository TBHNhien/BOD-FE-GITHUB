export type EventSource = 'web' | 'mobile' | 'server'

export type CustomerRef = {
    externalId?: string
    sourceSystem?: string
    email?: string
    phone?: string
}

export type TrackEventInput = {
    anonymousId?: string
    customerId?: string
    customerRef?: CustomerRef
    eventType: string
    source: EventSource
    sessionId: string
    pageUrl: string
    referrerUrl: string
    userAgent: string
    occurredAt: string
    properties?: Record<string, unknown> | null
}