
const API_URL = process.env.NEXT_PUBLIC_API_URL
const API = '/api/v1'
const BASE_URL = `${API_URL + API}`

export const ApiRouters = {
    SEND_OTP : `${BASE_URL}/auth/send-otp`,
    VERIFY_OTP : `${BASE_URL}/auth/verify-otp`,
    REGISTER : `${BASE_URL}/auth/register`,
    AUTHENTICATION: `${BASE_URL}/auth`,
    LOGIN_GOOGLE: `${BASE_URL}/auth/google`,
    LOGIN_FACEBOOK: `${BASE_URL}/auth/facebook`,
    CHECK_PHONE: `${BASE_URL}/auth/check-phone`,
    USER: `${BASE_URL}/profile`,
    RANK: `${BASE_URL}/ranks`,
    MY_RANK: `${BASE_URL}/user-ranks/me`,
    CATEGORIES: `${BASE_URL}/categories`,
    PRODUCT: `${BASE_URL}/products`,
    BASKET: `${BASE_URL}/baskets`,
    PROVINCE: `${BASE_URL}/provinces`,
    WARDS: `${BASE_URL}/wards`,
    ADDRESS: `${BASE_URL}/addresses`,
    DELIVERY: {
        METHOD: `${BASE_URL}/delivery-methods`,
        CALCULATE_FEE: `${BASE_URL}/delivery-methods/calculate-fee`
    },
    PAYMENTS: {
        METHOD: `${BASE_URL}/payment-methods`,
        CHECKOUT: `${BASE_URL}/payments`,
        STATUS: `${BASE_URL}/payments/status`
    },
    ORDERS: `${BASE_URL}/orders`,
    COLLABORATORS: `${BASE_URL}/collaborators`,
    PROMOTION: `${BASE_URL}/promotions`,
    FILE: `${BASE_URL}/files`,
    COUPON: `${BASE_URL}/coupons`,
    COOKIE: BASE_URL + '/cookies',
    BANNER: BASE_URL + '/banners',
    STORE: BASE_URL + '/stores',
    RECURRING_ORDER: `${BASE_URL}/recurring-orders`,
    TAX_INFO: `${BASE_URL}/tax-number`,
    STORE_INFO: `${BASE_URL}/stores`,
    FCM_TOKEN: `${BASE_URL}/fcm-tokens`,
    CONTACTS: `${BASE_URL}/contacts`,
    FAQ: `${BASE_URL}/faqs`,
    NOTIFICATION: `${BASE_URL}/notifications`,
    BLOG: `${BASE_URL}/blogs`,
    POINT_HISTORIES: `${BASE_URL}/point-histories`,
    REWARDS_EXCHANGES: `${BASE_URL}/rewards/exchanges`,
}
