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
    <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-start justify-center gap-5 px-4 py-16 sm:px-6">
      <CheckCircle2 className="size-12 text-primary" />
      <div className="space-y-3">
        <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
          Order placed
        </h1>
        <p className="text-muted-foreground">
          Thanks for ordering from KCYM Vaduthala.
          {orderId ? (
            <>
              {" "}
              Your order id is{" "}
              <span className="font-semibold text-foreground">{orderId}</span>.
            </>
          ) : null}{" "}
          It has been appended to the KCYM Vaduthala Excel workbook.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/orders">View Excel orders</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/#menu">Order another cake</Link>
        </Button>
      </div>
    </div>
  );
}
