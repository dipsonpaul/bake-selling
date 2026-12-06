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
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src="/cakes/hero-jingle.jpg"
          alt="Jingle Bakes Christmas cake flyer from KCYM Vaduthala"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(70,8,12,0.88)] via-[rgba(70,8,12,0.72)] to-[rgba(70,8,12,0.35)]" />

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
              Jingle Bakes
            </p>
            <h1 className="reveal-up text-2xl font-medium leading-snug sm:text-3xl">
              Christmas cakes from KCYM Sacred Heart Church, Vaduthala.
            </h1>
            <p
              className="reveal-up max-w-md text-base text-white/85 sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              Pre-order online before {deadlineLabel}. Every sale is saved to the
              unit Excel sheet for easy tracking.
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
                <a href={`https://wa.me/91${CONTACT_PHONES[0].href.replace("tel:", "")}`}>
                  WhatsApp order
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">
            Jingle Bakes menu
          </p>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            Christmas cakes to pre-order
          </h2>
          <p className="text-muted-foreground">
            Order before {deadlineLabel}. Or call{" "}
            {CONTACT_PHONES.map((phone) => phone.label).join(" / ")}.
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
              Where is the Excel sheet?
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Orders are stored in{" "}
              <span className="font-medium text-foreground">data/orders.xlsx</span>{" "}
              on the server. Open Orders and click Download orders to get the
              sheet on your phone or computer.
            </p>
          </div>
          <div className="flex items-end justify-start sm:justify-end">
            <Button asChild size="lg">
              <Link href="/orders">
                Open Excel orders
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
