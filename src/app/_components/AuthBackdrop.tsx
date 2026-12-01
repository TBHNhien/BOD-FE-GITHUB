import Image from "next/image";

/**
 * Nền trang đăng nhập: ảnh minh hoạ của sếp (dashboard kính mờ, sóng xanh, mặt trời cam) phủ kín khung.
 * Dark mode làm mờ ảnh trên nền tối để không chói. Thuần trang trí.
 */
export const AuthBackdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <Image
      src="/images/auth/login-bg.jpg"
      alt=""
      fill
      priority
      unoptimized
      sizes="100vw"
      className="object-cover object-bottom dark:opacity-25"
    />
  </div>
);
