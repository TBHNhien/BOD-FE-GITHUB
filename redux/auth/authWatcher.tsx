'use client';
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { getBasketId, getBuyNowBasketId, getOrCreateDeviceId } from '@/lib/helper';
import Cookies from "js-cookie";
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getProfile, updateToken } from '../store/slices/auth/auth.action';
import { getBasketAsync, getBuyNowBasketAsync } from '../store/slices/cart/cart.action';
import { AppDispatch } from '../store/store';
import { APP_VERSION } from '@/lib/version';
import { getDeviceInfo } from '@/lib/device-info';
import { getFcmToken } from '@/lib/firebase';

export default function AppWatcher () {
    const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
    const basketId = getBasketId()
    const buyNowBasketId = getBuyNowBasketId()
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        console.log("version: " + APP_VERSION);
    },[])
    
    useEffect(() => {
        const syncProfileAndFCM = async () => {
            if (!access_token) 
                return;

            try {
                await dispatch(getProfile());

                const deviceInfo = getDeviceInfo();
                const deviceUUID = getOrCreateDeviceId();
                const token = await getFcmToken();
                await dispatch(updateToken({deviceID: deviceUUID, deviceName: deviceInfo.deviceName, token}))
            } catch (error) {
                console.log('Sync failed:', error);
            }
        };

        syncProfileAndFCM();
    }, [access_token, dispatch]);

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