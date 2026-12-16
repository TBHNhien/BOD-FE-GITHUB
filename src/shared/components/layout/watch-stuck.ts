/** Khối cha còn lại dưới thanh ít hơn mức này (chỉ còn đệm đáy) thì gắn `data-end`. */
const END_OF_PARENT = 24;

/** Ref callback: gắn `data-stuck` khi phần tử `sticky` đã chạm vị trí dính, `data-end` khi sắp hết khối cha. */
export const watchStuck = (node: HTMLElement | null) => {
  if (!node) return;
  const update = () => {
    const style = getComputedStyle(node);
    const rect = node.getBoundingClientRect();
    const parentBottom = node.parentElement?.getBoundingClientRect().bottom ?? 0;
    const isStuck =
      style.position === "sticky" &&
      window.scrollY > 0 &&
      rect.top <= Number.parseFloat(style.top) + 1;
    node.toggleAttribute("data-stuck", isStuck);
    node.toggleAttribute("data-end", isStuck && parentBottom - rect.bottom <= END_OF_PARENT);
  };
  // Theo cả chiều cao khối cha: thu gọn / mở thẻ không phát sinh sự kiện cuộn.
  const observer = new ResizeObserver(update);
  if (node.parentElement) observer.observe(node.parentElement);
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
};
