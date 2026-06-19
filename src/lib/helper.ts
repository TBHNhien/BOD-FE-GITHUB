import { addMonths, format, isAfter, isBefore, min, parseISO, startOfDay } from 'date-fns';
import Cookies from "js-cookie";

import { OptionType } from '@/components/ui/react-select/select';
import { AFFILIATE_STATUS, COOKIE_NET, CURRENCY, MEBI_ACCESS_TOKEN, MEBI_REFRESH_TOKEN } from '@/constants/cookies';
import { CustomerComment } from '@/interface/customer';
import { COMMENT_STORAGE_KEY, GUEST_ADDRESS_STORAGE_KEY } from '@/constants/type';
import { CartStorage } from '@/interface/cart';
import { appImages, PAYMENT_ICONS, PAYMENT_METHOD_CODES, TRANSPORT } from '@/constants/appInfo';
import { Coupon } from '@/interface/coupon';
import { initialState } from '@/redux/store/slices/auth/authSlice.reducer';
import { BlogItem } from '@/views/News/data';
import { User } from '@/interface/auth';
import { SSO_PROVIDERS } from '@/redux/store/slices/auth/type';
import { ERROR_CODE } from '@/constants/error';

export function infoTotalTable(
  page: number,
  limit: number,
  total: number
): string {
  let startIndex = total === 0 ? 0 : (page - 1) * limit + 1
  let endIndex = total === 0 ? 0 : page * limit
  if (endIndex > total) endIndex = total

  return `${startIndex} - ${endIndex} / ${total} kết quả`
}

export function parseJSON(cookie: any) {
  return cookie && JSON.parse(cookie?.value || cookie)
}

export function clearCookie(name: string) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
}

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  return date.toLocaleDateString('vi-VN');
};

export const getBlogImageUrl = (url?: string, fallbackUrl: string = ''): string => {
  if (!url) return fallbackUrl;
  return url.startsWith('http') || url.startsWith('/')
    ? url
    : `${process.env.NEXT_PUBLIC_FILE_URL || ''}/${url}`;
};

export const formatTime = (dateString?: string) => {
  if (!dateString) 
    return '';
  const date = new Date(dateString);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

export const formatDateTime = (dateString?: string | null, isDateFirst: boolean = true) => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    if (!isDateFirst) {
      return `${hours}:${minutes} - ${day}/${month}/${year}`;
    }
    return `${day}/${month}/${year}, ${hours}:${minutes}`;
  } catch {
    return '';
  }
};

export const getQueryParams = (params: any) =>
  params
    ? Object.entries(params)
        .filter(([key, value]) => key !== 'queryParams' && value)
        .map(([key, value]) => `${key}=${value}`)
        .join('&')
    : ''
/**
 * Convert format `yyyy-MM-dd` to `dd-MM-yyyy`.
 *
 * @param dateString - `yyyy-MM-dd`.
 * @returns `dd-MM-yyyy`.
 */
export const convertDateFormatddMMyyyy = (
  dateString: string,
  delimiter: string = '/'
): string => {
  if (!dateString) return ''
  const [year, month, day] = dateString.split('-')
  return `${day}${delimiter}${month}${delimiter}${year}`
}
export type YearMonthModel = { year: number; month: number }
export const generateYearMonthOfPrev2Current2 = () => {
  const currentDate = new Date()
  let currentYear = currentDate.getFullYear()

  const result: YearMonthModel[] = []

  for (let i = 0; i < 12; i++) {
    result.push({ year: currentYear - 1, month: i })
  }

  for (let i = 0; i < 12; i++) {
    result.push({ year: currentYear, month: i })
  }

  return result
}

