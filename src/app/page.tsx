import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cakes, CONTACT_PHONES, ORDER_DEADLINE } from "@/lib/cakes";
import { BrandLogo } from "@/components/brand-logo";
import { CakeCard } from "@/components/cake-card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const deadlineLabel = new Date(`${ORDER_DEADLINE}T00:00:00+05:30`).toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" },
  );

  return (
    <div>
      <section className="relative min-h-[78vh] overflow-hidden sm:min-h-[88vh]">
        <Image
          src="/cakes/hero-jingle.jpg"
          alt="Jingle Bakes Christmas cake flyer from KCYM Vaduthala"
          fill
          priority
          className="object-cover object-[center_18%] sm:object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(70,8,12,0.92)] via-[rgba(70,8,12,0.72)] to-[rgba(70,8,12,0.35)] sm:bg-gradient-to-r sm:from-[rgba(70,8,12,0.88)] sm:via-[rgba(70,8,12,0.72)] sm:to-[rgba(70,8,12,0.35)]" />

        <div className="relative mx-auto flex min-h-[78vh] w-full max-w-6xl flex-col justify-end px-4 pb-10 pt-20 sm:min-h-[88vh] sm:px-6 sm:pb-20 sm:pt-24">
          <div className="max-w-xl space-y-4 text-white sm:space-y-5">
            <div className="reveal-fade">
              <BrandLogo
                size={88}
                priority
                className="ring-2 ring-white/40 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)]"
              />
            </div>
            <p className="reveal-up font-display text-4xl leading-none tracking-tight sm:text-7xl">
              Jingle Bakes
            </p>
            <h1 className="reveal-up text-lg font-medium leading-snug sm:text-3xl">
              Christmas cakes from KCYM Sacred Heart Church, Vaduthala.
            </h1>
            <p
              className="reveal-up max-w-md text-sm text-white/85 sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              Tap Add to cart, then open Cart to checkout. Pre-order before{" "}
              {deadlineLabel}.
            </p>
            <div
              className="reveal-up flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap"
              style={{ animationDelay: "200ms" }}
            >
              <Button asChild size="lg" className="w-full bg-white text-primary hover:bg-white/90 sm:w-auto">
                <Link href="/#menu">
                  Browse cakes
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <Link href="/admin">Admin / Excel</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="mb-8 max-w-2xl space-y-3 sm:mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">
            Jingle Bakes menu
          </p>
          <h2 className="font-display text-3xl tracking-tight sm:text-5xl">
            Christmas cakes to pre-order
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Tap <span className="font-semibold text-foreground">Add to cart</span>.
            A message will confirm it. Then open Cart to checkout.
            Call {CONTACT_PHONES.map((phone) => phone.label).join(" / ")}.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {cakes.map((cake, index) => (
            <div
              key={cake.id}
              className="reveal-up"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <CakeCard cake={cake} />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border/70 bg-white/50">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-12 sm:grid-cols-[1.2fr_0.8fr] sm:gap-8 sm:px-6 sm:py-14">
          <div className="space-y-3">
            <h2 className="font-display text-2xl tracking-tight sm:text-4xl">
              Admin: view orders & Excel
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Organizers open Admin to see every order and download{" "}
              <span className="font-medium text-foreground">orders.xlsx</span>.
            </p>
          </div>
          <div className="flex items-end justify-start sm:justify-end">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/admin">
                Open admin panel
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
