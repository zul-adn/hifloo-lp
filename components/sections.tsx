import Image from "next/image";
import type { ReactNode } from "react";

import { FAMILY_APPS, FAQ, MINI_DISPLAY_POINTS, PLANS } from "@/lib/content";
import { SITE } from "@/lib/site";
import AppShowcase from "./app-showcase";
import DaftarButton from "./daftar-button";
import FeaturesBento from "./features-bento";
import IlustrasiKasir from "./ilustrasi-kasir";
import { Logo } from "./logo";
import MiniDisplay from "./mini-display";
import PlayBadge, { PlaySoon } from "./play-badge";
import Reveal from "./reveal";

/*
 * Semua section mengikuti canvas yang disetujui 14 Des 2026
 * (https://claude.ai/artifact/DwBYwb2N6Hivw6Ma8hsqxo): ukuran huruf, jarak, dan
 * warna disalin dari artboard desktop; di ponsel mengikuti artboard ponsel.
 */

/** Label kecil di atas judul section: merah, huruf kapital berspasi. */
function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-2 sm:mb-3 sm:text-[13px]">
      {children}
    </p>
  );
}

/** Judul section 40px (desktop) / 26px (ponsel). */
const H2 = "text-[26px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[40px] sm:leading-[1.15]";
const LEAD = "mt-3 text-[15px] leading-relaxed text-ink-3 sm:mt-3.5 sm:text-[17px]";

const PRIMARY_BTN =
  "inline-flex h-[52px] items-center justify-center rounded-xl bg-accent px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent-2";

/* ─────────────────────────── Hero ─────────────────────────── */

