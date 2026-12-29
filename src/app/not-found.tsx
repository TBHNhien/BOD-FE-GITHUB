import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppButton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { Literal } from "@/shared/components/feedback/Literal";

export default function NotFoundPage() {
  return (
    <div className="bg-background flex min-h-dvh flex-col items-center justify-center p-6 text-center">
      <p className="text-primary text-6xl font-extrabold">404</p>
      <h1 className="text-foreground mt-3 text-xl font-bold">
        <Literal text="Không tìm thấy trang yêu cầu" />
      </h1>
      <p className="text-muted-foreground mt-1 max-w-md text-sm">
        <Literal text="Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển trong hệ thống Mebisoft OS." />
      </p>
      <Link href={PATHS.HOME} className="mt-6">
        <AppButton leftIcon={<ArrowLeft className="size-4" />}>
          <Literal text="Về trang Tổng quan" />
        </AppButton>
      </Link>
    </div>
  );
}
