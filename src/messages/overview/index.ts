import executiveEn from "./executive.en.json";
import executiveVi from "./executive.vi.json";
import generalEn from "./general.en.json";
import generalVi from "./general.vi.json";
import hrEn from "./hr.en.json";
import hrVi from "./hr.vi.json";

/** Message của phân hệ 1 "Tổng quan" — mỗi màn một file để nhiều người sửa song song không đụng nhau. */
export const overviewMessages = {
  vi: {
    executive: executiveVi,
    hr: hrVi,
    general: generalVi,
  },
  en: {
    executive: executiveEn,
    hr: hrEn,
    general: generalEn,
  },
};
