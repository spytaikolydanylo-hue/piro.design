"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { SiTelegram, SiSpotify, SiSteam } from "react-icons/si";
import { featuredProject, portfolio, projectCategories } from "@/lib/projects";

const navItems = [
  { label: "Featured", href: "#featured" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [category, setCategory] = useState("All");
  const filteredProjects = useMemo(
    () => (category === "All" ? portfolio : portfolio.filter((project) => project.category === category)),
    [category]
  );

  return (
    <main className="min-h-screen text-[#252723]">
      <header className="sticky top-0 z-50 border-b border-[#53684f]/25 bg-[#eee9dc]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <div className="font-serif text-base font-bold uppercase tracking-[0.48em] text-[#53684f]">PIRO DESIGN</div>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm uppercase tracking-[0.32em] text-[#53684f] transition hover:text-[#252723]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.85 } }}
          className="relative isolate overflow-hidden bg-[#c8c8b5] shadow-[0_30px_90px_rgba(45,48,36,0.2)]"
          style={{ aspectRatio: "1.5" }}
        >
          <Image
            src="/hero/hero.jpg"
            alt="Piro Design editorial collage with a classical sculpture, architectural sketches, and botanical shadows"
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            priority
            className="object-cover"
          />
        </motion.div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="grid gap-10 border border-[#53684f]/25 bg-[#f5f1e7]/78 p-8 shadow-[0_20px_60px_rgba(69,50,42,0.08)] sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-[#53684f]">Featured Project</p>
              <h2 className="text-5xl font-bold tracking-[-0.03em] text-[#252723]">{featuredProject.title}</h2>
              <p className="max-w-2xl text-base leading-8 text-[#6a5850]">{featuredProject.description}</p>
            </div>
            <div className="space-y-3 text-sm text-[#5f6259]">
              <p className="font-medium text-[#252723]">{featuredProject.style}</p>
              <p>{featuredProject.year} · {featuredProject.area}</p>
              <Link
                href={`/work/${featuredProject.slug}`}
                className="inline-flex border border-[#53684f] bg-[#53684f] px-7 py-3 text-sm uppercase tracking-[0.32em] text-[#f7f3e9] transition hover:bg-[#394b38]"
              >
                View case study
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-sm bg-[#fff2e6]" style={{ aspectRatio: "1.6" }}>
            <Image
              src={featuredProject.heroImage}
              alt={featuredProject.title}
              fill
              sizes="(min-width: 1280px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="mb-10 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center">
          <span className="text-sm uppercase tracking-[0.35em] text-[#8d6e5f]">Portfolio</span>
          <div className="flex flex-wrap gap-2">
            <button
              className={`border px-5 py-2 text-sm uppercase tracking-[0.16em] transition ${category === "All" ? "border-[#53684f] bg-[#53684f] text-[#f7f3e9]" : "border-[#53684f]/35 text-[#53684f] hover:border-[#53684f] hover:bg-[#53684f]/10"}`}
              onClick={() => setCategory("All")}
            >
              All
            </button>
            {projectCategories.map((item) => (
              <button
                key={item}
                className={`border px-5 py-2 text-sm uppercase tracking-[0.16em] transition duration-300 ${category === item ? "border-[#53684f] bg-[#53684f] text-[#f7f3e9]" : "border-[#53684f]/35 text-[#53684f] hover:border-[#53684f] hover:bg-[#53684f]/10"}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-stretch gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(45,48,36,0.1)]"
              >
                <Link href={`/work/${project.slug}`} className="flex h-full w-full flex-col">
                  <div
                    className="relative overflow-hidden rounded-sm bg-[#fff4ec]"
                    style={{ aspectRatio: "4 / 3" }}
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col space-y-3 px-0 pb-2 pt-5">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-[#53684f]">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="h-20 overflow-hidden text-3xl font-bold text-[#252723] sm:text-4xl">{project.title}</h3>
                    <p className="text-sm leading-6 text-[#5f6259]">{project.style}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border border-[#53684f]/25 bg-[#f5f1e7]/78 p-10 text-[#252723] backdrop-blur-sm sm:p-12">
            <h2 className="text-5xl font-bold tracking-[-0.03em] text-[#252723]">About</h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#5f6259]">
              I’m Danylo Danylov, 19 years old, and I shape interiors with strong visual storytelling. I’ve worked at Spotless Group on 3D visualization for interior design, and I also build websites and apps that support design-led brands.
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#5f6259]">
              My work balances warm materiality with digital polish — from cinematic interior presentation to intentional product experiences for design-driven clients.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-sm bg-[#fff2e6]" style={{ aspectRatio: "1.1" }}>
            <Image
              src="/images/about/photo_2026-07-23_15-51-40.jpg"
              alt="Piro Design about section image"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="grid gap-10 border border-[#53684f]/25 bg-[#f5f1e7]/78 p-10 text-[#252723] backdrop-blur-sm lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-[#53684f]">Contact</p>
            <h2 className="text-5xl font-bold tracking-[-0.03em] text-[#252723]">Let’s collaborate.</h2>
            <p className="max-w-xl text-base leading-7 text-[#5f6259]">
              Email me for commissions, visualization work, or digital product projects. I build polished interiors and the platforms that present them beautifully.
            </p>
          </div>
          <div className="space-y-6">
            <div className="border border-[#53684f]/25 bg-[#eee9dc]/60 p-6">
              <p className="font-medium text-[#252723]">Email</p>
              <p className="mt-2 text-base text-[#5f6259]">barcallaliga590@gmail.com</p>
              <a
                href="mailto:barcallaliga590@gmail.com"
                className="mt-6 inline-flex border border-[#53684f] bg-[#53684f] px-8 py-3 text-sm font-medium uppercase tracking-[0.32em] text-[#f7f3e9] transition hover:bg-[#394b38]"
              >
                Message me
              </a>
            </div>
            <div className="border border-[#53684f]/25 bg-[#eee9dc]/60 p-6">
              <p className="font-medium text-[#252723]">Social</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a href="https://www.instagram.com/_p1r0tehn1kk_?igsh=MTA2NnZjY2Y0M2NpaA==" className="inline-flex h-14 w-14 items-center justify-center border border-[#53684f]/35 bg-[#f5f1e7] text-[#53684f] transition duration-300 hover:border-[#53684f] hover:bg-[#53684f] hover:text-[#f7f3e9]" aria-label="Instagram">
                  <FaInstagram className="h-6 w-6" />
                </a>
                <a href="https://t.me/Danilich16" className="inline-flex h-14 w-14 items-center justify-center border border-[#53684f]/35 bg-[#f5f1e7] text-[#53684f] transition hover:border-[#53684f] hover:bg-[#53684f] hover:text-[#f7f3e9]" aria-label="Telegram">
                  <SiTelegram className="h-6 w-6" />
                </a>
                <a href="https://open.spotify.com/user/31jjbed2c3ai5zqvzxfj2yf7z6cu" className="inline-flex h-14 w-14 items-center justify-center border border-[#53684f]/35 bg-[#f5f1e7] text-[#53684f] transition hover:border-[#53684f] hover:bg-[#53684f] hover:text-[#f7f3e9]" aria-label="Spotify">
                  <SiSpotify className="h-6 w-6" />
                </a>
                <a href="https://steamcommunity.com/profiles/76561199388401175/" className="inline-flex h-14 w-14 items-center justify-center border border-[#53684f]/35 bg-[#f5f1e7] text-[#53684f] transition hover:border-[#53684f] hover:bg-[#53684f] hover:text-[#f7f3e9]" aria-label="Steam">
                  <SiSteam className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
