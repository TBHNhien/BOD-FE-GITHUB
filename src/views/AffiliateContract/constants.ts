import { appImages } from "@/constants/appInfo"
import { ERROR_CODE } from "@/constants/error"

export const ERROR_CONFIG = {
    [ERROR_CODE.INVALID_TOKEN]: {
        icon: appImages.LinkAff,
        title: "Đường dẫn không hợp lệ hoặc đã hết hạn",
        description: "Liên kết truy cập không hợp lệ, đã hết hạn hoặc không còn hiệu lực.",
        buttonText: "Về trang chủ",
    },
    [ERROR_CODE.ACCESS_DENIED]: {
        icon: appImages.NotAccess,
        title: "Không có quyền truy cập",
        description: "Bạn không có quyền xem hợp đồng này. Vui lòng đăng nhập bằng tài khoản phù hợp.",
        buttonText: "Đăng nhập lại",
    },
    [ERROR_CODE.COLLABORATOR_NOT_REGISTERED]: {
        icon: appImages.NotAccess,
        title: "Chưa đăng ký cộng tác viên",
        description: "Tài khoản của bạn chưa được đăng ký làm cộng tác viên. Vui lòng đăng ký trước.",
        buttonText: "Về trang chủ",
    },
}

export const companyInfo = {
    name: 'CÔNG TY CỔ PHẦN MEBI FARM',
    nameInternational: 'MEBI FARM CORPORATION',
    nameAbbreviated: 'MEBI FARM CORP',
    taxCode: '0314278119',
    address: 'Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng, Việt Nam',
    representative: 'LÂM THÚY ÁI',
    phone: '0914126302',
    businessLicense: 'Trồng trọt, chăn nuôi hỗn hợp',
}