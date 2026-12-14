"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Smile } from "./logo";

/**
 * Simulasi layar pelanggan Hifloo Mini Display (ESP32, 240×320 tegak).
 *
 * Posisi, ukuran huruf, dan warna disalin dari firmware hifloo-display
 * (src/ui.cpp, FW 1.5.x) supaya yang dilihat pengunjung sama dengan perangkat:
 * Inter, teks #080808 di putih, abu #6B6B6B, hijau #16A34A, gelap #0F172A.
 * QR di sini hiasan (tidak bisa di-scan). Logo QRIS/GPN sengaja diganti teks.
 */

const STEPS = [
  { id: "boot", from: 0, dur: 2, label: "logo saat menyala" },
  { id: "idle", from: 2, dur: 3, label: "layar standby" },
  { id: "cart", from: 5, dur: 6, label: "daftar pesanan" },
  { id: "qr", from: 11, dur: 5, label: "QRIS" },
  { id: "paid", from: 16, dur: 3, label: "terima kasih" },
  { id: "claim", from: 19, dur: 5, label: "QR stempel" },
  { id: "claimed", from: 24, dur: 3, label: "stempel diterima" },
] as const;
const LOOP = 27;

type StepId = (typeof STEPS)[number]["id"];

const CHIPS: { label: string; step: StepId }[] = [
  { label: "Standby", step: "idle" },
  { label: "Pesanan", step: "cart" },
  { label: "QRIS", step: "qr" },
  { label: "Terima kasih", step: "paid" },
  { label: "Stempel", step: "claim" },
];

const ITEMS = [
  { qty: 2, name: "Es Kopi Susu Teras", price: 44000 },
  { qty: 1, name: "Croissant", price: 21000 },
  { qty: 1, name: "Latte Pandan", price: 27000 },
];

const QR_SECONDS = 299;
const CLAIM_SECONDS = 5;

const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
const thousands = (n: number) => n.toLocaleString("id-ID");

/** Teks rata tengah, `top` = tepi atas kotak baris (px layar 240×320). */
function Line({ top, size, weight, lh, color, children }: { top: number; size: number; weight: number; lh: number; color?: string; children: ReactNode }) {
  return (
    <p
      className="absolute inset-x-0 m-0 whitespace-nowrap text-center"
      style={{ top, fontSize: size, lineHeight: `${lh}px`, fontWeight: weight, color }}
    >
      {children}
    </p>
  );
}

function Check({ top }: { top: number }) {
  return (
    <div
      className="anim anim-now anim-pop absolute flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white"
      style={{ left: 76, top }}
    >
      <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true">
        <path d="M4 22 18 36 45 6" fill="none" stroke="#16A34A" strokeWidth="7" />
      </svg>
    </div>
  );
}

