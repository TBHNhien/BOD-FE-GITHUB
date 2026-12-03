"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent } from "react";

const FOCUSABLE_FIELD_SELECTOR = [
  'input:not([disabled]):not([readonly]):not([type="hidden"]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([readonly]):not([tabindex="-1"])',
  'button[role="combobox"]:not([disabled]):not([tabindex="-1"])',
].join(", ");

const isVisibleElement = (el: HTMLElement): boolean =>
  el.offsetParent !== null && !el.hasAttribute("aria-hidden");

interface UseFastEntryFormOptions {
  /** Thay đổi khi đổi tháng/tab để tự động lấy nét ô trống đầu tiên. */
  focusKey: string;
  /** Chỉ lấy nét sau khi dữ liệu tải xong. */
  ready: boolean;
  /** Chế độ chỉ xem không tự động lấy nét. */
  disabled?: boolean;
  /** Gọi khi nhấn Enter tại ô cuối cùng. */
  onSubmit: () => void;
}

/**
 * Hỗ trợ nhập nhanh bằng bàn phím cho form nhập số liệu:
 * - Tự lấy nét ô trống đầu tiên khi mở tab / đổi tháng
 * - `Enter` chuyển sang ô kế tiếp; ô cuối + `Enter` = lưu (trong `<textarea>` giữ Enter xuống dòng, `Ctrl+Enter` lưu)
 * - `Esc` thoát khỏi ô đang nhập
 */
export const useFastEntryForm = ({
  focusKey,
  ready,
  disabled = false,
  onSubmit,
}: UseFastEntryFormOptions) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const lastFocusedKey = useRef<string | null>(null);

  useEffect(() => {
    if (!ready || disabled) return;
    if (lastFocusedKey.current === focusKey) return;
    const formEl = formRef.current;
    if (!formEl) return;

    const frame = window.requestAnimationFrame(() => {
      const inputs = Array.from(
        formEl.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          'input:not([disabled]):not([readonly]):not([type="hidden"]), textarea:not([disabled]):not([readonly])',
        ),
      ).filter(isVisibleElement);

      const firstEmpty = inputs.find((el) => el.value.trim() === "");
      if (firstEmpty) {
        firstEmpty.focus({ preventScroll: true });
      }
      lastFocusedKey.current = focusKey;
    });

    return () => window.cancelAnimationFrame(frame);
  }, [disabled, focusKey, ready]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLFormElement>) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      if (event.key === "Escape") {
        if (["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
          event.stopPropagation();
          target.blur();
        }
        return;
      }

      if (event.key !== "Enter") return;

      if (target.tagName === "TEXTAREA") {
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          onSubmit();
        }
        return;
      }

      if (target.tagName !== "INPUT") return;

      event.preventDefault();
      const formEl = formRef.current;
      if (!formEl) return;

      const focusables = Array.from(
        formEl.querySelectorAll<HTMLElement>(FOCUSABLE_FIELD_SELECTOR),
      ).filter(isVisibleElement);
      const idx = focusables.indexOf(target);
      if (idx >= 0 && idx < focusables.length - 1) {
        const next = focusables[idx + 1];
        next.focus();
        if (next instanceof HTMLInputElement) {
          next.select();
        }
      } else {
        onSubmit();
      }
    },
    [onSubmit],
  );

  return { formRef, handleKeyDown };
};
