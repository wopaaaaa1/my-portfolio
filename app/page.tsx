"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap, Mail, MapPin, Phone, Search, User } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { getCatalogue } from "@/lib/catalog";
import { CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { ProductCard } from "@/components/ProductCard";
import AnimatedContent from "@/components/AnimatedContent";
import type { Catalogue } from "@/lib/types";

const TYPEWRITER_TEXT =
  "I love running, eating good food, and exploring new places and ideas every day.";

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [typedText, setTypedText] = useState("");
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    let active = true;
    getCatalogue()
      .then((result) => {
        if (active) setCatalogue(result);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion || compact) {
      const timeoutId = window.setTimeout(() => {
        setTypedText(TYPEWRITER_TEXT);
      }, 0);
      return () => window.clearTimeout(timeoutId);
    }

    let timeoutId: number | undefined;
    let mode: "typing" | "pausing" | "deleting" = "typing";
    let characterCount = 0;

    const tick = () => {
      if (mode === "typing") {
        characterCount += 1;
        setTypedText(TYPEWRITER_TEXT.slice(0, characterCount));

        if (characterCount === TYPEWRITER_TEXT.length) {
          mode = "pausing";
          timeoutId = window.setTimeout(tick, 1400);
          return;
        }

        timeoutId = window.setTimeout(tick, 38);
        return;
      }

      if (mode === "pausing") {
        mode = "deleting";
        timeoutId = window.setTimeout(tick, 22);
        return;
      }

      characterCount -= 1;
      setTypedText(TYPEWRITER_TEXT.slice(0, characterCount));

      if (characterCount === 0) {
        mode = "typing";
        timeoutId = window.setTimeout(tick, 650);
        return;
      }

      timeoutId = window.setTimeout(tick, 22);
    };

    timeoutId = window.setTimeout(tick, 500);
    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [reduceMotion, compact]);

  const products = catalogue?.products ?? [];
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const product of products) {
      if (product.category?.slug) {
        seen.set(product.category.slug, product.category.name);
      }
    }
    return Array.from(seen, ([slug, name]) => ({ slug, name }));
  }, [products]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== "all" && product.category?.slug !== category) return false;
      if (!needle) return true;
      return [
        product.title,
        product.description ?? "",
        product.category?.name ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [products, query, category]);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative flex min-h-[calc(100svh-4.25rem)] items-center md:min-h-[calc(100svh-4.75rem)]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:px-10 lg:py-16">
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            asInitial
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-olive">
              Personal Portfolio
            </p>
            <h1 className="font-heading text-[3.1rem] font-extrabold uppercase leading-[0.94] tracking-[-0.045em] text-olive sm:text-[4.2rem] lg:text-[5.2rem]">
              HI, I&apos;M
              <span className="mt-1 block">
                JUSTIN JAUCIAN
              </span>
            </h1>

            <p className="mt-7 max-w-md text-base leading-relaxed text-espresso-muted sm:text-lg">
              <span aria-live="polite">{typedText}</span>
              {!reduceMotion && (
                <span
                  className="ml-0.5 inline-block h-[1em] w-px animate-pulse bg-olive align-[-0.12em]"
                  aria-hidden="true"
                />
              )}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#about"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-terracotta px-6 text-sm font-medium text-sand transition-colors hover:bg-terracotta-deep"
              >
                About Me
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center rounded-full border border-sand-border px-6 text-sm font-medium text-espresso transition-colors hover:border-clay"
              >
                Contact
              </a>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            asInitial
            className="animate-scale-in"
          >
            <FeaturedCarousel products={products} loading={loading} />
          </AnimatedContent>
        </div>
      </section>

      {/* About Me, Education, Hobbies & Contact Section */}
      <section id="about" className="border-t border-sand-border scroll-mt-24">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24">
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
          >
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              {/* About Me Card */}
              <div className="rounded-[1.8rem] border border-sand-border bg-sand-elevated/40 p-7 sm:p-10">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sand-border px-3.5 py-1 text-xs font-medium text-espresso-muted">
                  <User className="size-3.5 text-olive" />
                  About Me
                </div>
                <h2 className="font-heading text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.03em] text-espresso sm:text-4xl">
                  Getting to know me.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-espresso-muted sm:text-lg">
                  I am a passionate and curious individual who loves staying active, trying new things, and continuously learning. Running is one of my favorite ways to clear my mind, build discipline, and stay energized every day. Beyond staying fit, I am a huge food enthusiast who enjoys eating and discovering different flavors and local dishes. Most of all, I love exploring new places and experiences that inspire my personal growth and creativity.
                </p>

                {/* Hobbies & Interests */}
                <div className="mt-8 border-t border-sand-border pt-6">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-espresso">
                    Hobbies &amp; Interests
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      "Gaming",
                      "Web Development",
                      "Running",
                      "Basketball",
                      "Music",
                    ].map((hobby) => (
                      <span
                        key={hobby}
                        className="inline-flex h-9 items-center rounded-full border border-sand-border bg-sand px-4 text-xs font-medium text-espresso"
                      >
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education & Contact Cards */}
              <div className="flex flex-col justify-between gap-6">
                <div className="rounded-[1.8rem] border border-sand-border bg-sand-elevated/40 p-7 sm:p-8">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sand-border px-3 py-1 text-xs font-medium text-espresso-muted">
                    <GraduationCap className="size-3.5 text-olive" />
                    Education &amp; Achievements
                  </div>
                  <h3 className="font-heading text-xl font-extrabold uppercase tracking-[-0.02em] text-espresso">
                    Educational Background
                  </h3>
                  <div className="mt-4 space-y-4 text-sm">
                    <div>
                      <p className="font-semibold text-espresso">
                        BS Information Technology — 3rd Year
                      </p>
                      <p className="text-espresso-muted">Naga College Foundation</p>
                    </div>
                    <div className="border-t border-sand-border pt-3">
                      <p className="font-semibold text-espresso">
                        Senior High School (Grade 11 – 12)
                      </p>
                      <ul className="mt-1 space-y-1 text-espresso-muted">
                        <li>• Grade 11 — With Honors</li>
                        <li className="font-medium text-terracotta">
                          ★ Grade 12 — Best Research Capstone
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  id="contact"
                  className="rounded-[1.8rem] border border-sand-border bg-sand-elevated/40 p-7 sm:p-8 scroll-mt-24"
                >
                  <h3 className="font-heading text-xl font-extrabold uppercase tracking-[-0.02em] text-espresso">
                    Contact Details
                  </h3>
                  <p className="mt-2 text-sm text-espresso-muted">
                    Feel free to reach out for collaborations, projects, or just to connect.
                  </p>
                  <div className="mt-5 space-y-3 text-sm text-espresso">
                    <div className="flex items-center gap-3">
                      <Mail className="size-4 shrink-0 text-terracotta" />
                      <span>jjaucian@gbox.ncf.edu.ph</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="size-4 shrink-0 text-terracotta" />
                      <span>0981 6969 696</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="size-4 shrink-0 text-terracotta" />
                      <span>San Roque, Milaor, Camarines Sur</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="relative scroll-mt-24 border-t border-sand-border">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24">
          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            stagger={0.08}
            threshold={0.1}
            className="flex flex-col gap-8 border-b border-sand-border pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-xl">
              <h2 className="font-heading text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.035em] text-espresso sm:text-[2.7rem]">
                Featured Collection.
              </h2>
            </div>

            <label className="relative block w-full sm:w-72">
              <span className="sr-only">Search the collection</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-espresso-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search objects"
                className="h-11 w-full rounded-full border border-sand-border bg-sand-elevated/50 pl-11 pr-4 text-sm text-espresso outline-none transition-colors placeholder:text-espresso-muted/70 focus-visible:border-clay"
              />
            </label>
          </AnimatedContent>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={cn(
                "inline-flex h-9 items-center rounded-full border px-4 text-xs transition-colors",
                category === "all"
                  ? "border-espresso bg-espresso text-sand"
                  : "border-sand-border text-espresso-muted hover:border-clay hover:text-espresso"
              )}
            >
              All objects
            </button>
            {categories.map((entry) => (
              <button
                key={entry.slug}
                type="button"
                onClick={() => setCategory(entry.slug)}
                aria-pressed={category === entry.slug}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border px-4 text-xs transition-colors",
                  category === entry.slug
                    ? "border-espresso bg-espresso text-sand"
                    : "border-sand-border text-espresso-muted hover:border-clay hover:text-espresso"
                )}
              >
                {entry.name}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-sand-border">
                  <div className="skeleton aspect-[5/4]" />
                  <div className="space-y-3 p-5">
                    <div className="skeleton h-4 w-2/3 rounded-full" />
                    <div className="skeleton h-3 w-full rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product, index) => (
                <AnimatedContent
                  key={product.id}
                  distance={100}
                  direction="vertical"
                  duration={0.8}
                  ease="power3.out"
                  blur={0}
                  stagger={0.08}
                  threshold={0.1}
                  delay={reduceMotion ? 0 : index * 0.08}
                >
                  <ProductCard
                    product={product}
                    index={index}
                    priorityLabel={index === 0 ? "Studio pick" : undefined}
                  />
                </AnimatedContent>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="mt-10 rounded-[1.8rem] border border-sand-border px-6 py-16 text-center">
              <p className="font-heading text-xl text-espresso">Nothing matches that search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
                className="mt-6 inline-flex h-10 items-center rounded-full bg-terracotta px-5 text-sm text-sand"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-sand-border">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center sm:px-8"
        >
          <p className="font-heading text-2xl text-espresso">
            Thanks for visiting my portfolio.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href="#about"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-terracotta px-5 text-sm text-sand transition-colors hover:bg-terracotta-deep"
            >
              About Me
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <Link
              href={CONFIG.ROUTES.HOME}
              className="inline-flex h-10 items-center rounded-full border border-sand-border px-5 text-sm text-espresso transition-colors hover:border-clay"
            >
              HOME
            </Link>
          </div>
        </AnimatedContent>
      </section>
    </div>
  );
}