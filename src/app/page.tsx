import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cakes } from "@/lib/cakes";
import { BrandLogo } from "@/components/brand-logo";
import { CakeCard } from "@/components/cake-card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src="/cakes/hero2.jpg"
          alt="Layered celebration cake with soft frosting"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(36,18,16,0.78)] via-[rgba(36,18,16,0.45)] to-[rgba(36,18,16,0.18)]" />
        <div className="texture-grid absolute inset-0 opacity-30 mix-blend-soft-light" />

        <div className="relative mx-auto flex min-h-[88vh] w-full max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20">
          <div className="max-w-xl space-y-5 text-white">
            <div className="reveal-fade float-soft">
              <BrandLogo
                size={96}
                priority
                className="ring-2 ring-white/40 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)]"
              />
            </div>
            <p className="reveal-up font-display text-5xl leading-none tracking-tight sm:text-7xl">
              KCYM Vaduthala
            </p>
            <h1 className="reveal-up text-2xl font-medium leading-snug sm:text-3xl">
              Cake selling for celebrations, baked fresh to order.
            </h1>
            <p
              className="reveal-up max-w-md text-base text-white/80 sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              Choose a cake, place your order online, and every sale is saved to
              Excel for KCYM Vaduthala records.
            </p>
            <div
              className="reveal-up flex flex-wrap gap-3 pt-2"
              style={{ animationDelay: "200ms" }}
            >
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link href="/#menu">
                  Browse cakes
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/cart">View cart</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Today&apos;s menu</p>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            Cakes ready to sell
          </h2>
          <p className="text-muted-foreground">
            Choose a flavor, add it to your cart, and checkout. Each completed
            order is appended to your Excel workbook.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:grid-cols-[1.2fr_0.8fr] sm:px-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
              Orders live in Excel
            </h2>
            <p className="max-w-xl text-muted-foreground">
              When a customer checks out, KCYM Vaduthala writes the order into
              <span className="font-medium text-foreground"> data/orders.xlsx</span>.
              Download the full workbook anytime from the Orders page.
            </p>
          </div>
          <div className="flex items-end justify-start sm:justify-end">
            <Button asChild size="lg">
              <Link href="/orders">
                Open order sheet
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
