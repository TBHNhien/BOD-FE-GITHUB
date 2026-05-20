"use client"
import React, { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import NotificationDetail from './components/NotificationDetail'
import NotificationList from './components/NotificationPageList'
import { Loader } from '@/components/loading/loading'

const NotificationPageContent = () => {
    const searchParams = useSearchParams()
    const id = searchParams.get('id')

    if (id){
        return <NotificationDetail id={Number(id)} />
    }
    return <NotificationList />
}

const NotificationPage = () => {
    return (
        <Suspense fallback={<Loader />}>
            <NotificationPageContent />
        </Suspense>
    )
}

export default NotificationPage;