export const generateYearMonthOfPrev2Current = (
  existYearMonth?: YearMonthModel[],
  prev?: number, // year prev
  next?: number // year next
) => {
  if (!existYearMonth) {
    existYearMonth = []

    const currentDate = new Date()
    let currentYear = currentDate.getFullYear()

    for (let i = 0; i < 12; i++) {
      existYearMonth.push({ year: currentYear - 1, month: i })
    }

    for (let i = 0; i < 12; i++) {
      existYearMonth.push({ year: currentYear, month: i })
    }
  } else {
    if (prev > 0) {
      var firstYear = existYearMonth.at(0)?.year - 1
      for (let i = 0; i < 12; i++) {
        existYearMonth.unshift({ year: firstYear, month: i })
      }
    } else if (next > 0) {
      var lastYear = existYearMonth.at(-1)?.year + 1
      for (let i = 0; i < 12; i++) {
        existYearMonth.push({
          year: lastYear,
          month: i,
        })
      }
    }
  }
  return existYearMonth
}

export const parseToOptionType = (
  data: any[],
  label: string,
  value: string
) => {
  if (!data) return []
  return data.map((i) => {
    return {
      label: i[label].toString(),
      value: i[value].toString(),
    } as OptionType
  })
}

export const addLanguageParam = (relativeUrl: string, language = 'en') => {
  if (!relativeUrl) return relativeUrl
  const [path, queryString] = relativeUrl.split('?')
  const searchParams = new URLSearchParams(queryString || '')
  searchParams.set('language', language)
  return `${path}?${searchParams.toString()}`
}

export const setExpiredTime = () => {
  return new Date(Date.now() + 2 * 60 * 60 * 1000) //2h
}

export const isValidUrl = (url: string) => {
  try {
    new URL(url)
    return true
  } catch (_) {
    return false
  }
}

export const saveCartToStorage = (data: CartStorage) => {
  if (typeof window === "undefined") 
    return;
  try {
    window.localStorage.setItem("cart", JSON.stringify(data));
  } catch (error) {
    console.error("Save cart failed:", error);
  }
};

export const saveOrderToStorage = (data: any) => {
  if(typeof window === "undefined")
    return;
  try {
    window.localStorage.setItem("order", JSON.stringify(data));
  } catch (error) {
    console.log(error)
  }
}

export const getOrderFromStorage = <T = any>(): T | null => {
  if (typeof window === "undefined") return null

  try {
    const raw = window.localStorage.getItem("order")
    if (!raw) return null

    return JSON.parse(raw) as T
  } catch (error) {
    console.log(error)
    return null
  }
}

export const saveCartToSessionStorage = (data: CartStorage) => {
  if (typeof window === "undefined") 
    return;
  try {
    window.sessionStorage.setItem("cartBuyNow", JSON.stringify(data));
  } catch (error) {
    console.error("Save cart failed:", error);
  }
};

export const RemoveCart = () => {
  localStorage.removeItem("cart");
}

export const RemoveCartByNow = () => {
  sessionStorage.removeItem("cartBuyNow");
}

export const RemoveOrder = () => {
  localStorage.removeItem("order")
}

export const getBasketId = (): string | null => {
  if (typeof window === "undefined") 
    return null;

  try {
    const cart = window.localStorage.getItem("cart");
    if (!cart) 
      return null;
    const parsed = JSON.parse(cart);
    return parsed?.basketId || null;
  } catch (error) {
    console.error("Get basketId failed:", error);
    return null;
  }
};

export const getBuyNowBasketId = (): string | null => {
  if (typeof window === "undefined") 
    return null;

  try {
    const cart = window.sessionStorage.getItem("cartBuyNow");
    if (!cart) 
      return null;
    const parsed = JSON.parse(cart);
    return parsed?.basketId || null;
  } catch (error) {
    console.error("Get basketId failed:", error);
    return null;
  }
}

export const removeBuyNowBasketId = () => {
  if (typeof window === "undefined") return;
  
  try {
    sessionStorage.removeItem("cartBuyNow");
  } catch (error) {
    console.error("Remove buyNowBasketId failed:", error);
  }
}

export const saveAuthToStorage = (data: any) => {
  if (typeof window !== "undefined") {
    const now = new Date();

    const item = {
      value: data,
      expiry: now.getTime() + 24 * 60 * 60 * 1000,
    };

    localStorage.setItem("auth", JSON.stringify(item));
  }
};

