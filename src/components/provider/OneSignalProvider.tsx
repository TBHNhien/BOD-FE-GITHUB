'use client'

import { useEffect } from 'react'

const ONESIGNAL_APP_ID = process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID

export default function OneSignalProvider() {
    useEffect(() => {
        if (!ONESIGNAL_APP_ID) 
            return

        const script = document.createElement('script')
        script.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'
        script.async = true

        script.onload = () => {
            window.OneSignalDeferred = window.OneSignalDeferred || []

            window.OneSignalDeferred.push(async (OneSignal: any) => {
                try {
                    console.log('OneSignal init start')

                    await OneSignal.init({
                        appId: ONESIGNAL_APP_ID,
                        serviceWorkerPath: '/OneSignalSDKWorker.js',
                        serviceWorkerParam: {
                        scope: '/',
                        },
                        allowLocalhostAsSecureOrigin: true,
                    })

                    console.log('OneSignal initialized')
                } catch (error) {
                    console.error('OneSignal init failed', error)
                }
            })
        }
        document.body.appendChild(script)
        return () => {
            script.remove()
        }
    }, [])

    return null
}