export default function MiniDisplay({ scale = 1.35 }: { scale?: number }) {
  const [t, setT] = useState(2);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Pengunjung yang minta gerak dikurangi: tidak berputar sendiri.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setT(STEPS.find((s) => s.id === "cart")!.from + 5);
    }
  }, []);

  // Hanya berputar saat terlihat, supaya tidak memakan baterai di luar layar.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = setInterval(() => setT((v) => (v + 1) % LOOP), 1000);
    return () => clearInterval(id);
  }, [playing, visible]);

  const cur = STEPS.find((s) => t >= s.from && t < s.from + s.dur) ?? STEPS[1];
  const elapsed = t - cur.from;
  const itemCount = cur.id === "cart" ? Math.min(ITEMS.length, 1 + Math.floor(elapsed / 2)) : ITEMS.length;
  const rows = ITEMS.slice(0, itemCount);
  const total = rows.reduce((sum, r) => sum + r.price, 0);
  const qrLeft = QR_SECONDS - (cur.id === "qr" ? elapsed : 0);
  const timer = `${Math.floor(qrLeft / 60)}:${String(qrLeft % 60).padStart(2, "0")}`;
  const claimBar = cur.id === "claim" ? Math.round(224 * (1 - (elapsed + 1) / CLAIM_SECONDS)) : 224;
  const group: StepId = cur.id === "boot" ? "idle" : cur.id === "claimed" ? "claim" : cur.id;

  const w = Math.round(240 * scale);
  const h = Math.round(320 * scale);

  return (
    <div ref={rootRef} className="inline-flex flex-col items-center gap-6">
      <div className="relative rounded-[26px] bg-ink px-[18px] pb-[30px] pt-[18px] shadow-[0_40px_80px_-30px_rgba(26,23,20,.55),inset_0_0_0_2px_#3A342F]">
        <div
          role="img"
          aria-label={`Simulasi layar Hifloo Mini Display: ${cur.label}`}
          className="overflow-hidden rounded-md bg-black"
          style={{ width: w, height: h }}
        >
          <div
            key={cur.id}
            className="relative h-[320px] w-[240px] origin-top-left overflow-hidden font-display text-[#080808] [animation:fade-in_.35s_ease_both]"
            style={{ transform: `scale(${scale})` }}
            aria-hidden="true"
          >
            {cur.id === "boot" && (
              <div className="absolute inset-0 flex items-center justify-center bg-accent">
                <Smile className="h-28 w-28" />
              </div>
            )}

            {cur.id === "idle" && (
              <div className="absolute inset-0 bg-[#0F172A] text-white">
                <Line top={110} size={17} lh={20} weight={500}>Selamat datang di</Line>
                <Line top={166} size={23} lh={28} weight={700}>Kedai Kopi Teras</Line>
              </div>
            )}

            {cur.id === "cart" && (
              <div className="absolute inset-0 bg-white">
                <Line top={5} size={14} lh={17} weight={500} color="#6B6B6B">Kedai Kopi Teras</Line>
                <Line top={26} size={17} lh={20} weight={600}>Pesanan Anda</Line>
                <div className="absolute left-2 top-[50px] h-px w-[224px] bg-[#DDDDDD]" />
                <ul className="absolute left-2 top-[54px] w-[224px]">
                  {rows.map((r) => (
                    <li key={r.name} className="anim anim-now anim-slide flex h-5 items-center text-[12px] font-medium">
                      <span className="w-[26px]">{r.qty}</span>
                      <span className="min-w-0 flex-1 truncate">{r.name}</span>
                      <span className="ml-2 tnum">{thousands(r.price)}</span>
                    </li>
                  ))}
                </ul>
                <div className="absolute left-2 top-[258px] h-px w-[224px] bg-[#DDDDDD]" />
                <p className="absolute left-2 top-[268px] m-0 text-[14px] font-medium leading-[17px] text-[#6B6B6B]">Total</p>
                <p className="tnum absolute right-2 top-[286px] m-0 text-[23px] font-bold leading-[28px]">{rupiah(total)}</p>
              </div>
            )}

            {cur.id === "qr" && (
              <div className="absolute inset-0 bg-white">
                <div className="absolute left-0 top-[44px] h-[26px] w-[13px] bg-[#E1303B] [clip-path:polygon(0_0,0_100%,100%_100%)]" />
                <div className="absolute left-[184px] top-[280px] h-10 w-14 bg-[#E1303B] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
                <b className="absolute left-2 top-1.5 text-[24px] font-bold italic leading-[30px] tracking-[-0.02em]">QRIS</b>
                <p className="absolute left-[72px] top-[7px] m-0 text-[11px] font-semibold leading-[14px]">
                  QR Code Standar
                  <br />
                  Pembayaran Nasional
                </p>
                <b className="absolute right-1.5 top-2 h-[26px] w-[34px] rounded bg-[#E1303B] text-center text-[10px] font-bold leading-[26px] text-white">GPN</b>
                <Image src="/images/app/simulasi-qr-qris.svg" alt="" width={212} height={212} className="absolute left-[14px] top-[46px]" />
                <Line top={264} size={23} lh={28} weight={700}>{rupiah(total)}</Line>
                <Line top={294} size={17} lh={20} weight={600} color={qrLeft < 60 ? "#E1303B" : undefined}>{timer}</Line>
              </div>
            )}

            {cur.id === "paid" && (
              <div className="absolute inset-0 bg-[#16A34A] text-white">
                <Check top={56} />
                <Line top={176} size={23} lh={28} weight={700}>Terima kasih!</Line>
                <Line top={224} size={23} lh={28} weight={700}>{rupiah(total)}</Line>
                <Line top={262} size={17} lh={20} weight={500}>diterima</Line>
              </div>
            )}

            {cur.id === "claim" && (
              <div className="absolute inset-0 bg-white">
                <Line top={8} size={23} lh={28} weight={700}>Dapatkan 1 stempel</Line>
                <Image src="/images/app/simulasi-qr-stempel.svg" alt="" width={200} height={200} className="absolute left-5 top-11" />
                <Line top={256} size={14} lh={17} weight={500} color="#6B6B6B">Scan pakai kamera HP</Line>
                <div className="absolute left-2 top-[296px] h-2 w-[224px] bg-[#E0E0E0]">
                  <div className="h-2 bg-[#16A34A] transition-[width] duration-1000 ease-linear" style={{ width: claimBar }} />
                </div>
              </div>
            )}

            {cur.id === "claimed" && (
              <div className="absolute inset-0 bg-[#16A34A] text-white">
                <Check top={66} />
                <Line top={186} size={23} lh={28} weight={700}>1 stempel</Line>
                <Line top={226} size={17} lh={20} weight={500}>diterima!</Line>
              </div>
            )}
          </div>
        </div>
        <span aria-hidden="true" className="absolute bottom-[11px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#3A342F]" />
      </div>

      <div role="group" aria-label="Pilih layar simulasi" className="flex max-w-[22rem] flex-wrap justify-center gap-2">
        {CHIPS.map((chip) => {
          const active = chip.step === group;
          return (
            <button
              key={chip.step}
              type="button"
              aria-pressed={active}
              onClick={() => setT(STEPS.find((s) => s.id === chip.step)!.from)}
              className={`h-10 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink-3"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Jeda simulasi" : "Putar simulasi"}
          className="h-10 min-w-11 rounded-full border border-line bg-white px-3.5 text-[13px] text-ink hover:border-ink-3"
        >
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        </button>
      </div>
    </div>
  );
}
