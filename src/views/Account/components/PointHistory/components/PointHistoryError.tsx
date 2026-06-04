interface PointHistoryErrorProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export default function PointHistoryError({
  title = "Không thể tải lịch sử điểm thưởng",
  description = "Đã có lỗi xảy ra. Vui lòng thử lại sau.",
  onRetry,
}: PointHistoryErrorProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="text-base font-bold text-[#0A0A0A]">{title}</p>

      <p className="text-sm text-[#737373]">{description}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md bg-[#FD3F00] px-4 py-2 text-sm font-bold text-white"
        >
          Thử lại
        </button>
      )}
    </div>
  );
}