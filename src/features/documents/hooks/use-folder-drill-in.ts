import { useLayoutEffect, useRef, useState, type AnimationEvent } from "react";
import { cn } from "@/shared/utils/cn";

/** Dưới `lg` cây thư mục và danh sách file là hai màn; từ `lg` chúng nằm cạnh nhau. */
const SINGLE_PANE_QUERY = "(max-width: 63.999rem)";
/** Mép dưới của topbar + thanh tiêu đề trang (khớp `scroll-mt-32` của khung chứa). */
const STICKY_OFFSET_PX = 128;
/** Chỉ lúc này mới có màn trượt ra, tức mới có `animationend` để mở khoá nó. */
const SLIDING_QUERY = `${SINGLE_PANE_QUERY} and (prefers-reduced-motion: no-preference)`;

type Pane = "tree" | "files";

/** Màn vào và màn ra trượt cùng lúc: cây luôn nằm bên trái, danh sách file bên phải. */
const ENTER: Record<Pane, string> = {
  tree: "motion-safe:max-lg:slide-in-from-left",
  files: "motion-safe:max-lg:slide-in-from-right",
};
const LEAVE: Record<Pane, string> = {
  tree: "motion-safe:max-lg:slide-out-to-left",
  files: "motion-safe:max-lg:slide-out-to-right",
};
/** Tăng tốc rồi giảm tốc đều: đường cong dồn về đầu (`--ease-macos`) làm cả màn nhảy trong vài khung hình. */
const TIMING = "max-lg:transition-none max-lg:duration-400 max-lg:ease-in-out";

export const useFolderDrillIn = () => {
  /** `pane = null`: chưa chuyển màn lần nào, nên lúc mới vào trang không chạy hiệu ứng. */
  const [view, setView] = useState<{ pane: Pane | null; leaving: Pane | null }>({
    pane: null,
    leaving: null,
  });
  const { pane, leaving } = view;
  const containerRef = useRef<HTMLDivElement>(null);
  const filesRef = useRef<HTMLDivElement>(null);
  const treeScrollY = useRef(0);
  const previousTop = useRef(0);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || pane === null || !window.matchMedia(SINGLE_PANE_QUERY).matches) return;
    if (pane === "tree") {
      window.scrollTo({ top: treeScrollY.current, behavior: "instant" });
    } else {
      filesRef.current?.focus({ preventScroll: true });
      // Chỉ cuộn khi đầu danh sách đã trôi khỏi màn; còn thấy thì giữ nguyên để trượt thuần ngang.
      if (container.getBoundingClientRect().top < STICKY_OFFSET_PX) {
        container.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    // Màn đang trượt ra phải đứng đúng chỗ người dùng vừa thấy, dù trang vừa cuộn.
    const offset = previousTop.current - container.getBoundingClientRect().top;
    container.style.setProperty("--leave-offset", `${offset}px`);
  }, [pane]);

  const show = (next: Pane) => {
    if (pane === next) return;
    previousTop.current = containerRef.current?.getBoundingClientRect().top ?? 0;
    const previous: Pane = next === "files" ? "tree" : "files";
    const slides = window.matchMedia(SLIDING_QUERY).matches;
    setView({ pane: next, leaving: slides ? previous : null });
  };

  const paneProps = (name: Pane) => ({
    className: cn(
      pane !== null && "max-lg:[&>section]:animate-none!",
      pane === null && name === "files" && "max-lg:hidden",
      pane === name && cn("motion-safe:max-lg:animate-in", ENTER[name], TIMING),
      pane !== null &&
        pane !== name &&
        (leaving === name
          ? cn(
              "max-lg:pointer-events-none max-lg:absolute max-lg:inset-x-0 max-lg:top-[var(--leave-offset,0px)]",
              "motion-safe:max-lg:animate-out motion-safe:max-lg:fill-mode-forwards motion-reduce:max-lg:hidden",
              LEAVE[name],
              TIMING,
            )
          : "max-lg:hidden"),
    ),
    inert: leaving === name || undefined,
    onAnimationEnd: (event: AnimationEvent) => {
      if (event.target === event.currentTarget && leaving === name) {
        setView((current) => ({ ...current, leaving: null }));
      }
    },
  });

  return {
    containerRef,
    filesRef,
    paneProps,
    openFiles: () => {
      if (pane !== "files") treeScrollY.current = window.scrollY;
      show("files");
    },
    backToTree: () => show("tree"),
    /** Đổi thư mục khi đang cuộn sâu thì đưa về đầu danh sách mới. */
    scrollFilesToTop: () => {
      // Màn 5.1 cuộn trong thân thẻ, màn quản lý cuộn cả trang.
      filesRef.current?.querySelector("section > div:last-child")?.scrollTo({ top: 0 });
      const container = containerRef.current;
      if (container && container.getBoundingClientRect().top < STICKY_OFFSET_PX) {
        container.scrollIntoView({ block: "start", behavior: "instant" });
      }
    },
    isSinglePane: () => window.matchMedia(SINGLE_PANE_QUERY).matches,
  };
};
