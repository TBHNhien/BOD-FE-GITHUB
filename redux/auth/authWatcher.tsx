'use client';
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { getBasketId, getBuyNowBasketId } from '@/lib/helper';
import Cookies from "js-cookie";
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getProfile } from '../store/slices/auth/auth.action';
import { getBasketAsync, getBuyNowBasketAsync } from '../store/slices/cart/cart.action';
import { AppDispatch } from '../store/store';
import { APP_VERSION } from '@/lib/version';

export default function AppWatcher () {
    const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
    const basketId = getBasketId()
    const buyNowBasketId = getBuyNowBasketId()
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        console.log("version: " + APP_VERSION);
    },[])
    
    useEffect(() => {
        if(access_token){
            dispatch(getProfile())
        }
    }, [access_token])

    useEffect(() => {
        if(basketId){
            dispatch(getBasketAsync(basketId))
        }
    }, [basketId])

    useEffect(() => {
        if(buyNowBasketId){
            dispatch(getBuyNowBasketAsync(buyNowBasketId))
        }
    }, [buyNowBasketId, dispatch])

    return null;
}