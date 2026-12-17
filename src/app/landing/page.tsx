import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { OpenLink } from "@/components/landing/open-link";
import { landingSites, siteUrl, tiers, type LandingSite, type Tier } from "@/data/landing";

export const metadata: Metadata = {
  title: "Landing page collection — Baldanullah",
  description: "Seven live landing pages in three levels: Basic (HTML, CSS, JavaScript), Advance (React tools such as a mortgage calculator, cart and reservations) and Ultimate (scroll-driven storytelling with GSAP).",
  alternates: { canonical: "/landing" },
};

// Each level gets a deeper stage: paper, cream, then ink.
const STAGE: Record<Tier["id"], { section: string; dark: boolean }> = {
  basic: { section: "", dark: false },
  advance: { section: "bg-cream", dark: false },
  ultimate: { section: "bg-ink text-white", dark: true },
};

export default function LandingCollectionPage() {
  const count = (id: Tier["id"]) => landingSites.filter((s) => s.tier === id).length;

  return (
    <>
      {/* hero */}
      <section className="mx-auto max-w-[1240px] px-5 pt-16 pb-12 md:px-10 md:pt-24">
        <p className="mb-5 font-mono text-[12px] tracking-[0.2em] text-muted uppercase">Landing page collection · 2026</p>
        <h1 className="max-w-4xl text-[2.8rem] leading-[0.95] font-semibold tracking-[-0.05em] sm:text-[4.6rem]">
          Seven landing pages, <br className="hidden sm:block" />
          <span className="font-serif font-normal italic">three levels.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[17.5px] leading-relaxed text-ink-2/75">
          Concept sites for made-up brands, from a roastery to a cat shelter, each built to a level a small business might order. Every one is live: open it, click around, try it on your phone. The sites
          themselves are in Indonesian.
        </p>
        <nav aria-label="Levels" className="mt-8 flex flex-wrap gap-2">
          {tiers.map((t, i) => (
            <a key={t.id} href={`#${t.id}`} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-[14px] font-semibold transition hover:border-ink/40">
              <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
              {t.name}
              <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 font-mono text-[11px] font-normal text-ink/60">{count(t.id)}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* the three levels side by side */}
      <section aria-label="Compare the levels" className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {tiers.map((t, i) => (
            <div key={t.id} className={`flex flex-col rounded-[24px] p-6 ${i === 2 ? "bg-ink text-white" : i === 1 ? "bg-cream" : "border border-line bg-white"}`}>
              <div className="flex items-baseline justify-between">
                <p className={`font-mono text-[11px] tracking-[0.16em] uppercase ${i === 2 ? "text-white/50" : "text-muted"}`}>Level 0{i + 1}</p>
                <p className={`font-mono text-[11px] ${i === 2 ? "text-white/50" : "text-muted"}`}>
                  {count(t.id)} sites
                </p>
              </div>
              <p className="mt-3 text-[1.9rem] leading-none font-semibold tracking-[-0.04em]">{t.name}</p>
              <p className={`mt-2 text-[15px] font-medium ${i === 2 ? "text-white/80" : "text-ink-2/80"}`}>{t.tagline}</p>
              <p className={`mt-4 text-[13.5px] leading-relaxed ${i === 2 ? "text-white/60" : "text-ink-2/65"}`}>
                <span className="font-semibold">Best for: </span>
                {t.bestFor}
              </p>
              <ul className="mt-4 grid gap-2">
                {t.includes.map((it) => (
                  <li key={it} className={`flex gap-2 text-[13.5px] leading-snug ${i === 2 ? "text-white/75" : "text-ink-2/80"}`}>
                    <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${i === 2 ? "text-live" : "text-ink/50"}`} />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {t.stack.map((s) => (
                  <span key={s} className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${i === 2 ? "border-white/15 text-white/65" : "border-ink/15 text-ink/60"}`}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* one section per level */}
      <div className="mt-10 md:mt-14">
        {tiers.map((t, i) => (
          <TierSection key={t.id} tier={t} index={i} sites={landingSites.filter((s) => s.tier === t.id)} />
        ))}
      </div>

      <p className="mx-auto max-w-[1240px] px-5 pt-8 font-mono text-[11.5px] leading-relaxed text-muted md:px-10">
        Brands, people, prices, addresses and contacts are made up (phone numbers are 0000 placeholders). Photos are stand-ins (stock under the Pexels and Unsplash licences, or AI-generated), not the brands&apos; own.
      </p>
    </>
  );
}

function TierSection({ tier, index, sites }: { tier: Tier; index: number; sites: LandingSite[] }) {
  const stage = STAGE[tier.id];
  return (
    <section id={tier.id} className={`scroll-mt-16 ${stage.section} ${index ? "rounded-t-[36px]" : ""} py-20 md:py-24`}>
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <p className={`mb-3 font-mono text-[12px] tracking-[0.2em] uppercase ${stage.dark ? "text-white/50" : "text-muted"}`}>
          0{index + 1} · {tier.name}
        </p>
        <h2 className="max-w-3xl text-[2.2rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[3.2rem]">{tier.tagline}</h2>
        <p className={`mt-4 max-w-2xl text-[16px] leading-relaxed ${stage.dark ? "text-white/65" : "text-ink-2/70"}`}>{tier.line}</p>
        <div className={`mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 ${sites.length > 2 ? "xl:grid-cols-3" : ""}`}>
          {sites.map((s) => (
            <SiteCard key={s.slug} site={s} dark={stage.dark} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteCard({ site, dark }: { site: LandingSite; dark: boolean }) {
  const href = siteUrl(site.slug);
  return (
    <article className={`flex flex-col overflow-hidden rounded-[26px] ${dark ? "border border-white/10 bg-white/[0.04]" : "border border-line bg-white"}`}>
      {/* the live page in a browser frame; the whole picture opens it */}
      <OpenLink href={href} site={site.slug} tier={site.tier} how="shot" label={`Open ${site.name} in a new tab`} className={`group block p-3 sm:p-4 ${dark ? "bg-white/[0.03]" : "bg-cream/60"}`}>
        <div className={`overflow-hidden rounded-[14px] border transition duration-500 group-hover:-translate-y-1 ${dark ? "border-white/10 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.9)]" : "border-ink/10 shadow-[0_24px_50px_-32px_rgba(0,0,0,0.45)]"}`}>
          <div className={`flex items-center gap-1.5 border-b px-3 py-2 ${dark ? "border-white/10 bg-[#1b1b1b]" : "border-ink/8 bg-[#f7f7f5]"}`}>
            <span className={`h-2 w-2 rounded-full ${dark ? "bg-white/20" : "bg-ink/15"}`} />
            <span className={`h-2 w-2 rounded-full ${dark ? "bg-white/20" : "bg-ink/15"}`} />
            <span className={`h-2 w-2 rounded-full ${dark ? "bg-white/20" : "bg-ink/15"}`} />
            <span className={`ml-2 flex min-w-0 flex-1 items-center justify-between gap-2 rounded-md px-2 py-0.5 font-mono text-[10.5px] ${dark ? "bg-white/10 text-white/60" : "bg-white text-ink/50"}`}>
              <span className="truncate">/landing/{site.slug}</span>
              <ArrowUpRight className="h-3 w-3 shrink-0 transition duration-300 group-hover:rotate-45" />
            </span>
          </div>
          <Image src={site.shot} alt={site.alt} placeholder="blur" sizes="(min-width: 1280px) 380px, (min-width: 768px) 46vw, 92vw" className="block h-auto w-full" />
        </div>
      </OpenLink>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className={`font-mono text-[11.5px] ${dark ? "text-white/50" : "text-muted"}`}>
          {site.kind} · {site.place}
        </p>
        <h3 className="mt-2 text-[1.45rem] leading-tight font-semibold tracking-[-0.03em]">{site.name}</h3>
        <p className={`mt-2 text-[14.5px] leading-relaxed ${dark ? "text-white/65" : "text-ink-2/70"}`}>{site.line}</p>
        <ul className="mt-4 grid gap-1.5">
          {site.features.map((f) => (
            <li key={f} className={`flex gap-2 text-[13.5px] leading-snug ${dark ? "text-white/75" : "text-ink-2/80"}`}>
              <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${dark ? "text-live" : "text-ink/45"}`} />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${dark ? "border-white/15 text-white/55" : "border-ink/15 text-ink/55"}`}>{site.pages}</span>
          <OpenLink
            href={href}
            site={site.slug}
            tier={site.tier}
            how="button"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition ${dark ? "bg-white text-ink hover:bg-white/85" : "bg-ink text-white hover:bg-ink-2"}`}
          >
            Open the live site
            <ArrowUpRight className="h-4 w-4" />
          </OpenLink>
        </div>
      </div>
    </article>
  );
}
