import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  searchParams: Promise<{ id?: string }>;
};

export default async function OrderSuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  const orderId = params.id?.trim();

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-start justify-center gap-5 px-4 pb-28 pt-16 sm:px-6 md:pb-16">
      <CheckCircle2 className="size-12 text-primary" />
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Order finished
        </p>
        <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
          Thank you
        </h1>
        <p className="text-muted-foreground">
          Your Jingle Bakes order is complete
          {orderId ? (
            <>
              {" "}
              (<span className="font-semibold text-foreground">{orderId}</span>)
            </>
          ) : null}
          . KCYM Vaduthala saved it to the Excel orders sheet.
        </p>
      </div>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button asChild className="w-full sm:w-auto">
          <Link href="/#menu">Order another cake</Link>
        </Button>
      </div>
    </div>
  );
}
