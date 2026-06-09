  'use client'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import LoginModal from '@/components/auth/LoginModal';
import { CHANGE_PASSWORD, FORGOT_PASSWORD, LOGIN, REGISTER, VERIFY_PHONE } from '../store/slices/auth/type';
import { closeAuthModal, openForgotPassword, openLogin, openRegister } from '../store/slices/auth/authModal.reducer';
import RegisterModal from '@/components/auth/RegistrerModal';
import ForgotPasswordModal from '@/components/auth/ForgotPasswordModal';
import ChangePasswordModal from '@/components/auth/ChangePassword/ChangePasswordModal';
import VerifyPhoneModal from '@/components/auth/VerifyPhoneModal';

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
                onSwitchLogin={(phoneVal) => dispatch(openLogin(phoneVal))}
                onClose={() => dispatch(closeAuthModal())}
            />
            <VerifyPhoneModal
                isOpen={isOpen && authType === VERIFY_PHONE}
                onSwitchLogin={(phoneVal) => dispatch(openLogin(phoneVal))}
                onClose={() => dispatch(closeAuthModal())}
            />
            <ForgotPasswordModal 
                isOpen={isOpen && authType === FORGOT_PASSWORD}
                onSwitchLogin={() => dispatch(openLogin())}
                onClose={() => dispatch(closeAuthModal())}
            />
            <ChangePasswordModal
                isOpen={isOpen && authType === CHANGE_PASSWORD}
                onSwitchForgotPassword={() => dispatch(openForgotPassword())}
                onClose={() => dispatch(closeAuthModal())}
            />
        </>
    )
}

export default authManager