export const saveAddressToStorage = (address: string) => {
  if(typeof window !== "undefined"){
    const now = new Date();
    const item = {
      value: address,
      expiry: now.getTime() + 24 * 60 * 60 * 1000,
    }
    localStorage.setItem("selectedAddress", JSON.stringify(item));
  }
}

export const saveGuestAddressesToStorage = (addresses: any) => {
  localStorage.setItem(GUEST_ADDRESS_STORAGE_KEY, JSON.stringify(addresses));
};

export const getGuestAddressFromStorage = () => {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(GUEST_ADDRESS_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    if (!parsed || typeof parsed !== "object") return null;

    return parsed;
  } catch (error) {
    console.log("read guest address storage error", error);
    return null;
  }
};

export const getSelectedAddress = (): string | null => {
  if (typeof window === "undefined") 
    return null;
  const itemStr = localStorage.getItem("selectedAddress");
  if (!itemStr) 
    return null;
  try {
    const item = JSON.parse(itemStr);

    const now = new Date();
    if (now.getTime() > item.expiry) {
      localStorage.removeItem("selectedAddress");
      return null;
    }
    return item.value;
  } catch {
    return null;
  }
};

export const setTokenAuth = (payload: { access: string, refresh: string }) => {
  Cookies.set(MEBI_ACCESS_TOKEN, payload.access, {
    expires: 3, 
    path: "/",
    secure: true,
    sameSite: "Lax",
  });

  Cookies.set(MEBI_REFRESH_TOKEN, payload.refresh, {
    expires: 3,
    path: "/",
    secure: true,
    sameSite: "Lax",
  });
};

export const setTokenSession = (payload: { access: string, refresh: string }) => {
  sessionStorage.setItem(MEBI_ACCESS_TOKEN, payload.access);
  sessionStorage.setItem(MEBI_REFRESH_TOKEN, payload.refresh)
}

export const removeTokenAuth = () => {
  Cookies.remove(MEBI_ACCESS_TOKEN);
  Cookies.remove(MEBI_REFRESH_TOKEN);
}
export const setCurrencyCookie = (code: string) => {
  Cookies.set(CURRENCY, code, {
    expires: 30,
    path: "/",
    secure: true,
    sameSite: "Lax",
  });
};

export const setAffiliateStatus = (status: string) => {
  Cookies.set(AFFILIATE_STATUS, status, {
    expires: 7,
    path: "/",
    secure: true,
    sameSite: "Lax",
  });
};

export const removeAffiliateStatus = () => {
  Cookies.remove(AFFILIATE_STATUS, { path: "/" });
};

export const saveCommentUserInfo = (data: CustomerComment, remember: boolean) => {
  if (typeof window === "undefined") 
    return;

  if (remember) {
    localStorage.setItem(
      COMMENT_STORAGE_KEY,
      JSON.stringify(data)
    );
  } else {
    localStorage.removeItem(COMMENT_STORAGE_KEY);
  }
}

export const getCommentUserInfo = (): CustomerComment | null => {
  if (typeof window === "undefined") 
    return null;

  const data = localStorage.getItem(COMMENT_STORAGE_KEY);

  if (!data) 
    return null;

  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
};

export const clearCommentUserInfo = () => {
  if (typeof window === "undefined") 
    return;
  localStorage.removeItem(COMMENT_STORAGE_KEY);
};

export const getCurrencyFromCookie = () => {
  return Cookies.get(CURRENCY) || 'USD';
};

export const loadStateFromLocalStorage = () => {
  if (typeof window === "undefined") return undefined;

  try {
    const addressRaw = localStorage.getItem(GUEST_ADDRESS_STORAGE_KEY);

    if (!addressRaw) 
      return undefined;

    const guestAddress = JSON.parse(addressRaw);

    return {
      auth: {
        ...initialState,
        guestAddress: {
          ...initialState.guestAddress,
          ...guestAddress,
        },
      },
    };
  } catch (e) {
    console.warn("Failed to load state from localStorage", e);
    return undefined;
  }
};

/**
 *
 * @param dateStr - covert "YYYY-MM-DD", example "2025-04-11".
 * @return April 11, 2025.
 */
