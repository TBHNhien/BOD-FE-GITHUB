'use client'

import { cdpApi } from '@/apis/cdp.api'
import { getOrCreateAnonymousId, getOrCreateSessionId } from './storage'
import type { CustomerRef, TrackEventInput } from './types'

type TrackEventParams = {
  eventType: string
  properties?: Record<string, unknown>
  customerRef?: CustomerRef
  customerId?: string
}

export const trackEvent = async (props: TrackEventParams) => {
    const {
        eventType,
        properties,
        customerRef,
        customerId,
    } = props;
    try {
        const payload: TrackEventInput = {
            anonymousId: getOrCreateAnonymousId(),
            customerId,
            customerRef,
            eventType,
            source: 'web',
            sessionId: getOrCreateSessionId(),
            pageUrl: window.location.href,
            referrerUrl: document.referrer || '',
            userAgent: navigator.userAgent,
            occurredAt: new Date().toISOString(),
        }

        if (properties && Object.keys(properties).length > 0) {
            payload.properties = properties
        }

        console.log('CDP payload:', payload)
        await cdpApi.trackEvent(payload)
    } catch (error) {
        console.error('CDP error:', error)
    }
}