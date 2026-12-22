"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Tabs as TabsPrimitive } from "radix-ui";

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn("group/tabs flex gap-2 data-horizontal:flex-col", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center justify-start gap-1 rounded-xl p-1 text-muted-foreground group-data-horizontal/tabs:min-h-10 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-card border-border border shadow-2xs",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface IndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  vertical: boolean;
  ready: boolean;
  animate: boolean;
}

const INITIAL_INDICATOR: IndicatorRect = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  vertical: false,
  ready: false,
  animate: false,
};

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref && "current" in ref) {
    (ref as React.MutableRefObject<T | null>).current = value;
  }
}

function TabsList({
  className,
  variant = "default",
  children,
  ref,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = React.useState<IndicatorRect>(INITIAL_INDICATOR);

  const mergedRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      internalRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  React.useEffect(() => {
    const listEl = internalRef.current;
    if (!listEl) return;

    const measure = () => {
      const activeEl = listEl.querySelector<HTMLElement>(
        '[data-slot="tabs-trigger"][data-state="active"], [data-slot="tabs-trigger"][aria-selected="true"]',
      );
      if (!activeEl) {
        setIndicator((prev) => (prev.ready ? INITIAL_INDICATOR : prev));
        return;
      }
      const listRect = listEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      const nextLeft =
        Math.round((itemRect.left - listRect.left + listEl.scrollLeft - listEl.clientLeft) * 10) /
        10;
      const nextTop =
        Math.round((itemRect.top - listRect.top + listEl.scrollTop - listEl.clientTop) * 10) / 10;
      const nextWidth = Math.round(itemRect.width * 10) / 10;
      const nextHeight = Math.round(itemRect.height * 10) / 10;
      const nextVertical = listEl.getAttribute("data-orientation") === "vertical";

      if (nextWidth <= 0 || nextHeight <= 0) return;

      setIndicator((prev) => {
        if (
          prev.ready &&
          prev.left === nextLeft &&
          prev.top === nextTop &&
          prev.width === nextWidth &&
          prev.height === nextHeight &&
          prev.vertical === nextVertical
        ) {
          return prev;
        }
        return {
          left: nextLeft,
          top: nextTop,
          width: nextWidth,
          height: nextHeight,
          vertical: nextVertical,
          ready: true,
          animate: prev.ready,
        };
      });
    };

    const raf = requestAnimationFrame(measure);
    const mo = new MutationObserver(measure);
    mo.observe(listEl, {
      attributes: true,
      attributeFilter: ["data-state", "aria-selected"],
      subtree: true,
      childList: true,
    });
    const ro = new ResizeObserver(measure);
    ro.observe(listEl);
    listEl
      .querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]')
      .forEach((el) => ro.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      ro.disconnect();
    };
  }, []);

  const isLine = variant === "line";

  return (
    <TabsPrimitive.List
      ref={mergedRef}
      data-slot="tabs-list"
      data-variant={variant}
      data-indicator={indicator.ready ? (isLine ? "line" : "pill") : undefined}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {indicator.ready && (
        <span
          aria-hidden
          data-slot="tabs-indicator"
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-0",
            isLine ? "bg-foreground rounded-full" : "bg-brand rounded-full shadow-2xs",
          )}
          style={{
            transform: isLine
              ? indicator.vertical
                ? `translate3d(${indicator.left + indicator.width + 2}px, ${indicator.top}px, 0)`
                : `translate3d(${indicator.left}px, ${indicator.top + indicator.height + 3}px, 0)`
              : `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            width: isLine && indicator.vertical ? 2 : indicator.width,
            height: isLine && !indicator.vertical ? 2 : indicator.height,
            transition: indicator.animate
              ? "transform 460ms var(--ease-macos), width 460ms var(--ease-macos), height 460ms var(--ease-macos)"
              : "none",
          }}
        />
      )}
      {children}
    </TabsPrimitive.List>
  );
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "text-muted-foreground hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-transparent px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-[color,transform] duration-200 ease-[var(--ease-macos)] group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start focus-visible:ring-[3px] focus-visible:outline-1 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        "group-data-[variant=line]/tabs-list:data-active:text-foreground group-data-[variant=line]/tabs-list:rounded-md group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:shadow-none",
        "group-data-[variant=default]/tabs-list:data-active:bg-brand group-data-[variant=default]/tabs-list:data-active:text-brand-foreground group-data-[indicator=pill]/tabs-list:data-active:bg-transparent group-data-[indicator=pill]/tabs-list:data-active:shadow-none group-data-[variant=default]/tabs-list:data-active:font-semibold group-data-[variant=default]/tabs-list:data-active:shadow-2xs",
        "after:bg-foreground after:absolute after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[indicator=line]/tabs-list:after:hidden group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
