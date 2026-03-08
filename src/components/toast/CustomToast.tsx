import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import { toast } from 'react-toastify';

export const showMaxLinksToast = () => {
  toast.dismiss();
  toast(
    <div className="flex items-center gap-3 w-[264px] mx-auto min-h-[44px] !px-4 !py-3 bg-white rounded-lg border border-[#E5E5E5] mt-8 sm:mt-10">
      <Image src={appImages.iconWarning.src} alt="warning" width={16} height={16} className="!w-4 !h-4 flex-shrink-0" />
      <span className="text-sm font-medium text-[#DC2626]">Chỉ được thêm đối đa 10 liên kết</span>
    </div>,
    {
      position: 'top-center',
      autoClose: 2000,
      hideProgressBar: true,
      closeButton: false,
      style: { background: 'transparent', boxShadow: 'none' },
    }
  );
};

export const showMinLinksToast = () => {
  toast.dismiss();
  toast(
    <div className="flex items-center gap-3 w-[219px] mx-auto min-h-[44px] !px-3 !py-2 bg-white rounded-lg border border-[#E5E5E5] mt-8 sm:mt-10">
      <Image src={appImages.iconWarning.src} alt="warning" width={16} height={16} className="!w-4 !h-4 flex-shrink-0" />
      <span className="text-sm !font-medium text-[#DC2626]">Thêm ít nhất một liên kết</span>
    </div>,
    {
      position: 'top-center',
      autoClose: 2000,
      hideProgressBar: true,
      closeButton: false,
      style: { background: 'transparent', boxShadow: 'none' },
    }
  );
};
