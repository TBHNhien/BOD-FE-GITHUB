import { PageSkeleton, Skeleton, SkeletonStatus } from "@/shared/components";

const USER_BUBBLE_WIDTHS = ["w-3/5", "w-2/5"] as const;

/** Hai lượt hỏi–đáp: bong bóng người dùng canh phải, câu trả lời AI (tên + giờ + nút chép, rồi các dòng chữ). */
const ThreadShape = () => (
  <div className="space-y-7">
    {USER_BUBBLE_WIDTHS.map((width) => (
      <div key={width} className="space-y-4">
        <div className="flex flex-col items-end gap-2">
          <Skeleton className={`${width} h-10 max-w-[80%] rounded-2xl rounded-br-sm`} />
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Skeleton className="size-4 shrink-0" />
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-4 w-28" />
            </div>
            <Skeleton className="h-8 w-24 rounded-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

/** Vùng hội thoại khi lịch sử chat còn tải (đặt trong khung chat thật). */
export const AiChatThreadSkeleton = () => (
  <SkeletonStatus label="labels.documents.loadingChatHistory">
    <ThreadShape />
  </SkeletonStatus>
);

/** Khung chat: vùng hội thoại cuộn + ô soạn tin ghim đáy. */
const AiChatSkeleton = () => (
  <SkeletonStatus
    label="labels.documents.loadingAiChat"
    className="border-border bg-card flex h-[calc(100dvh-12.25rem)] min-h-[28rem] flex-col overflow-hidden rounded-3xl border shadow-xs sm:h-[calc(100dvh-13.25rem)] lg:h-[calc(100dvh-10.75rem)]"
  >
    <div className="flex-1 overflow-hidden px-4 py-6 sm:px-8">
      <ThreadShape />
    </div>

    <div className="border-border border-t px-4 py-3.5 sm:px-8">
      <div className="border-border bg-background rounded-2xl border px-3 py-2 shadow-2xs">
        <div className="flex items-center gap-2">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="flex min-h-9 flex-1 items-center">
            <Skeleton className="h-4 w-48 max-w-full" />
          </div>
          <Skeleton className="h-8 w-20 shrink-0 rounded-full" />
        </div>
      </div>
      <div className="mt-1.5 flex justify-between gap-3">
        <Skeleton className="h-4 w-48 max-w-full" />
        <Skeleton className="h-4 w-14 shrink-0" />
      </div>
    </div>
  </SkeletonStatus>
);

/** 5.2 Tương Tác AI — cả trang: tiêu đề, hai nút (dưới `lg` nằm hàng riêng như `data-actions-row`) và khung chat. */
export const AiChatPageSkeleton = () => (
  <PageSkeleton
    withIcon
    actionPlaceholder={
      <div className="flex w-full gap-2 lg:w-auto">
        <Skeleton className="h-9 rounded-full max-sm:flex-1 sm:w-40" />
        <Skeleton className="h-9 rounded-full max-sm:flex-1 sm:w-40" />
      </div>
    }
  >
    <AiChatSkeleton />
  </PageSkeleton>
);
