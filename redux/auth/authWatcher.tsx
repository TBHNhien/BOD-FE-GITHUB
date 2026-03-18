'use client';
import React, { useEffect } from 'react'
import Cookies from "js-cookie";
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { useDispatch } from 'react-redux';
import { getProfile } from '../store/slices/auth/auth.action';
import { AppDispatch } from '../store/store';
import { getBasketId } from '@/lib/helper';
import { getBasket } from '../store/slices/cart/cart.action';

export default function AppWatcher () {
    const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
    const basketId = getBasketId()
    const dispatch = useDispatch<AppDispatch>();
    
    useEffect(() => {
        if(access_token){
            dispatch(getProfile())
        }
    }, [access_token])

    useEffect(() => {
        if(basketId){
            dispatch(getBasket(basketId))
        }
    }, [basketId])

    return null;
}