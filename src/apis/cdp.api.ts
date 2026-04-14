import axios from 'axios'
import type { TrackEventInput } from '@/lib/analytics/types'

export const cdpApi = {
    trackEvent(payload: TrackEventInput) {
        return axios.post('/api/cdp/track', payload)
    },
}