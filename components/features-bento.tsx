import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { FEATURES } from "@/lib/content";
import Reveal from "./reveal";

type Feature = (typeof FEATURES)[number];
type Id = Feature["id"];

const delay = (ms: number) => ({ "--anim-delay": `${ms}ms` }) as CSSProperties;

const byId = Object.fromEntries(FEATURES.map((f) => [f.id, f])) as { [K in Id]: Extract<Feature, { id: K }> };

/* Tampilan tiap kartu: kelas kotak + isi gambar mini. Gambar mini memakai data
   contoh (Kedai Kopi Teras); angkanya hiasan, bukan klaim. */

const STAMPS = 10;
const STAMPS_FILLED = 4;

function Tile({
  id,
  className,
  delayMs,
  children,
}: {
  id: Id;
  className: string;
  delayMs: number;
  children: ReactNode;
}) {
  return (
    <Reveal as="article" delay={delayMs} className={`lift rounded-[28px] ${className}`} aria-labelledby={`fitur-${id}`}>
      {children}
    </Reveal>
  );
}

function Title({ id, className = "text-lg" }: { id: Id; className?: string }) {
  return (
    <h3 id={`fitur-${id}`} className={`font-bold leading-snug ${className}`}>
      {byId[id].title}
    </h3>
  );
}