export const formatDateToLongString = (dateStr: string) => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export const formatFlightChartData = ( days: { day: string, price: number }[] ) => {
  const today = startOfDay(new Date());
  const sixMonthLater = addMonths(today,  6);
  return days.filter((item) => {
    const date = parseISO(item.day);
    return isAfter(date, today) && isBefore(date, sixMonthLater)
  })
}

export const getFirstDayOfMonths = ( data: {date: string}[] ) => {
  const seen = new Set();
  const ticks: string[] = [];

  data.forEach((item) => {
    const month  = format(parseISO(item.date), 'yyyy-MM')
    if(!seen.has(month)) {
      seen.add(month);
      ticks.push(item.date)
    }
  })
  return ticks;
}

export const formatPrice = (value: number | string) => {
  if(!value)
    return "0đ";

  const number = typeof value === "string" ? Number(value) : value;
  
  return new Intl.NumberFormat("vi-VN").format(number) + "đ";
}

export const formatPriceShort = (value: number) => {
  if (value >= 1000) {
    const k = value / 1000
    if (Number.isInteger(k)) {
      return `${k}k`
    }
    return `${k.toFixed(1)}k`
  }

  return `${value}`
}

export const getDiscountLabel = (voucher: Coupon) => {
  const voucherName = voucher?.name || ''
  const percentMatch = voucherName.match(/(\d+(?:[.,]\d+)?)\s*%/)

  if (percentMatch?.[1]) {
    const percentValue = percentMatch[1].replace(',', '.')
    return `GIẢM ${percentValue}%`
  }

  if (voucher?.discountAmount) {
    return `GIẢM ${formatPriceShort(voucher.discountAmount)}`
  }
  return '--'
}

export const calculateOrderPoint = ({total, bonusPointPercentage = 1, ratio = 1000, voucherDiscount = 0,}: {
  total: number;
  bonusPointPercentage?: number;
  ratio?: number;
  voucherDiscount?: number
}) => {
  if (!total || total <= 0 || ratio <= 0) 
    return 0;
  const finalTotal = Math.max(total - voucherDiscount, 0);
  const rawPoint = (finalTotal / ratio) * bonusPointPercentage;
  return Math.floor(rawPoint);
};

export const calculateDiscountPercent = (sellingPrice: number, discount: number) => {
  if (!sellingPrice || !discount) 
    return 0;
  const percent = (discount / sellingPrice) * 100;
  return Math.floor(percent);
};

export const calculateOldPrice = (sellPrice: number, discount: number) => {
  const price = Number(sellPrice);
  const percent = Number(discount);

  if (!percent || percent <= 0) return price + "đ";

  if (percent >= 100) return price + "đ";

  const oldPrice = price / (1 - percent / 100);

  return Math.round(oldPrice) + "đ";
};

export const animateFlyToCart = (
  img: HTMLImageElement,
  cart: HTMLElement
) => {
  const imgRect = img.getBoundingClientRect();
  const cartRect = cart.getBoundingClientRect();

  const clone = img.cloneNode(true) as HTMLImageElement;

  clone.style.position = "fixed";
  clone.style.left = `${imgRect.left}px`;
  clone.style.top = `${imgRect.top}px`;
  clone.style.width = `${imgRect.width}px`;
  clone.style.height = `${imgRect.height}px`;
  clone.style.zIndex = "9999";
  clone.style.pointerEvents = "none";
  clone.style.transition = "all 0.8s cubic-bezier(0.65, -0.2, 0.25, 1.2)";

  document.body.appendChild(clone);

  requestAnimationFrame(() => {
    clone.style.left = `${cartRect.left}px`;
    clone.style.top = `${cartRect.top}px`;
    clone.style.width = "20px";
    clone.style.height = "20px";
    clone.style.opacity = "0.5";
    clone.style.transform = "scale(0.2)";
  });

  setTimeout(() => {
    clone.remove();
  }, 800);
};

export const getPaymentIcon = (code?: string) => {
  if (!code) 
    return appImages.codPayment.src;
  return PAYMENT_ICONS[code.toLowerCase()] || appImages.codPayment.src;
};

