'use client';
import React, { useEffect } from 'react'
import Cookies from "js-cookie";
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { useDispatch } from 'react-redux';
import { getProfile } from '../store/slices/auth/auth.action';
import { AppDispatch } from '../store/store';

export default function AppWatcher () {
    const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
    const dispatch = useDispatch<AppDispatch>();
    
    useEffect(() => {
        if(access_token){
            dispatch(getProfile())
        }
    }, [access_token])

    return null;
}