import executiveEn from "./executive.en.json";
import executiveVi from "./executive.vi.json";
import generalEn from "./general.en.json";
import generalVi from "./general.vi.json";
import hrEn from "./hr.en.json";
import hrVi from "./hr.vi.json";
import operationsEn from "./operations.en.json";
import operationsVi from "./operations.vi.json";
import riskEn from "./risk.en.json";
import riskVi from "./risk.vi.json";
import strategyEn from "./strategy.en.json";
import strategyVi from "./strategy.vi.json";

/** Message của phân hệ 1 "Tổng quan" — mỗi màn một file để nhiều người sửa song song không đụng nhau. */
export const overviewMessages = {
  vi: {
    executive: executiveVi,
    strategy: strategyVi,
    operations: operationsVi,
    hr: hrVi,
    general: generalVi,
    risk: riskVi,
  },
  en: {
    executive: executiveEn,
    strategy: strategyEn,
    operations: operationsEn,
    hr: hrEn,
    general: generalEn,
    risk: riskEn,
  },
};
