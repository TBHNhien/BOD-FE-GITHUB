'use client'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import LoginModal from '@/components/auth/LoginModal';
import { FORGOT_PASSWORD, LOGIN, REGISTER } from '../store/slices/auth/type';
import { closeAuthModal, openForgotPassword, openLogin, openRegister } from '../store/slices/auth/authModal.reducer';
import RegisterModal from '@/components/auth/RegistrerModal';
import ForgotPasswordModal from '@/components/auth/ForgotPasswordModal';

const authManager = () => {
    const { isOpen, authType } = useSelector((state:RootState) => state.authModal);
    const dispatch = useDispatch<AppDispatch>();
    return (
        <>
            <LoginModal 
                isOpen={isOpen && authType === LOGIN}
                onSwitchRegister={() => dispatch(openRegister())}
                onSwitchForgotPassword={() => dispatch(openForgotPassword())}
                onClose={() => dispatch(closeAuthModal())}
            />
            <RegisterModal 
                isOpen={isOpen && authType === REGISTER}
                onSwitchLogin={() => dispatch(openLogin())}
                onClose={() => dispatch(closeAuthModal())}
            />
            <ForgotPasswordModal 
                isOpen={isOpen && authType === FORGOT_PASSWORD}
                onSwitchLogin={() => dispatch(openLogin())}
                onClose={() => dispatch(closeAuthModal())}
            />
        </>
    )
}

export default authManager