export const getPaymentMethodName = (code?: string): string => {
  if (!code) return 'Chưa thanh toán';
  const c = code.toLowerCase();
  switch (c) {
    case PAYMENT_METHOD_CODES.COD:
      return 'Tiền mặt';
    case PAYMENT_METHOD_CODES.BANK_TRANSFER:
      return 'Chuyển khoản ngân hàng';
    case PAYMENT_METHOD_CODES.MOMO:
      return 'Ví MoMo';
    case PAYMENT_METHOD_CODES.ZALO_PAY:
      return 'Ví ZaloPay';
    case PAYMENT_METHOD_CODES.SHOPEE_PAY:
      return 'Ví ShopeePay';
    case PAYMENT_METHOD_CODES.ATM:
      return 'Thanh toán qua thẻ ATM';
    case 'credit_card':
    case PAYMENT_METHOD_CODES.CREDIT_CARD:
      return 'Thẻ tín dụng / Thẻ ghi nợ';
    case PAYMENT_METHOD_CODES.AIRPAY:
      return 'Ví AirPay';
    case PAYMENT_METHOD_CODES.MOCA:
      return 'Ví Moca';
    default:
      return code;
  }
};

export const getTransportIcon = (code?: string) => {
  if(!code) 
    return appImages.grab.src;

  return TRANSPORT[code.toLocaleLowerCase()] || appImages.grab.src;
}

export const maskPhoneNumber = (phone: string) => {
  if (!phone) return ''
  const lastThree = phone.slice(-3)
  const masked = '*'.repeat(phone.length - 3) + lastThree
  return masked
}

export const formatPhoneNumber = (phone: string): string => {
  if (!phone) return '';
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('84')) {
    digits = digits.substring(2);
  } else if (digits.startsWith('0')) {
    digits = digits.substring(1);
  }
  
  const match = digits.match(/^(\d{3})(\d{3})(\d{3,4})$/);
  if (match) {
    return `(+84) ${match[1]} ${match[2]} ${match[3]}`;
  }
  
  return `(+84) ${digits}`;
};

export const convertSexToGender = (sex: boolean | null | undefined): string => {
  if (sex === true) return 'male'
  if (sex === false) return 'female'
  return 'other'
}

export const convertGenderToSex = (gender: string): boolean | null => {
  if (gender === 'male') return true
  if (gender === 'female') return false
  return null
}

export const convertDateTimeToDate = (
  dateString: string | null | undefined
): string => {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  } catch (e) {
    return ''
  }
}

export const getPaymentDeadline = (time: string) => {
  const date = new Date(time);
  date.setDate(date.getDate() + 1);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();

  return `${hours}:${minutes} ${day}-${month}-${year}`
}


export const convertDateToDateTime = (
  dateString: string | null | undefined
): string | null => {
  if (!dateString) return null
  try {
    const date = new Date(dateString + 'T00:00:00Z')
    return date.toISOString()
  } catch (e) {
    return null
  }
}

export const maskEmail = (email: string): string => {
  if (!email || !email.includes('@')) return ''
  const [localPart, domain] = email.split('@')
  if (localPart.length <= 1) return email
  const masked = localPart[0] + '***@' + domain
  return masked
}

export const getRankLabel = (rankName?: string) => {
  const map: Record<string, string> = {
    Silver: "Hạng Bạc",
    Gold: "Hạng Vàng",
    Platinum: "Hạng Bạch Kim",
    Diamond: "Hạng Kim Cương",
  };

  return map[rankName || ""] || rankName || "Chưa có hạng";
};

export const cleanObject = (obj: Record<string, any>) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, v]) => v !== undefined && v !== null)
  )
}

