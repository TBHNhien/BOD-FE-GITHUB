export default function PointHistorySkeleton() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="h-[120px] w-full animate-pulse rounded-[8px] bg-[#F5F5F5]" />
      <div className="h-10 w-full animate-pulse rounded-md bg-[#F5F5F5]" />
      <div className="h-12 w-full animate-pulse rounded-md bg-[#F5F5F5]" />
      <div className="h-12 w-full animate-pulse rounded-md bg-[#F5F5F5]" />
    </div>
  );
}