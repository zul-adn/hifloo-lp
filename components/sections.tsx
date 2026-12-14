import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Check, CookingPot, Pill, Scissors, Store, type LucideIcon } from "lucide-react";

import { AUDIENCES, FAMILY_APPS, FAQ, HIGHLIGHTS, MINI_DISPLAY_POINTS, PLANS, STEPS } from "@/lib/content";
import { SITE } from "@/lib/site";
import AppShowcase from "./app-showcase";
import DaftarButton from "./daftar-button";
import FeaturesBento from "./features-bento";
import { Logo } from "./logo";
import MiniDisplay from "./mini-display";
import { MockupAttendance, MockupBranches, MockupOffline } from "./mockup";
import PlayBadge, { PlaySoon } from "./play-badge";
import PricingCarousel from "./pricing-carousel";
import Reveal from "./reveal";

const ICONS: Record<string, LucideIcon> = { Store, CookingPot, Pill, Scissors };

/** Label kecil di atas judul section: merah, huruf kapital berspasi. */
function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-2 ${className}`}>{children}</p>;
}

const VISUALS = {
  offline: MockupOffline,
  absensi: MockupAttendance,
  cabang: MockupBranches,
} as const;

/* ─────────────────────────── Hero ─────────────────────────── */

export function Hero() {
  return (
    <section id="atas" className="scroll-mt-24 bg-paper-warm pb-20 pt-28 sm:pb-24 sm:pt-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Reveal>
          <p className="inline-flex rounded-full border border-[#F3D5CB] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-accent-2">
            Aplikasi kasir Android · baru di Google Play
          </p>
          <h1 className="mt-5 text-display font-bold text-ink">Kasir, stok, dan karyawan dalam satu catatan.</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-2 sm:text-xl">
            Hifloo yang mencatat penjualan, mengurangi stok, dan merekap absensi. Anda tinggal baca hasilnya.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DaftarButton
              source="hero"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent-2"
            >
              Mulai gratis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </DaftarButton>
            <PlayBadge className="h-[60px] w-auto" />
          </div>

          <ul className="mt-9 flex flex-col gap-2 border-t border-[#F0DDD5] pt-4 text-sm text-ink-3 sm:flex-row sm:flex-wrap sm:gap-x-7">
            <li>Gratis selamanya untuk satu outlet</li>
            <li>Tanpa kartu kredit</li>
            <li>Tetap jalan walau internet mati</li>
          </ul>
        </Reveal>

        <Reveal delay={150} className="relative pb-12 pl-10 sm:pl-16">
          <Image
            src="/images/app/kasir-tablet-01.jpg"
            alt="hifloo POS di tablet: layar kasir dengan daftar produk dan keranjang"
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 1024px) 620px, 92vw"
            className="aspect-[16/10] w-full rounded-[20px] object-cover shadow-[0_30px_60px_-20px_rgba(90,30,10,.35)]"
          />
          <Image
            src="/images/app/kasir-ponsel-02.jpg"
            alt="hifloo POS di ponsel: layar pembayaran"
            width={540}
            height={960}
            priority
            sizes="(min-width: 1024px) 160px, 26vw"
            className="anim-float absolute bottom-0 left-0 aspect-[9/16] w-[26%] rounded-[18px] border-4 border-white object-cover shadow-[0_20px_40px_-12px_rgba(90,30,10,.4)]"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────── Fitur ─────────────────────────── */

export function Features() {
  return (
    <section id="fitur" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
            Yang dulu dikerjakan manual, sekarang <span className="text-accent">jalan sendiri.</span>
          </h2>
          <p className="max-w-[340px] leading-relaxed text-ink-3">
            Dua belas pekerjaan harian yang Hifloo ambil alih, dari kasir sampai gaji.
          </p>
        </Reveal>
        <FeaturesBento />
      </div>
    </section>
  );
}

/* ───────────────────────── Aplikasi ───────────────────────── */

export function Apps() {
  return (
    <section id="aplikasi" className="scroll-mt-24 bg-paper-2 py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <Eyebrow>Lihat aplikasinya</Eyebrow>
          <h2 className="mt-3 text-title font-bold">Satu aplikasi kasir, di ponsel maupun tablet.</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-3">
            Pilih produk, terima pesanan online, bayar QRIS, cetak struk. Semua dari layar yang sama yang Anda unduh
            di Google Play.
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-8">
          <AppShowcase />
        </Reveal>

        <Reveal className="mt-24 max-w-2xl">
          <Eyebrow>Keluarga Hifloo</Eyebrow>
          <h2 className="mt-3 text-[1.75rem] font-bold leading-tight tracking-[-0.02em] sm:text-[2rem]">
            Pelanggan pesan dari Hifood, pesanannya masuk ke kasir Anda.
          </h2>
        </Reveal>
        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {FAMILY_APPS.map((app, i) => (
            <Reveal
              as="article"
              key={app.name}
              delay={i * 100}
              className="lift flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <Image src={app.icon} alt="" width={64} height={64} className="h-16 w-16 rounded-2xl border border-line" />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[22px] font-bold">{app.name}</h3>
                  <p className="text-sm text-ink-3">{app.who}</p>
                </div>
                <span className="shrink-0 rounded-full border border-[#F5D9AE] bg-[#FFF4E5] px-3 py-1.5 text-xs font-bold tracking-[0.04em] text-[#8A4B00]">
                  SEGERA HADIR
                </span>
              </div>
              <p className="leading-relaxed text-ink-2">{app.text}</p>
              <div className="grid grid-cols-4 gap-2.5">
                {app.shots.map((src, k) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Cuplikan layar ${app.name} ${k + 1}`}
                    width={405}
                    height={720}
                    sizes="(min-width: 1024px) 120px, 22vw"
                    className="aspect-[9/16] w-full rounded-xl bg-paper-2 object-cover"
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3.5">
                <PlaySoon name={app.name} />
                <span className="text-[13px] text-ink-3">{app.note}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Mini Display ─────────────────────── */

