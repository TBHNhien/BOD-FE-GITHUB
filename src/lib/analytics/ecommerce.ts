import { ANALYTICS_EVENTS } from './constants'
import { trackEvent } from './tracker'
import type { CustomerRef } from './types'

export const trackPageView = (customerRef?: CustomerRef) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.PAGE_VIEW,
        customerRef,
    })

export const trackViewProduct = (
    properties: Record<string, unknown>,
    customerRef?: CustomerRef
) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.VIEW_PRODUCT,
        properties,
        customerRef,
    })

export const trackViewPost = (
    properties: Record<string, unknown>,
    customerRef?: CustomerRef
) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.VIEW_POST,
        properties,
        customerRef,
    })

export const trackAddToCart = (
    properties: Record<string, unknown>,
    customerRef?: CustomerRef
) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.ADD_TO_CART,
        properties,
        customerRef,
    })

export const trackBeginCheckout = (
    properties: Record<string, unknown>,
    customerRef?: CustomerRef
) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.BEGIN_CHECKOUT,
        properties,
        customerRef,
    })

export const trackPurchase = (
    properties: Record<string, unknown>,
    customerRef?: CustomerRef
) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.PURCHASE,
        properties,
        customerRef,
    })

export const trackLogin = (
    properties?: Record<string, unknown>,
    customerRef?: CustomerRef
) =>
    trackEvent({
        eventType: ANALYTICS_EVENTS.LOGIN,
        properties,
        customerRef,
    })