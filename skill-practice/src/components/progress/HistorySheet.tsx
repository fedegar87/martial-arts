import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type Props = {
  title: string;
  children: ReactNode;
  trigger?: ReactNode;
  onClose?: () => void;
  returnFocus?: () => void;
};

export function HistorySheet({
  title,
  children,
  trigger,
  onClose,
  returnFocus,
}: Props) {
  const tr = useTranslations("ui");
  return (
    <Sheet
      open={onClose ? true : undefined}
      onOpenChange={(open) => {
        if (!open) onClose?.();
      }}
    >
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <SheetContent
        side="bottom"
        showCloseButton={false}
        aria-describedby={undefined}
        onCloseAutoFocus={
          returnFocus
            ? (event) => {
                event.preventDefault();
                returnFocus();
              }
            : undefined
        }
        className="mx-auto max-h-[85dvh] w-full max-w-2xl gap-0 rounded-t-xl bg-card pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <SheetHeader className="flex-row items-center justify-between gap-2 py-2 pr-2">
          <SheetTitle className="min-w-0 text-xl wrap-anywhere">
            {title}
          </SheetTitle>
          <SheetClose
            aria-label={tr("close")}
            className="grid size-12 shrink-0 place-items-center rounded-lg"
          >
            <X className="size-5" aria-hidden />
          </SheetClose>
        </SheetHeader>
        <div className="overflow-y-auto overscroll-contain px-4 pb-2">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
