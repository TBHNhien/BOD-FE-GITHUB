'use client';

import { getProfileCollaborators, acceptContract, rejectContract, getCollaboratorsContract, logoutUser } from '@/redux/store/slices/auth/auth.action';
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer';
import React, { useCallback, useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { Loader } from '@/components/loading/loading';
import { showCustomToast } from '@/components/toast/CustomToast';
import { useRouter, useSearchParams } from 'next/navigation';
import Contract from './Component.tsx/Contract';
import { ContractInfo } from '@/interface/auth';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Breadcrumb from '@/components/layout/breadcrumb';
import RejectModal from './Component.tsx/RejectModal';
import Cookies from 'js-cookie';
import { MEBI_ACCESS_TOKEN } from '@/constants/cookies';
import { ERROR_CODE } from '@/constants/error';
import { getErrorMessage } from '@/lib/helper';
import ErrorModal from './Component.tsx/ErrorModal';
import { ROUTE_PATHS } from '@/constants/route-paths';

const AffiliateContract = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);

    useEffect(() => {
        setCrumb({
            name: 'Thông tin hợp đồng',
            pathname: '#',
        });
    }, [setCrumb]);

    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token') || Array.from(searchParams.keys())[0] || null;
    const dispatch = useDispatch<AppDispatch>();
    
    const [contractInfo, setContractInfo] = useState<ContractInfo>();
    const [agreed, setAgreed] = useState(false);
    const [loadingAccept, setLoadingAccept] = useState(false);
    const [openReject, setOpenReject] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [loadingReject, setLoadingReject] = useState(false);
    const [loadingProfile, setLoadingProfile] = useState(true);
    const [hasMounted, setHasMounted] = useState(false);
    
    const [error, setError] = useState<{ code: string | null; message: string } | null>(null);

    useEffect(() => {
        setHasMounted(true);
    }, []);

    const user = useSelector((state: RootState) => state.auth.user);
    const isLoggedIn = !!user;

    const parseApiError = useCallback((err: any) => {
        const errCode = err?.errorCode || err?.errors?.[0]?.code || null;
        let message = 'Không thể lấy thông tin hợp đồng. Vui lòng thử lại sau.';

        if (!err || err === 'No response') {
            message = 'Không có phản hồi từ máy chủ. Vui lòng thử lại sau';
        } else if (
            errCode === ERROR_CODE.COLLABORATOR_NOT_REGISTERED ||
            errCode === ERROR_CODE.INVALID_TOKEN ||
            errCode === ERROR_CODE.ACCESS_DENIED
        ) {
            message = getErrorMessage(err, 'Đã xảy ra lỗi, vui lòng thử lại sau.');
        }

        return { code: errCode, message };
    }, []);

    const handleAffiliateContract = useCallback(async () => {
        try {
            setLoadingProfile(true);
            const res = await dispatch(getCollaboratorsContract(token || ''));
            if (res?.success) {
                setContractInfo(res.data);
                setError(null);
            } else {
                setError({
                    code: null,
                    message: 'Không tìm thấy thông tin hợp đồng.',
                });
            }
        } catch (err: any) {
            setError(parseApiError(err));
        } finally {
            setLoadingProfile(false);
        }
    }, [token, dispatch, parseApiError]);

    const handleAcceptConfirm = async () => {
        if (!agreed || loadingAccept) return;
        try {
            setLoadingAccept(true);
            const success = await dispatch(acceptContract());
            if (success) {
                showCustomToast({ message: "Xác nhận hợp đồng thành công", type: 'success' });
                dispatch(getProfileCollaborators());
                router.push(ROUTE_PATHS.AFFILIATE);
            }
        } catch (err: any) {
            console.error(err);
            showCustomToast({ message: err || "Xác nhận hợp đồng thất bại", type: 'error' });
        } finally {
            setLoadingAccept(false);
        }
    };

    const handleRejectConfirm = async () => {
        if (!rejectReason.trim() || loadingReject) return;
        try {
            setLoadingReject(true);
            const success = await dispatch(rejectContract(rejectReason));
            if (success) {
                setOpenReject(false);
                setRejectReason('');
                showCustomToast({ message: "Từ chối hợp đồng thành công", type: 'success' });
                dispatch(getProfileCollaborators());
                router.push(ROUTE_PATHS.HOME);
            }
        } catch (err: any) {
            console.error(err);
            showCustomToast({ message: err || "Từ chối hợp đồng thất bại", type: 'error' });
        } finally {
            setLoadingReject(false);
        }
    };

    const accessToken = Cookies.get(MEBI_ACCESS_TOKEN);

    useEffect(() => {
        if (!token) {
            router.push(ROUTE_PATHS.HOME);
        }
    }, [token, router]);

    useEffect(() => {
        if (token && !accessToken && !user) {
            dispatch(openLogin());
        }
    }, [user, accessToken, token, dispatch]);

    useEffect(() => {
        if (isLoggedIn && token) {
            handleAffiliateContract();
        }
    }, [isLoggedIn, token, handleAffiliateContract]);

    useEffect(() => {
        if (!isLoggedIn) {
            setContractInfo(undefined);
        }
    }, [isLoggedIn]);

    const activeError = useMemo(() => {
        if (error) return error;
        if (!user) {
            return {
                code: ERROR_CODE.ACCESS_DENIED,
                message: '',
            };
        }
        if (!contractInfo) {
            return {
                code: null,
                message: 'Không tìm thấy thông tin hợp đồng.',
            };
        }
        return null;
    }, [error, user, contractInfo]);

    const handleErrorClose = useCallback(async () => {
        const errorCodeToClose = activeError?.code;
        if (errorCodeToClose === ERROR_CODE.ACCESS_DENIED) {
            await dispatch(logoutUser());
            dispatch(openLogin());
        } else {
            router.push(ROUTE_PATHS.HOME);
        }
        setError(null);
    }, [activeError, dispatch, router]);

    const isAuthLoading = accessToken && !user;

    if (!hasMounted || isAuthLoading || (user && loadingProfile) || !token) {
        return (
            <div className="w-full bg-[#FFF8F5] min-h-[500px] flex justify-center items-center">
                <Loader />
            </div>
        );
    }

    return (
        <div className="min-h-[500px] bg-[#FFF8F5] py-4">
            <div className="container-page flex flex-col gap-4">
                <Breadcrumb />
                
                {activeError ? (
                    <div className="w-full min-h-[400px] flex items-start justify-center">
                        <ErrorModal
                            errorCode={activeError.code}
                            message={activeError.message}
                            onClose={handleErrorClose}
                        />
                    </div>
                ) : (
                    <Contract
                        data={contractInfo!}
                        agreed={agreed}
                        setAgreed={setAgreed}
                        loadingAccept={loadingAccept}
                        handleAcceptConfirm={handleAcceptConfirm}
                        setOpenReject={setOpenReject}
                    />
                )}
            </div>
            
            <RejectModal
                openReject={openReject}
                setOpenReject={setOpenReject}
                rejectReason={rejectReason}
                setRejectReason={setRejectReason}
                loadingReject={loadingReject}
                handleRejectConfirm={handleRejectConfirm}
            />
        </div>
    );
};

export default AffiliateContract;
