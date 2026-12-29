import executiveEn from "./executive.en.json";
import executiveVi from "./executive.vi.json";
import executiveZh from "./executive.zh.json";
import generalEn from "./general.en.json";
import generalVi from "./general.vi.json";
import generalZh from "./general.zh.json";
import hrEn from "./hr.en.json";
import hrVi from "./hr.vi.json";
import hrZh from "./hr.zh.json";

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
  "zh-CN": {
    executive: executiveZh,
    hr: hrZh,
    general: generalZh,
  },
};
