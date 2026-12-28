"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { flushSync } from "react-dom";

const DRAG_THRESHOLD = 6;
const TOUCH_HOLD_MS = 250;
const SETTLE_MS = 220;
const SCROLL_EDGE = 72;
const SCROLL_STEP = 12;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export interface KanbanDrag<TItem, TColumn extends string> {
  item: TItem;
  from: TColumn;
  /** Cột đang trỏ tới; `null` khi con trỏ ra ngoài bảng (thả ra là huỷ). */
  over: TColumn | null;
  /** Chiều cao thẻ đang kéo, để mở đúng cỡ chỗ thả. */
  height: number;
}

/**
 * Kéo thẻ giữa các cột bằng Pointer Events: bản sao của thẻ bám theo con trỏ và đổi màu theo biến `--tone` của cột đích,
 * thả ra thì bay vào chỗ. Chuột kéo ngay, cảm ứng giữ 250ms (vuốt nhanh vẫn là cuộn trang), Esc để huỷ.
 *
 * Bảng cần gắn: `data-kanban-board` ở lưới, `data-kanban-column={cột}` ở cột, `data-kanban-slot={cột}` ở chỗ thả.
 */
export const useKanbanDrag = <TItem, TColumn extends string>({
  enabled,
  onDrop,
}: {
  enabled: boolean;
  onDrop: (item: TItem, to: TColumn) => void;
}) => {
  const [drag, setDrag] = useState<KanbanDrag<TItem, TColumn> | null>(null);
  const onDropRef = useRef(onDrop);
  const abortRef = useRef<(() => void) | null>(null);
  const liftedRef = useRef(false);

  useEffect(() => {
    onDropRef.current = onDrop;
  });

  useEffect(() => () => abortRef.current?.(), []);

  // Safari chỉ cho chặn cuộn khi listener đã có từ trước lúc chạm.
  useEffect(() => {
    if (!enabled) return undefined;
    const blockScroll = (event: TouchEvent) => {
      if (liftedRef.current && event.cancelable) event.preventDefault();
    };
    window.addEventListener("touchmove", blockScroll, { passive: false });
    return () => window.removeEventListener("touchmove", blockScroll);
  }, [enabled]);

  const startPress = (event: ReactPointerEvent<HTMLElement>, item: TItem, from: TColumn) => {
    if (!enabled || event.button !== 0 || abortRef.current) return;
    const card = event.currentTarget;
    const { pointerId, clientX: startX, clientY: startY } = event;
    const isTouch = event.pointerType === "touch";
    const listeners = new AbortController();
    let x = startX;
    let y = startY;
    let over: TColumn | null = from;
    let ghost: HTMLElement | null = null;
    let origin = card.getBoundingClientRect();
    let frame = 0;
    let holdTimer = 0;
    let settleTimer = 0;

    const stopTracking = () => {
      listeners.abort();
      cancelAnimationFrame(frame);
      clearTimeout(holdTimer);
    };

    const finish = () => {
      stopTracking();
      clearTimeout(settleTimer);
      ghost?.remove();
      document.body.style.userSelect = "";
      liftedRef.current = false;
      abortRef.current = null;
    };

    const columnElement = (column: TColumn) =>
      document.querySelector<HTMLElement>(`[data-kanban-column="${column}"]`);

    const findColumn = (): TColumn | null => {
      const target = document.elementFromPoint(x, y);
      const column = target?.closest<HTMLElement>("[data-kanban-column]");
      if (column) return column.dataset.kanbanColumn as TColumn;
      // Đang ở khe giữa hai cột: giữ cột trước đó để chỗ thả không nhấp nháy.
      return target?.closest("[data-kanban-board]") ? over : null;
    };

    const enter = (next: TColumn | null) => {
      if (next === over || !ghost) return;
      over = next;
      const column = columnElement(next ?? from);
      if (column) {
        ghost.style.setProperty("--tone", getComputedStyle(column).getPropertyValue("--tone"));
      }
      setDrag((current) => current && { ...current, over: next });
    };

    const tick = () => {
      if (!ghost) return;
      if (y < SCROLL_EDGE) window.scrollBy(0, -SCROLL_STEP);
      else if (y > window.innerHeight - SCROLL_EDGE) window.scrollBy(0, SCROLL_STEP);
      ghost.style.translate = `${x - startX}px ${y - startY}px`;
      enter(findColumn());
      frame = requestAnimationFrame(tick);
    };

    const lift = () => {
      origin = card.getBoundingClientRect();
      ghost = card.cloneNode(true) as HTMLElement;
      ghost.inert = true;
      ghost.style.setProperty("--tone", getComputedStyle(card).getPropertyValue("--tone"));
      Object.assign(ghost.style, {
        position: "fixed",
        left: `${origin.left}px`,
        top: `${origin.top}px`,
        width: `${origin.width}px`,
        height: `${origin.height}px`,
        margin: "0",
        zIndex: "60",
        pointerEvents: "none",
        transition: ["rotate", "scale", "box-shadow", "background-color", "border-color"]
          .map((property) => `${property} ${SETTLE_MS}ms ${EASE}`)
          .join(", "),
      });
      document.body.append(ghost);
      ghost.getBoundingClientRect(); // ép vẽ trạng thái đầu để hiệu ứng nhấc thẻ chạy
      Object.assign(ghost.style, {
        rotate: "2.5deg",
        scale: "1.03",
        boxShadow: "0 18px 36px -12px rgb(0 0 0 / 0.28)",
      });
      document.body.style.userSelect = "none";
      window.getSelection()?.removeAllRanges();
      liftedRef.current = true;
      setDrag({ item, from, over: from, height: origin.height });
      frame = requestAnimationFrame(tick);
    };

    const settle = (target: TColumn | null) => {
      stopTracking();
      if (!ghost) {
        finish();
        return;
      }
      const moved = target !== null && target !== from;
      if (!moved) setDrag((current) => current && { ...current, over: from });
      // Nhả chuột sau khi kéo vẫn sinh ra click: chặn để không mở nhầm chi tiết.
      const swallowClick = (clickEvent: MouseEvent) => {
        clickEvent.preventDefault();
        clickEvent.stopPropagation();
      };
      window.addEventListener("click", swallowClick, { capture: true });
      setTimeout(() => window.removeEventListener("click", swallowClick, { capture: true }), 50);

      const slot = moved
        ? document.querySelector<HTMLElement>(`[data-kanban-slot="${target}"]`)
        : card;
      const destination = (slot ?? card).getBoundingClientRect();
      ghost.style.transition += `, translate ${SETTLE_MS}ms ${EASE}`;
      Object.assign(ghost.style, {
        translate: `${destination.left - origin.left}px ${destination.top - origin.top}px`,
        rotate: "0deg",
        scale: "1",
        boxShadow: "none",
      });
      settleTimer = window.setTimeout(() => {
        // Thẻ thật phải nằm sẵn ở cột mới trước khi bỏ bản sao, nếu không sẽ chớp.
        flushSync(() => {
          if (moved) onDropRef.current(item, target);
          setDrag(null);
        });
        finish();
      }, SETTLE_MS);
    };

    const { signal } = listeners;
    window.addEventListener(
      "pointermove",
      (moveEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        x = moveEvent.clientX;
        y = moveEvent.clientY;
        if (ghost || Math.hypot(x - startX, y - startY) < DRAG_THRESHOLD) return;
        if (isTouch) finish();
        else lift();
      },
      { signal },
    );
    window.addEventListener(
      "pointerup",
      (upEvent) => {
        if (upEvent.pointerId !== pointerId) return;
        x = upEvent.clientX;
        y = upEvent.clientY;
        settle(over);
      },
      { signal },
    );
    window.addEventListener(
      "pointercancel",
      (cancelEvent) => {
        if (cancelEvent.pointerId === pointerId) settle(null);
      },
      { signal },
    );
    window.addEventListener("blur", () => settle(null), { signal });
    window.addEventListener(
      "keydown",
      (keyEvent) => {
        if (keyEvent.key === "Escape") settle(null);
      },
      { signal },
    );
    window.addEventListener(
      "contextmenu",
      (menuEvent) => {
        if (ghost) menuEvent.preventDefault();
      },
      { signal },
    );
    if (isTouch) holdTimer = window.setTimeout(lift, TOUCH_HOLD_MS);
    abortRef.current = finish;
  };

  return { drag, startPress };
};
