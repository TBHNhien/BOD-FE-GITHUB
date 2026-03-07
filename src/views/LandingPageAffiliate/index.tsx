"use client";

import React, { useState, useEffect } from 'react';
import Banner from './components/Banner';
import LoginModal from '@/components/auth/LoginModal';
import RegisterModal from '@/components/auth/registerModal';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { useRouter } from 'next/navigation';

export default function AffiliateLanding() {
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const auth: any = useSelector((state: RootState) => (state as any).auth?.user);
    const router = useRouter();

    useEffect(() => {
        if (auth) {
            router.push('/affiliate-program/register');
        }
    }, [auth, router]);

    return (
        <div className='w-full'>
            <div className='block cursor-pointer' onClick={() => setShowLogin(true)}>
                <Banner />
            </div>

            {showLogin && (
                <LoginModal
                    onClose={() => setShowLogin(false)}
                    onSwitchToRegister={() => {
                        setShowLogin(false);
                        setShowRegister(true);
                    }}
                />
            )}

            {showRegister && (
                <RegisterModal
                    onClose={() => setShowRegister(false)}
                />
            )}
        </div>
    );
}
