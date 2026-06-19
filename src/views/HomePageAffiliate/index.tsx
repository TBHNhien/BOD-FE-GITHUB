"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import { showCustomToast } from '@/components/toast/CustomToast';
import { User } from '@/interface/auth';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import PersonalInfoSection from './components/PersonalInfoSection';
import SocialLinksField from './components/SocialLinksField';
import { affiliateFormSchema } from './schemas';
import { AffiliateFormValues } from './types/types';
import { registerCollaborators, verifyOtpCollaborator } from '@/redux/store/slices/auth/auth.action';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed';
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer';
import { ROUTE_PATHS } from '@/constants/route-paths';

export default function AffiliateMain() {
  const user: User = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
  const isPhoneConfirmed = usePhoneConfirmed();
  const [otpVerified, setOtpVerified] = useState(false);

  useEffect(() => {
    if (user && !isPhoneConfirmed) {
      dispatch(openVerifyPhone());
    }
  }, [isPhoneConfirmed, user, dispatch]);
  useEffect(() => {
    setCrumb({
      name: "Tiếp thị liên kết",
      pathname: '#',
    })
  }, [setCrumb])
  const methods = useForm<AffiliateFormValues>({
    resolver: zodResolver(affiliateFormSchema),
    defaultValues: {
      links: [],
      fullName: '',
      phoneNumber: '',
      email: '',
      otp: '',
      agreeTerms: false,
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    if (user) {
      methods.reset({
        links: methods.getValues('links') ?? [],
        fullName: user.fullName ?? '',
        phoneNumber: user.phone ?? '',
        email: user.email ?? '',
        otp: methods.getValues('otp') ?? '',
        agreeTerms: methods.getValues('agreeTerms') ?? false,
      });
    }
  }, [user, methods]);

  const onSubmit = async (data: AffiliateFormValues) => {
    if (!isPhoneConfirmed) {
      dispatch(openVerifyPhone());
      return;
    }

    try {
      if (!otpVerified) {
        if (data.otp && data.otp.length === 4) {
          await dispatch(verifyOtpCollaborator({ email: data.email, otpCode: data.otp }));
          setOtpVerified(true);
        } else {
          showCustomToast({ message: "Vui lòng nhập đầy đủ mã xác minh 4 số", type: 'error' });
          return;
        }
      }

      const submitData = {
        ...data,
        fullName: user?.fullName || ''
      };
      const res = await dispatch(registerCollaborators(submitData));
      if (res) {
        router.push(ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS)
      }
    } catch (error: any) {
      showCustomToast({ message: error || "Đăng ký thất bại", type: 'error' });
    }
  };

  const onError = () => {
    const links = methods.getValues('links');
    if (!links || links.length === 0) {
      showCustomToast({ message: 'Thêm ít nhất một liên kết', type: 'error' });
    }
  };

  const watchedFullName = methods.watch('fullName') ?? '';
  const watchedPhoneNumber = methods.watch('phoneNumber') ?? '';
  const watchedEmail = methods.watch('email') ?? '';
  const watchedOtp = methods.watch('otp') ?? '';
  const watchedAgree = methods.watch('agreeTerms') ?? false;

  const isFormComplete = (watchedFullName ?? '').trim().length > 0 && (watchedOtp ?? '').trim().length > 0 && (watchedPhoneNumber ?? '').trim().length > 0 && (watchedEmail ?? '').trim().length > 0 && watchedAgree === true;
  return (
    <div className='w-full bg-[#FFF8F5] py-3'>
      <div className='container-page py-3 flex flex-col gap-3'>
        <Breadcrumb />
        <div className='bg-[#FFFFFF] rounded-[8px] shadow-sm'>
          <h2 className="text-sm sm:text-[16px] font-bold border-b text-[#0A0A0A] !p-4 sm:!p-4">Đăng ký tiếp thị liên kết</h2>
          <div className='!p-4 sm:!p-4 xs:!pt-0'>
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit, onError)} className="space-y-4">
                <section className="gap-4">
                  <h3 className="text-sm sm:text-base font-bold text-[#0A0A0A] !pb-2">
                    Chọn nền tảng quảng bá của bạn<span className="text-red-500">*</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#737373] !mb-4">
                    Để hoàn tất đăng ký Affiliate, vui lòng liên kết
                    <span className="font-bold text-[#EB5E25]"> ít nhất 01 nền tảng quảng bá</span> mà bạn sử dụng.
                    <span className="font-bold text-[#EB5E25]"> Liên kết càng nhiều nền tảng, cơ hội được phê duyệt càng cao.</span> Mỗi nền tảng chỉ hỗ trợ 01 liên kết.{' '}
                    {/* <Link
                      href="#"
                      className="text-[#EB5E25] underline hover:opacity-80"
                    >
                      Tìm hiểu thêm.
                    </Link> */}
                  </p>

                  <div className="border border-gray-200 shadow-sm rounded-[8px] !p-3 sm:!p-4 !py-0 sm:!py-0">
                    <SocialLinksField />
                  </div>
                </section>
                <PersonalInfoSection otpVerified={otpVerified} setOtpVerified={setOtpVerified} />
                <div className="flex justify-center sm:!p-0">
                  <Button
                    type="submit"
                    disabled={!isFormComplete || methods.formState.isSubmitting}
                    className="bg-[#EB5E25] text-white font-bold py-3 w-full sm:w-auto px-4 rounded-lg hover:bg-[#EB5E25] btn-hover-glow transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {methods.formState.isSubmitting ? 'Đang đăng ký...' : 'Đăng ký'}
                  </Button>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </div>
  );
}
