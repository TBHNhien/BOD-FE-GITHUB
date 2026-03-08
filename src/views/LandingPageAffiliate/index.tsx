"use client";

import React, { useState } from 'react';
import Banner from './components/Banner';
// import RegisterModal from '@/components/auth/registerModal';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store/store';
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer';

export default function AffiliateLanding() {
    const dispatch = useDispatch();
    const [showRegister, setShowRegister] = useState(false);
    const auth: any = useSelector((state: RootState) => state.auth.user);


    const handleShowModalLogin = () => {
        dispatch(openLogin());
    }

    return (
        <div className='w-full'>
            <div className='block cursor-pointer' onClick={handleShowModalLogin}>
                <Banner />
            </div>
 
            {/*{showRegister && (
                <RegisterModal
                    isOpen={showRegister}
                    onClose={() => setShowRegister(false)}
                />
            )} */}
        </div>
    );
}
