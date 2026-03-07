"use client";

import React, { useState } from 'react';
import Banner from './components/Banner';
import LoginModal from '@/components/auth/LoginModal';
import RegisterModal from '@/components/auth/registerModal';

export default function AffiliateLanding() {
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);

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
