import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppButton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { Message } from "@/shared/components/feedback/Message";

export default function NotFoundPage() {
  return (
    <div className="bg-background flex min-h-dvh flex-col items-center justify-center p-6 text-center">
      <p className="text-primary text-6xl font-extrabold">404</p>
      <h1 className="text-foreground mt-3 text-xl font-bold">
        <Message id="labels.common.pageNotFound" />
      </h1>
      <p className="text-muted-foreground mt-1 max-w-md text-sm">
        <Message id="labels.common.theAddressYouVisitedDoesNotExist" />
      </p>
      <Link href={PATHS.HOME} className="mt-6">
        <AppButton leftIcon={<ArrowLeft className="size-4" />}>
          <Message id="labels.common.backToOverview" />
        </AppButton>
      </Link>
    </div>
  );
}