export function Hero() {
  return (
    <section id="atas" className="bg-paper-warm">
      <div className="shell flex flex-wrap items-center gap-8 pb-11 pt-10 sm:gap-14 sm:pb-24 sm:pt-[88px]">
        <Reveal className="min-w-0 flex-[1_1_440px]">
          <p className="mb-4 inline-flex rounded-full border border-[#F3D5CB] bg-white px-3 py-[5px] text-xs font-semibold text-accent-2 sm:mb-5 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
            <span className="sm:hidden">Baru di Google Play</span>
            <span className="hidden sm:inline">Aplikasi kasir Android · baru di Google Play</span>
          </p>
          <h1 className="text-[34px] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[56px] sm:leading-[1.08] sm:tracking-[-0.03em]">
            Kasir, stok, dan karyawan dalam satu catatan.
          </h1>
          <p className="mt-4 max-w-[520px] text-base leading-relaxed text-ink-3 sm:mt-[22px] sm:text-[19px]">
            Hifloo yang mencatat penjualan, mengurangi stok, dan merekap absensi. Anda tinggal baca hasilnya.
          </p>

          <div className="mt-[26px] flex flex-col gap-3 sm:mt-[34px] sm:flex-row sm:flex-wrap sm:items-center">
            <DaftarButton source="hero" className={PRIMARY_BTN}>
              Mulai gratis
            </DaftarButton>
            <PlayBadge className="justify-center sm:justify-start" />
          </div>

          <ul className="mt-9 hidden flex-wrap gap-x-7 gap-y-2 border-t border-[#F0DDD5] pt-[18px] text-sm text-ink-3 sm:flex">
            <li>Gratis selamanya untuk satu outlet</li>
            <li>Tanpa kartu kredit</li>
            <li>Tetap jalan walau internet mati</li>
          </ul>
        </Reveal>

        <Reveal delay={150} className="relative min-w-0 flex-[1_1_560px] sm:pb-14 sm:pl-16">
          <Image
            src="/images/app/kasir-tablet-01.jpg"
            alt="hifloo POS di tablet: layar kasir dengan daftar produk dan keranjang"
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 1024px) 620px, 92vw"
            className="block aspect-[16/10] w-full rounded-2xl object-cover shadow-[0_20px_40px_-16px_rgba(90,30,10,.35)] sm:rounded-[20px] sm:shadow-[0_30px_60px_-20px_rgba(90,30,10,.35)]"
          />
          <Image
            src="/images/app/kasir-ponsel-02.jpg"
            alt="hifloo POS di ponsel: layar pembayaran"
            width={540}
            height={960}
            priority
            sizes="160px"
            className="anim-float absolute bottom-0 left-0 hidden aspect-[9/16] w-[26%] rounded-[18px] border-4 border-white object-cover shadow-[0_20px_40px_-12px_rgba(90,30,10,.4)] sm:block"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────── Fitur ─────────────────────────── */

export function Features() {
  return (
    <section id="fitur" className="bg-white">
      <div className="shell pb-[52px] pt-12 sm:pb-[88px] sm:pt-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[680px] text-[30px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[48px] sm:leading-[1.08]">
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
    <section id="aplikasi" className="bg-paper-2">
      <div className="shell py-12 sm:py-24">
        <AppShowcase
          heading={
            <>
              <Eyebrow>Lihat aplikasinya</Eyebrow>
              <h2 className={H2}>Satu aplikasi kasir, di ponsel maupun tablet.</h2>
              <p className={`${LEAD} hidden sm:block`}>
                Pilih produk, terima pesanan online, bayar QRIS, cetak struk. Semua dari layar yang sama yang Anda
                unduh di Google Play.
              </p>
            </>
          }
        />

        <div className="mt-14 sm:mt-24">
          <Eyebrow>Keluarga Hifloo</Eyebrow>
          <h2 className="max-w-[680px] text-2xl font-bold leading-[1.25] tracking-[-0.02em] sm:text-[32px] sm:leading-[1.2]">
            Pelanggan pesan dari Hifood, pesanannya masuk ke kasir Anda.
          </h2>
        </div>
        <Reveal delay={200} className="mt-4 grid gap-4 sm:mt-9 sm:gap-6 lg:grid-cols-2">
          {FAMILY_APPS.map((app) => (
            <article
              key={app.name}
              className="lift flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-5 sm:gap-5 sm:rounded-3xl sm:p-7"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <Image
                  src={app.icon}
                  alt=""
                  width={64}
                  height={64}
                  className="h-[52px] w-[52px] rounded-[14px] border border-line sm:h-16 sm:w-16 sm:rounded-2xl"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold sm:text-[22px]">{app.name}</h3>
                  <p className="text-[13px] text-ink-3 sm:text-sm">{app.who}</p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-[#F5D9AE] bg-[#FFF4E5] px-3 py-1.5 text-xs font-bold tracking-[0.04em] text-[#8A4B00] sm:inline">
                  SEGERA HADIR
                </span>
              </div>
              <span className="self-start rounded-full border border-[#F5D9AE] bg-[#FFF4E5] px-2.5 py-[5px] text-[11px] font-bold tracking-[0.04em] text-[#8A4B00] sm:hidden">
                SEGERA HADIR DI GOOGLE PLAY
              </span>
              <p className="text-sm leading-relaxed text-ink-2 sm:text-base">{app.text}</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-2.5">
                {app.shots.map((src, k) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Cuplikan layar ${app.name}`}
                    width={405}
                    height={720}
                    sizes="(min-width: 1024px) 120px, 30vw"
                    className={`aspect-[9/16] w-full rounded-[10px] bg-paper-2 object-cover sm:rounded-xl ${k === 3 ? "hidden sm:block" : ""}`}
                  />
                ))}
              </div>
              <div className="hidden flex-wrap items-center gap-3.5 sm:flex">
                <PlaySoon name={app.name} />
                <span className="text-[13px] text-ink-3">{app.note}</span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────── Mini Display ─────────────────────── */

export function MiniDisplaySection() {
  return (
    <section id="mini-display" className="border-b border-line bg-white">
      <div className="shell flex flex-wrap items-center gap-10 pb-10 pt-12 sm:gap-16 sm:pb-16 sm:pt-[104px]">
        <Reveal className="min-w-0 flex-[1_1_440px]">
          <Eyebrow>Hifloo Mini Display</Eyebrow>
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1] sm:tracking-[-0.03em]">
            Layar kecil di meja kasir. Pelanggan <span className="text-accent">lihat semuanya.</span>
          </h2>
          <p className="mt-3 max-w-[500px] text-[15px] leading-relaxed text-ink-3 sm:mt-[18px] sm:text-[17px]">
            Tersambung lewat Bluetooth ke HP kasir. Pelanggan melihat pesanannya, scan QRIS, dan mengumpulkan stempel
            tanpa menyentuh HP kasir.
          </p>
          <ol className="mt-8 flex flex-col gap-[18px]">
            {MINI_DISPLAY_POINTS.map((point, i) => (
              <li key={point.title} className="flex items-start gap-4">
                <b className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm text-accent-2">
                  {i + 1}
                </b>
                <span className="text-[15px] leading-relaxed text-ink-2">
                  <b className="font-semibold text-ink">{point.title}</b>
                  <br />
                  {point.description}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-[34px] flex flex-wrap items-center gap-3">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={PRIMARY_BTN}>
              Tanya harga perangkat
            </a>
            <span className="text-[13px] text-ink-3">Layar 2,8&quot; atau 3,2&quot; · Bluetooth · colok USB</span>
          </div>
        </Reveal>
        <Reveal delay={150} className="flex min-w-0 flex-[1_1_420px] justify-center">
          {/* Lebih kecil di ponsel supaya bingkainya muat di layar 360 px. */}
          <div className="sm:hidden">
            <MiniDisplay scale={1} />
          </div>
          <div className="hidden sm:block">
            <MiniDisplay scale={1.35} />
          </div>
        </Reveal>
      </div>
      <div className="shell pb-[52px] sm:pb-[104px]">
        <Reveal>
          <figure>
            <IlustrasiKasir className="overflow-hidden rounded-[20px] border border-line sm:rounded-3xl" />
            <figcaption className="mt-3 text-center text-[13px] text-ink-3">
              Mini Display menghadap pembeli, tablet kasir tetap di tangan kasir.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────── Harga ─────────────────────────── */

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="mt-[3px] shrink-0">
      <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="harga" className="bg-white">
      <div className="shell py-12 sm:py-24">
        <Reveal className="mx-auto max-w-[640px] text-center">
          <Eyebrow>Harga</Eyebrow>
          <h2 className={H2}>Mulai gratis, naik paket saat usaha tumbuh.</h2>
          <p className={LEAD}>Paket berbayar bisa dicoba 30 hari tanpa kartu kredit.</p>
        </Reveal>

        <Reveal delay={200} className="mt-10 grid items-stretch gap-5 sm:mt-[52px] sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`lift relative flex flex-col rounded-[20px] px-6 py-7 ${
                plan.highlighted ? "border-2 border-accent bg-paper-warm" : "border border-line bg-white"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-[13px] left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                  Paling banyak dipakai
                </span>
              )}
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <p className="mt-1.5 min-h-10 text-[13px] leading-normal text-ink-3">{plan.description}</p>
              <p className="mt-5 min-h-[18px] text-[13px] text-[#8A817A] line-through">{plan.strike}</p>
              <p className="flex items-baseline gap-1">
                <b className="tnum text-[30px] font-bold tracking-[-0.02em]">{plan.price}</b>
                {plan.unit && <span className="text-sm text-ink-3">{plan.unit}</span>}
              </p>
              <p className="mt-1 text-[13px] text-ink-3">{plan.note}</p>
              {plan.name === "Enterprise" ? (
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-[22px] flex h-12 items-center justify-center rounded-xl border border-[#CFC8C0] bg-white text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  {plan.cta}
                </a>
              ) : (
                <DaftarButton
                  source={`pricing-${plan.name}`}
                  className={`mt-[22px] flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-accent text-white hover:bg-accent-2"
                      : "border border-[#CFC8C0] bg-white text-ink hover:border-ink"
                  }`}
                >
                  {plan.cta}
                </DaftarButton>
              )}
              <ul className="mt-[22px] flex flex-col gap-2.5 border-t border-line pt-5">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13px] leading-normal text-ink-2">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */

export function Faq() {
  return (
    <section id="faq" className="bg-paper-2">
      <div className="shell flex flex-wrap gap-8 py-12 sm:gap-12 sm:py-24">
        <Reveal className="flex-[1_1_300px]">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className={H2}>Yang sering ditanyakan</h2>
          <p className="mt-3.5 leading-relaxed text-ink-3">
            Belum terjawab?{" "}
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-accent-2 hover:text-[#8F2512]">
              Tanya lewat WhatsApp
            </a>
            .
          </p>
        </Reveal>

        {/* <details name="faq"> = akordeon satu terbuka; jawaban tetap ada di HTML
            untuk mesin pencari dan tetap jalan tanpa JavaScript. */}
        <Reveal delay={90} className="min-w-0 flex-[2_1_560px] rounded-[20px] bg-white px-5 py-1 sm:px-7">
          {FAQ.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="group border-b border-line last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-base font-semibold text-ink marker:content-none sm:text-[17px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper-2 text-lg font-medium"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mb-[22px] max-w-[680px] text-[15px] leading-[1.7] text-ink-3">{item.a}</p>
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
      <div className="shell flex flex-wrap items-center gap-12 py-14 sm:py-20">
        <Reveal className="min-w-0 flex-[1_1_420px]">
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
          <h2 className="mt-7 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[40px]">
            Pasang di HP kasir hari ini.
          </h2>
          <p className="mt-3.5 max-w-[460px] text-base leading-relaxed text-[#FFE3DA] sm:text-[17px]">
            Unduh gratis, masuk dengan akun Hifloo, lalu pilih outlet. Kasir tetap jalan walau internet mati.
          </p>
          <div className="mt-[30px] flex flex-wrap items-center gap-3">
            <PlayBadge />
            <DaftarButton source="final-cta" className="text-[15px] font-semibold text-white underline hover:text-[#FFE3DA]">
              Belum punya akun? Daftar gratis
            </DaftarButton>
          </div>
        </Reveal>
        <Reveal delay={120} className="min-w-0 flex-[1_1_520px]">
          <Image
            src="/images/app/kasir-feature.jpg"
            alt="hifloo POS: kasir cepat untuk kafe, resto dan toko"
            width={1024}
            height={500}
            sizes="(min-width: 1024px) 600px, 92vw"
            className="block aspect-[1024/500] w-full rounded-[20px] object-cover shadow-[0_0_0_1px_rgba(255,255,255,.25)]"
          />
        </Reveal>
      </div>
    </section>
  );
}