export const formatSoldQuantity = (quantity: number): string => {
  if (quantity >= 1000000000) {
    return (quantity / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
  }

  if (quantity >= 1000000) {
    const value = quantity / 1000000;
    if (value >= 999.5) return '1M';

    return value.toFixed(1).replace(/\.0$/, '') + 'M';
  }

  if (quantity >= 1000) {
    const value = quantity / 1000;
    if (value >= 999.5) return '1M';

    return value.toFixed(1).replace(/\.0$/, '') + 'K';
  }

  return quantity.toString();
};

export function getOrCreateDeviceId() {
  if(typeof window === "undefined")
    return null;

  const cookieName = "device_id";
  const existing = document.cookie.split("; ").find((row) => row.startsWith(`${cookieName}=`))?.split("=")[1];

  if(existing)
    return existing

  const deviceId = crypto.randomUUID();
  document.cookie = `${cookieName}=${deviceId}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax; Secure`;

  return deviceId;
}

export const getRandomBlogs = (
  data: BlogItem[],
  excludeId?: number,
): BlogItem[] => {
  const seed = Date.now() + data.length;

  return [...data]
    .filter((item) => item.id !== excludeId)
    .sort(() => Math.sin(seed + Math.random()) - 0.5)
    .slice(0, 5);
};

export const formatTimeAgo = (
  dateInput?: string | Date | null
): string => {
  if (!dateInput) return "";

  const date = new Date(dateInput);

  if (isNaN(date.getTime())) {
    return "";
  }

  const now = new Date();

  const diffMs = now.getTime() - date.getTime();

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return "Vừa xong";
  }

  if (minutes < 60) {
    return `${minutes} phút trước`;
  }

  if (hours < 24) {
    return `${hours} giờ trước`;
  }

  if (days < 7) {
    return `${days} ngày trước`;
  }

  const pad = (num: number) => String(num).padStart(2, "0");

  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const dd = pad(date.getDate());
  const MM = pad(date.getMonth() + 1);
  const yyyy = date.getFullYear();

  return `${hh}:${mm} ${dd}/${MM}/${yyyy}`;
};