export function MiniDisplaySection() {
  return (
    <section id="mini-display" className="scroll-mt-24 border-b border-line bg-white py-20 sm:py-28">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>Hifloo Mini Display</Eyebrow>
          <h2 className="mt-3 text-[2.25rem] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]">
            Layar kecil di meja kasir. Pelanggan <span className="text-accent">lihat semuanya.</span>
          </h2>
          <p className="mt-4 max-w-[500px] text-lg leading-relaxed text-ink-3">
            Tersambung lewat Bluetooth ke HP kasir. Pelanggan melihat pesanannya, scan QRIS, dan mengumpulkan stempel
            tanpa menyentuh HP kasir.
          </p>
          <ol className="mt-8 flex flex-col gap-[18px]">
            {MINI_DISPLAY_POINTS.map((point, i) => (
              <li key={point.title} className="flex items-start gap-4">
                <b className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm text-accent-2">
                  {i + 1}
                </b>
                <span className="leading-relaxed text-ink-2">
                  <b className="font-semibold text-ink">{point.title}</b>
                  <br />
                  {point.description}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] items-center rounded-xl bg-accent px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent-2"
            >
              Tanya harga perangkat
            </a>
            <span className="text-[13px] text-ink-3">Layar 2,8&quot; atau 3,2&quot; · Bluetooth · colok USB</span>
          </div>
        </Reveal>
        <Reveal delay={150} className="flex justify-center">
          {/* Lebih kecil di ponsel supaya bingkainya muat di layar 360 px. */}
          <div className="sm:hidden">
            <MiniDisplay scale={1} />
          </div>
          <div className="hidden sm:block">
            <MiniDisplay scale={1.35} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ────────────────────────── Sorotan ────────────────────────── */

export function Highlights() {
  return (
    <>
      {HIGHLIGHTS.map((highlight, i) => {
        const Visual = VISUALS[highlight.visual];
        const visualFirst = i % 2 === 1;
        return (
          <section
            key={highlight.id}
            id={highlight.id}
            className={`scroll-mt-24 border-t border-line py-20 sm:py-28 ${
              i % 2 === 0 ? "bg-paper-2" : ""
            }`}
          >
            <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={visualFirst ? "lg:order-2" : undefined}>
                <Eyebrow>{highlight.label}</Eyebrow>
                <h2 className="mt-3 text-title font-bold">{highlight.title}</h2>
                <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-2">{highlight.paragraph}</p>

                <dl className="mt-8 space-y-5">
                  {highlight.points.map((point) => (
                    <div key={point.title} className="flex gap-3.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                        strokeWidth={2.5}
                      />
                      <div>
                        <dt className="font-medium text-ink">{point.title}</dt>
                        <dd className="mt-0.5 leading-relaxed text-ink-2">{point.description}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                {"guide" in highlight && (
                  <a
                    href={`${SITE.docsUrl}${highlight.guide.path}`}
                    className="mt-8 inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-ink"
                  >
                    {highlight.guide.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </Reveal>

              <Reveal delay={100} className={visualFirst ? "lg:order-1" : undefined}>
                <Visual />
              </Reveal>
            </div>
          </section>
        );
      })}
    </>
  );
}

/* ───────────────────────── Untuk siapa ───────────────────────── */

export function Audiences() {
  return (
    <section className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-prose">
          <Eyebrow>Jenis usaha</Eyebrow>
          <h2 className="mt-3 text-title font-bold">Cocok untuk usaha seperti apa</h2>
        </Reveal>

        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((audience, i) => {
            const Icon = ICONS[audience.icon];
            return (
              <Reveal as="li" key={audience.title} delay={i * 70}>
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="mt-4 font-semibold">{audience.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{audience.description}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ────────────────────────── Langkah ────────────────────────── */

export function Steps() {
  return (
    <section className="border-t border-line bg-paper-2 py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-prose">
          <Eyebrow>Cara mulai</Eyebrow>
          <h2 className="mt-3 text-title font-bold">Tiga langkah, sore ini sudah bisa jalan</h2>
        </Reveal>

        <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="border-t border-ink pt-5">
              <span className="tnum text-sm font-semibold text-ink-3">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────── Harga ─────────────────────────── */

export function Pricing() {
  return (
    <section id="harga" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-prose">
          <Eyebrow>Harga</Eyebrow>
          <h2 className="mt-3 text-title font-bold">Harga terbuka, tanpa biaya tersembunyi</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-2">
            Bisa pindah paket kapan saja. Semua paket sudah termasuk pembaruan fitur dan bantuan
            lewat WhatsApp.
          </p>
        </Reveal>

        {/* Satu Reveal untuk seluruh deret: kartu yang masih di luar area geser
            tidak pernah "masuk viewport", jadi Reveal per kartu akan membuatnya
            tetap tak terlihat sampai digeser. */}
        <Reveal className="mt-14">
            <PricingCarousel>
            {PLANS.map((plan) => {
              const highlighted = "highlighted" in plan && plan.highlighted;
              return (
                <div
                  key={plan.name}
                  // Kartu unggulan lebih lebar dan lebih tinggi: kartu lain diberi
                  // margin vertikal, jadi yang ini menjulur di atas dan bawahnya.
                  className={`flex shrink-0 snap-start flex-col rounded-xl border p-7 ${
                    highlighted
                      ? "w-[88%] border-2 border-accent bg-paper-warm text-ink-2 shadow-[0_24px_60px_-20px_rgba(209,59,34,0.35)] sm:w-[400px]"
                      : "my-6 w-[85%] border-line bg-paper sm:w-[340px]"
                  }`}
                >
                  {"badge" in plan && plan.badge && (
                    // Pita yang keluar 8px dari tepi kiri kartu. Segitiga gelap di
                    // bawahnya adalah lipatan yang "masuk" ke balik kartu.
                    <div className="relative -ml-[36px] mb-5 self-start">
                      <span className="block bg-accent py-1.5 pl-[36px] pr-6 text-xs font-semibold text-paper [clip-path:polygon(0_0,100%_0,calc(100%-10px)_50%,100%_100%,0_100%)]">
                        {plan.badge}
                      </span>
                      <span
                        className="absolute left-0 top-full border-l-8 border-t-8 border-l-transparent border-t-[#8F2512]"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold text-ink">{plan.name}</h3>
                    {"label" in plan && plan.label && (
                      <span className="rounded-full bg-accent px-2.5 py-1 text-[0.6875rem] font-semibold text-white">
                        {plan.label}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-ink-3">{plan.description}</p>

                  <div className="mt-7">
                    {plan.price.type === "paid" ? (
                      <>
                        <p className="flex items-baseline gap-1.5">
                          <span className={`tnum font-bold text-ink ${highlighted ? "text-5xl" : "text-4xl"}`}>
                            Rp&nbsp;{plan.price.amount}
                          </span>
                          <span className={`text-sm text-ink-3`}>
                            {plan.price.unit}
                          </span>
                        </p>
                        <p className={`mt-1.5 text-xs text-ink-3`}>
                          {"strikethrough" in plan.price && (
                            <>
                              <s className="tnum">Rp&nbsp;{plan.price.strikethrough}</s> ·{" "}
                            </>
                          )}
                          {plan.price.note}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-4xl font-bold text-ink">
                          {plan.price.label}
                        </p>
                        <p className={`mt-1.5 text-xs text-ink-3`}>
                          {plan.price.note}
                        </p>
                      </>
                    )}
                  </div>

                  <ul className={`mt-7 space-y-3 border-t pt-7 ${highlighted ? "border-[#F3D5CB]" : "border-line"}`}>
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-relaxed">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden="true"
                          strokeWidth={2.5}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* mt-auto menekan tombol ke dasar kartu supaya sejajar antar paket. */}
                  <div className="mt-auto pt-8">
                    {plan.price.type === "custom" ? (
                      <a
                        href={SITE.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-lg border border-line py-3 text-center text-sm font-semibold text-ink transition-colors hover:border-ink-3"
                      >
                        {plan.cta}
                      </a>
                    ) : (
                      <DaftarButton
                        source={`pricing-${plan.name.toLowerCase()}`}
                        className={`w-full rounded-lg text-sm font-semibold transition-colors ${
                          highlighted
                            ? "bg-accent py-3.5 text-white hover:bg-accent-2"
                            : "border border-[#CFC8C0] bg-white py-3 text-ink hover:border-ink"
                        }`}
                      >
                        {plan.cta}
                      </DaftarButton>
                    )}
                  </div>
                </div>
              );
            })}
            </PricingCarousel>
        </Reveal>

        <Reveal delay={240} className="mt-10 text-sm text-ink-3">
          <p>
            Kebutuhan Anda tidak masuk ke salah satu paket?{" "}
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2"
            >
              Ngobrol dulu dengan kami lewat WhatsApp
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-line bg-paper-2 py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 text-title font-bold">Yang sering ditanyakan</h2>
          <p className="mt-4 leading-relaxed text-ink-2">
            Belum ketemu jawabannya?{" "}
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2"
            >
              Tanya saja lewat WhatsApp
            </a>
            .
          </p>
        </Reveal>

        {/* <details> dipakai supaya jawaban tetap ada di HTML — bisa dibaca
            mesin pencari dan tetap berfungsi tanpa JavaScript. */}
        <Reveal delay={90} className="divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                {item.q}
                {/* Tanda tambah yang berubah jadi tanda kurang: batang tegak
                    diputar 90 derajat sampai berimpit dengan batang mendatar. */}
                <span aria-hidden="true" className="relative mt-2 h-3 w-3 shrink-0 text-ink-3">
                  <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:rotate-90" />
                </span>
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-ink-2">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────── Ajakan akhir ──────────────────────── */

export function FinalCta() {
  return (
    <section id="unduh" className="bg-accent text-white">
      <div className="shell grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Reveal>
          <div className="flex items-center gap-4">
            <Image
              src="/images/app/ikon-hifloo-pos.png"
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 rounded-2xl shadow-[0_0_0_2px_rgba(255,255,255,.35)]"
            />
            <div>
              <Logo variant="onBrand" className="h-[30px] w-auto" />
              <p className="mt-1.5 text-sm text-[#FFE3DA]">hifloo POS · Android</p>
            </div>
          </div>
          <h2 className="mt-7 text-title font-bold text-white">Pasang di HP kasir hari ini.</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#FFE3DA]">
            Unduh gratis, masuk dengan akun Hifloo, lalu pilih outlet. Kasir tetap jalan walau internet mati.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PlayBadge className="h-[60px] w-auto" />
            <DaftarButton
              source="final-cta"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white underline underline-offset-4 hover:text-[#FFE3DA]"
            >
              Belum punya akun? Daftar gratis
            </DaftarButton>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <Image
            src="/images/app/kasir-feature.jpg"
            alt="hifloo POS: kasir cepat untuk kafe, resto dan toko"
            width={1024}
            height={500}
            sizes="(min-width: 1024px) 600px, 92vw"
            className="w-full rounded-[20px] shadow-[0_0_0_1px_rgba(255,255,255,.25)]"
          />
        </Reveal>
      </div>
    </section>
  );
}
