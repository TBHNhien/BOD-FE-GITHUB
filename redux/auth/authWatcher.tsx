'use client';
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { getBasketId, getBuyNowBasketId, getOrCreateDeviceId } from '@/lib/helper';
import Cookies from "js-cookie";
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getProfile, updateToken, loginSSO, updateCookie } from '../store/slices/auth/auth.action';
import { getBasketAsync, getBuyNowBasketAsync } from '../store/slices/cart/cart.action';
import { AppDispatch, store } from '../store/store';
import { APP_VERSION } from '@/lib/version';
import { getDeviceInfo } from '@/lib/device-info';
import { getFcmToken } from '@/lib/firebase';
import { useSession, signOut } from 'next-auth/react';
import { showCustomToast } from '@/components/toast/CustomToast';
import { useRouter } from 'next/navigation';

export default function AppWatcher () {
    const router = useRouter();
    const access_token = Cookies.get(MEBI_ACCESS_TOKEN);
    const basketId = getBasketId()
    const buyNowBasketId = getBuyNowBasketId()
    const dispatch = useDispatch<AppDispatch>();
    const { data: session, status } = useSession();

    useEffect(() => {
        console.log("version: " + APP_VERSION);
    },[])

    useEffect(() => {
        const handleSSOLogin = async () => {
            if (status === 'authenticated' && !access_token && session?.provider) {
                try {
                    await dispatch(loginSSO({
                        provider: session.provider,
                        accessToken: session.accessToken,
                        idToken: session.idToken
                    }));
                    try {
                        await dispatch(updateCookie());
                    } catch (cookieError) {
                        console.error(cookieError);
                    }
                    await dispatch(getProfile());
                    const affiliateStatus = store.getState().auth.affiliate.status;
                    if (affiliateStatus === 'Active') {
                        router.push('/affiliate');
                    }
                } catch (error: any) {
                    showCustomToast({ message: error || 'Đăng nhập thất bại', type: 'error' });
                    await signOut({ redirect: false });
                }
            }
        };

        handleSSOLogin();
    }, [session, status, access_token, dispatch]);
    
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