export const getImageUrl = (url?: string | null) => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  const baseUrl = process.env.NEXT_PUBLIC_FILE_URL || "";
  return `${baseUrl.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
};

export const checkIsGoogleUser = (user?: User | null): boolean => {
  if (!user) return false
  const isGoogleSSO = user.ssoProviders?.some(
    (provider) => provider.toLowerCase() === SSO_PROVIDERS.GOOGLE
  )
  const isGoogleOAuth = user.userOAuths?.some(
    (provider) => provider.toLowerCase() === SSO_PROVIDERS.GOOGLE
  )
  return !!(isGoogleSSO || isGoogleOAuth)
};

export const formatCountdown = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

export const getErrorMessage = (error: any, fallbackMessage = 'Có lỗi xảy ra, vui lòng thử lại.'): string => {
  const errorCode = 
    error?.errorCode || 
    error?.response?.data?.errorCode || 
    error?.errors?.[0]?.code || 
    error?.response?.data?.errors?.[0]?.code;

  if (!errorCode) {
    return fallbackMessage;
  }

  switch (errorCode) {
    case ERROR_CODE.AUTH_INVALID_CREDENTIALS:
      return 'Số điện thoại hoặc mật khẩu không hợp lệ. Vui lòng nhập lại!';
    case ERROR_CODE.AUTH_PASSWORD_CHANGE_FAILED:
      return 'Đổi mật khẩu thất bại, vui lòng thử lại.';
    case ERROR_CODE.PREDICATE_VALIDATOR:
      return 'Số lượng địa chỉ tối đa 5 địa chỉ.';
    case ERROR_CODE.AUTH_ACCOUNT_DISABLED:
      return 'Tài khoản của bạn đã bị vô hiệu hóa.';
    case ERROR_CODE.AUTH_PHONE_ALREADY_EXISTS:
      return 'Số điện thoại đã được đăng ký. Vui lòng sử dụng số điện thoại khác.';
    case ERROR_CODE.AUTH_OTP_INVALID:
      return 'Mã OTP không hợp lệ. Vui lòng thử lại.';
    case ERROR_CODE.PROMOTION_EXPIRED:
      return 'Mã giảm giá đã hết hạn.';
    case ERROR_CODE.ORDER_NOT_FOUND:
      return 'Không tìm thấy đơn hàng.';
    case ERROR_CODE.OUT_OF_STOCK:
      return 'Sản phẩm đã hết hàng.';
    case ERROR_CODE.PRODUCT_NOT_AVAILABLE:
      return 'Sản phẩm không khả dụng.';
    case ERROR_CODE.VOUCHER_PER_CUSTOMER_LIMIT_EXCEEDED:
      return 'Bạn đã đạt giới hạn sử dụng mã giảm giá này.';
    case ERROR_CODE.EXCHANGE_ALREADY_USED:
      return 'Mã đổi quà đã được sử dụng.';
    case ERROR_CODE.INSUFFICIENT_POINTS:
      return 'Không đủ điểm tích lũy.';
    case ERROR_CODE.EXPECTED_DELIVERY_TIME_PAST:
      return 'Thời gian giao hàng dự kiến không hợp lệ.';
    case ERROR_CODE.SSO_PHONE_ALREADY_LINKED:
      return 'Số điện thoại đã được liên kết với một tài khoản khác.';
    case ERROR_CODE.AUTH_OTP_RATE_LIMITED:
      return 'Bạn đã yêu cầu gửi mã OTP quá nhiều lần. Vui lòng thử lại sau.';
    case ERROR_CODE.SSO_SESSION_INVALID:
      return 'Phiên đăng nhập mạng xã hội không hợp lệ hoặc đã hết hạn.';
    case ERROR_CODE.AUTH_OTP_EXPIRED:
      return 'Mã OTP đã hết hạn.';
    case ERROR_CODE.AUTH_OTP_MAX_ATTEMPTS:
      return 'Bạn đã nhập sai mã OTP quá 3 lần.';
    case ERROR_CODE.AUTH_OTP_NOT_SENT:
      return 'Mã OTP không tìm thấy hoặc đã hết hạn.';
    case ERROR_CODE.AUTH_PASSWORD_RESET_FAILED:
      return 'Mật khẩu mới phải khác mật khẩu cũ.';
    case ERROR_CODE.COLLABORATOR_NOT_FOUND:
      return 'Thêm ít nhất một nền tảng quảng bá của bạn';
    case ERROR_CODE.FIELD_DUPLICATE:
      return 'Liên kết đã tồn tại.';
    case ERROR_CODE.SOCIAL_LINK_LIMIT:
      return 'Mỗi nền tảng chỉ có tối đa một liên kết.';
    case ERROR_CODE.EMAIL_ALREADY_USED:
      return 'Email đã tồn tại.';
    case ERROR_CODE.OTP_NOT_SENT:
      return 'OTP chưa được gửi. Vui lòng gửi lại OTP.';
    case ERROR_CODE.OTP_INVALID:
      return 'Mã OTP không hợp lệ. Vui lòng thử lại.';
    case ERROR_CODE.INVALID_TOKEN:
      return 'Liên kết truy cập không hợp lệ, đã hết hạn hoặc không còn hiệu lực.';
    case ERROR_CODE.ACCESS_DENIED:
      return 'Bạn không có quyền xem hợp đồng này. Vui lòng đăng nhập bằng tài khoản phù hợp.';
    case ERROR_CODE.COLLABORATOR_NOT_REGISTERED:
      return 'Bạn cần phải đăng ký trở thành cộng tác viên của MebiFarm trước.';
    case ERROR_CODE.COUPON_NOT_FOUND:
      return 'Không tìm thấy mã giảm giá.';
    case ERROR_CODE.CODE_UNAVAILABLE:
      return 'Mã giảm giá không hợp lệ. Vui lòng thử lại.';
    default:
      return fallbackMessage;
  }
};

export const getFileName = (url?: string, fallbackName: string = 'Hop_dong_CTV.pdf'): string => {
  if (!url) return fallbackName;
  const parts = url.split('/');
  return parts[parts.length - 1] || fallbackName;
};

export const getDeadlineString = (
  baseDate?: string | Date | null,
  hoursToAdd: number = 24
): string => {
  if (!baseDate) return '';
  try {
    const baseTime = new Date(baseDate).getTime();
    if (isNaN(baseTime)) return '';
    const deadline = new Date(baseTime + hoursToAdd * 60 * 60 * 1000);
    return formatDateTime(deadline.toISOString(), true).replace(',', '');
  } catch {
    return '';
  }
};