export default function FeaturesBento() {
  const f = byId;
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[52px] lg:grid-cols-4">
      {/* Offline — kotak besar gelap */}
      <Tile
        id="offline"
        delayMs={0}
        className="relative flex flex-col overflow-hidden bg-ink p-8 text-white sm:col-span-2 lg:row-span-2 lg:p-9"
      >
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-sun">{f.offline.eyebrow}</p>
        <h3 id="fitur-offline" className="mt-3.5 max-w-sm text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.5rem]">
          {f.offline.title}
        </h3>
        <p className="mt-3.5 max-w-sm text-[15px] leading-relaxed text-[#CFC8C0]">{f.offline.description}</p>
        <div className="mt-6 flex flex-wrap gap-2 text-[13px] font-semibold">
          <span className="anim-pulse rounded-full bg-[#3A342F] px-3.5 py-2 text-sun">● Offline · 3 transaksi tertahan</span>
          <span className="rounded-full bg-success px-3.5 py-2 text-white">✓ Tersinkron</span>
        </div>
        <div className="relative -mb-9 -mr-9 ml-6 mt-7 min-h-[180px] flex-1 overflow-hidden rounded-tl-2xl">
          <Image
            src="/images/app/kasir-tablet-01.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 90vw"
            className="object-cover object-right-top"
          />
        </div>
      </Tile>

      {/* Menu online — merah */}
      <Tile
        id="menu-online"
        delayMs={60}
        className="flex justify-between gap-5 overflow-hidden bg-accent p-8 text-white sm:col-span-2"
      >
        <div className="min-w-0">
          <Title id="menu-online" className="max-w-[14rem] text-[26px] tracking-[-0.02em] text-white" />
          <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#FFE3DA]">{f["menu-online"].description}</p>
        </div>
        <b className="anim-shine self-end text-[56px] font-bold leading-[0.85] tracking-[-0.05em] sm:text-[64px]" aria-hidden="true">
          QRIS
        </b>
      </Tile>

      {/* Stok */}
      <Tile id="stok" delayMs={120} className="bg-accent-soft p-7">
        <Title id="stok" />
        <p className="mt-5 flex items-baseline gap-2.5 text-[52px] font-bold leading-none tracking-[-0.04em]" aria-hidden="true">
          <s className="text-[#CFC8C0]">24</s>
          <span className="anim anim-pop text-accent-2" style={delay(400)}>
            23
          </span>
        </p>
        <p className="mt-2.5 text-[13px] leading-normal text-ink-3">{f.stok.description}</p>
      </Tile>

      {/* Laporan */}
      <Tile id="laporan" delayMs={180} className="flex flex-col bg-paper-2 p-7">
        <Title id="laporan" />
        <div aria-hidden="true" className="mt-auto flex h-[84px] items-end gap-2 pt-5">
          {[40, 62, 48, 80, 100].map((h, i) => (
            <span
              key={h}
              className={`anim anim-bar flex-1 rounded-md ${i === 4 ? "bg-accent" : "bg-line"}`}
              style={{ height: `${h}%`, ...delay(300 + i * 100) }}
            />
          ))}
        </div>
        <p className="mt-3 text-[13px] text-ink-3">{f.laporan.description}</p>
      </Tile>

      {/* WhatsApp */}
      <Tile id="whatsapp" delayMs={0} className="bg-paper-2 p-7">
        <Title id="whatsapp" />
        <p
          className="anim anim-slide mt-4 rounded-2xl rounded-bl bg-white px-3.5 py-3 text-[13px] leading-normal shadow-[0_1px_0_#E8E4DF]"
          style={delay(400)}
        >
          Pesanan <b>#027</b> siap diambil. Terima kasih!
        </p>
        <p className="mt-2 text-xs text-ink-3">{f.whatsapp.description}</p>
      </Tile>

      {/* Kartu stempel */}
      <Tile id="stempel" delayMs={60} className="bg-accent-soft p-7">
        <Title id="stempel" />
        <div aria-hidden="true" className="mt-5 grid grid-cols-5 gap-2">
          {Array.from({ length: STAMPS }, (_, i) =>
            i < STAMPS_FILLED ? (
              <span key={i} className="anim anim-pop aspect-square rounded-full bg-accent" style={delay(300 + i * 120)} />
            ) : i === STAMPS - 1 ? (
              <span key={i} className="aspect-square rounded-full bg-sun" />
            ) : (
              <span key={i} className="aspect-square rounded-full border-2 border-dashed border-[#E8A898]" />
            ),
          )}
        </div>
        <p className="mt-3.5 text-[13px] text-ink-3">{f.stempel.description}</p>
      </Tile>

      {/* Harga ojol */}
      <Tile id="ojol" delayMs={120} className="flex flex-wrap items-center gap-6 border border-line bg-white p-7 sm:col-span-2">
        <div className="min-w-[12rem] flex-1">
          <Title id="ojol" className="text-[22px]" />
          <p className="mt-2 text-sm leading-relaxed text-ink-3">{f.ojol.description}</p>
        </div>
        <dl className="flex min-w-[13rem] flex-1 flex-col gap-2 text-sm">
          {[
            ["Kasir", "Rp22.000"],
            ["GoFood", "Rp26.000"],
            ["GrabFood", "Rp26.500"],
          ].map(([k, v], i) => (
            <div key={k} className="anim anim-slide flex justify-between rounded-xl bg-paper-2 px-3.5 py-2.5" style={delay(300 + i * 120)}>
              <dt>{k}</dt>
              <dd className="tnum font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </Tile>

      {/* Dapur */}
      <Tile id="dapur" delayMs={0} className="flex flex-col bg-ink p-7 text-white">
        <Title id="dapur" className="text-lg text-white" />
        <p className="mt-4 text-xs tracking-[0.1em] text-[#A39A92]">NOMOR ANTRIAN</p>
        <b className="anim anim-pop tnum inline-block self-start text-[64px] font-bold leading-none tracking-[-0.04em] text-sun" style={delay(500)}>
          027
        </b>
        <p className="mt-2.5 text-[13px] text-[#CFC8C0]">{f.dapur.description}</p>
      </Tile>

      {/* QRIS cair */}
      <Tile
        id="qris"
        delayMs={60}
        className="flex flex-wrap items-end justify-between gap-5 bg-gradient-to-br from-accent to-accent-2 p-8 text-white sm:col-span-2"
      >
        <div className="min-w-0">
          <Title id="qris" className="text-[22px] text-white" />
          <p className="mt-4 text-[13px] text-[#FFE3DA]">{f.qris.description}</p>
          <b className="tnum text-[40px] font-bold leading-tight tracking-[-0.03em] sm:text-[44px]">Rp2.450.000</b>
        </div>
        <span aria-hidden="true" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-accent-2">
          Cairkan →
        </span>
      </Tile>

      {/* Absensi */}
      <Tile id="absensi" delayMs={120} className="bg-paper-2 p-7">
        <Title id="absensi" />
        <p className="mt-4 flex items-baseline gap-2" aria-hidden="true">
          <b className="tnum text-[40px] font-bold leading-none tracking-[-0.03em]">08.02</b>
          <span className="text-[13px] font-semibold text-success">Masuk</span>
        </p>
        <p className="mt-2.5 text-[13px] text-ink-3">{f.absensi.description}</p>
      </Tile>

      {/* Cabang */}
      <Tile id="cabang" delayMs={0} className="bg-accent-soft p-7 sm:col-span-2">
        <Title id="cabang" className="text-[22px]" />
        <div className="mt-4 flex flex-col gap-2.5 text-[13px]">
          {[
            ["Pusat", 92, "Rp8,2 jt", "bg-accent"],
            ["Cabang A", 66, "Rp5,9 jt", "bg-[#E8890C]"],
            ["Cabang B", 41, "Rp3,7 jt", "bg-ink"],
          ].map(([name, pct, amount, color], i) => (
            <div key={name} className="flex items-center gap-3">
              <span className="w-20 shrink-0">{name}</span>
              <span className="h-3 flex-1 rounded-full bg-white">
                <span
                  className={`anim anim-grow-x block h-full rounded-full ${color}`}
                  style={{ width: `${pct}%`, ...delay(400 + i * 150) }}
                />
              </span>
              <b className="tnum w-16 shrink-0 text-right">{amount}</b>
            </div>
          ))}
        </div>
      </Tile>

      {/* Audit */}
      <Tile id="audit" delayMs={60} className="border border-line bg-white p-7 sm:col-span-2">
        <Title id="audit" className="text-[22px]" />
        <ul className="mt-3 text-[13px]">
          {[
            ["14.02", "Rina", "mengubah harga Latte Pandan"],
            ["13.47", "Dedi", "membatalkan transaksi #0142"],
            ["13.10", "Sari", "menerima kiriman stok dari gudang"],
          ].map(([time, who, what], i) => (
            <li
              key={time}
              className={`anim anim-slide flex gap-3.5 py-2.5 ${i < 2 ? "border-b border-[#F0EDE9]" : ""}`}
              style={delay(300 + i * 120)}
            >
              <span className="tnum w-11 shrink-0 text-[#8A817A]">{time}</span>
              <span>
                <b>{who}</b> {what}
              </span>
            </li>
          ))}
        </ul>
      </Tile>
    </div>
  );
}
