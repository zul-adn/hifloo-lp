"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { APP_SCREENS } from "@/lib/content";

type Device = keyof typeof APP_SCREENS;

const TABS: { id: Device; label: string }[] = [
  { id: "phone", label: "Ponsel" },
  { id: "tablet", label: "Tablet" },
];

/** Judul section + pengalih Ponsel / Tablet + galeri screenshot aplikasi kasir. */
export default function AppShowcase({ heading }: { heading: ReactNode }) {
  const [device, setDevice] = useState<Device>("phone");
  const screens = APP_SCREENS[device];
  const phone = device === "phone";

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[620px]">{heading}</div>
        <div role="group" aria-label="Pilih perangkat" className="flex gap-2">
          {TABS.map((tab) => {
            const active = tab.id === device;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDevice(tab.id)}
                className={`h-11 rounded-full border px-5 text-sm font-medium transition-colors ${
                  active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink-3"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Di ponsel, screenshot ponsel digeser ke samping seperti di canvas versi ponsel. */}
      <ul
        key={device}
        className={`mt-6 [animation:fade-in_.4s_ease_both] sm:mt-12 ${
          phone
            ? "-mx-5 flex snap-x gap-3.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0"
            : "grid gap-6 sm:grid-cols-2 sm:gap-7"
        }`}
      >
        {screens.map((s) => (
          <li key={s.src} className={phone ? "w-[220px] shrink-0 snap-start sm:w-auto" : undefined}>
            <figure>
              <Image
                src={s.src}
                alt={`Layar ${s.title.toLowerCase()} hifloo POS di ${phone ? "ponsel" : "tablet"}`}
                width={phone ? 540 : 1280}
                height={phone ? 960 : 800}
                sizes={phone ? "(min-width: 640px) 280px, 220px" : "(min-width: 640px) 590px, 90vw"}
                className={`w-full rounded-2xl bg-line object-cover sm:rounded-[20px] ${phone ? "aspect-[9/16]" : "aspect-[16/10]"}`}
              />
              <figcaption className="mt-2.5 sm:mt-3.5">
                <b className="block text-[15px] font-semibold text-ink sm:text-base">{s.title}</b>
                <span className="hidden text-sm leading-normal text-ink-3 sm:inline">{s.text}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {phone && <p className="mt-3.5 text-[13px] text-[#8A817A] sm:hidden">Geser untuk melihat layar lain</p>}
    </>
  );
}
