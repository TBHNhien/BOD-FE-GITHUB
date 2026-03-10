'use client'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import LoginModal from '@/components/auth/LoginModal';
import { LOGIN, REGISTER } from '../store/slices/auth/type';
import { closeAuthModal, openLogin, openRegister } from '../store/slices/auth/authModal.reducer';
import RegisterModal from '@/components/auth/RegistrerModal';

const authManager = () => {
    const { isOpen, authType } = useSelector((state:RootState) => state.authModal);
    const dispatch = useDispatch<AppDispatch>();
    return (
        <>
            <LoginModal 
                isOpen={isOpen && authType === LOGIN}
                onSwitchRegister={() => dispatch(openRegister())}
                onClose={() => dispatch(closeAuthModal())}
            />
            <RegisterModal 
                isOpen={isOpen && authType === REGISTER}
                onSwitchLogin={() => dispatch(openLogin())}
                onClose={() => dispatch(closeAuthModal())}
            />
        </>
    )
}

export default authManager