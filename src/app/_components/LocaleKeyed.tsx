"use client";

import { Fragment, type ReactNode } from "react";
import { useLocale } from "next-intl";

/** Đổi ngôn ngữ thì dựng lại nội dung trang để mọi con số được định dạng lại. */
export const LocaleKeyed = ({ children }: { children: ReactNode }) => (
  <Fragment key={useLocale()}>{children}</Fragment>
);
