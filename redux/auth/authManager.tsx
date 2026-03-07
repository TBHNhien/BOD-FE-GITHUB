'use client'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import LoginModal from '@/components/auth/LoginModal';
import { LOGIN } from '../store/slices/auth/type';
import { closeAuthModal } from '../store/slices/auth/authModal.reducer';

const authManager = () => {
    const { isOpen, authType } = useSelector((state:RootState) => state.authModal);
    const dispatch = useDispatch<AppDispatch>();
    return (
        <>
            <LoginModal 
                isOpen={isOpen && authType === LOGIN}
                onClose={() => dispatch(closeAuthModal())}
            />
        </>
    )
}

export default authManager