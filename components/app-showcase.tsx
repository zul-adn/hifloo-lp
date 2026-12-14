"use client";

import Image from "next/image";
import { useState } from "react";

import { APP_SCREENS } from "@/lib/content";

type Device = keyof typeof APP_SCREENS;

const TABS: { id: Device; label: string }[] = [
  { id: "phone", label: "Ponsel" },
  { id: "tablet", label: "Tablet" },
];

/** Galeri screenshot aplikasi kasir dengan pengalih Ponsel / Tablet. */
export default function AppShowcase() {
  const [device, setDevice] = useState<Device>("phone");
  const screens = APP_SCREENS[device];
  const phone = device === "phone";

  return (
    <>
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

      <ul
        key={device}
        className={`mt-10 grid gap-6 [animation:fade-in_.4s_ease_both] ${
          phone ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 sm:gap-7"
        }`}
      >
        {screens.map((s) => (
          <li key={s.src}>
            <figure>
              <Image
                src={s.src}
                alt={`hifloo POS di ${phone ? "ponsel" : "tablet"}: ${s.title}`}
                width={phone ? 540 : 1280}
                height={phone ? 960 : 800}
                sizes={phone ? "(min-width: 1024px) 270px, 45vw" : "(min-width: 640px) 560px, 90vw"}
                className={`lift w-full rounded-[20px] bg-line object-cover ${phone ? "aspect-[9/16]" : "aspect-[16/10]"}`}
              />
              <figcaption className="mt-3.5">
                <b className="block font-semibold text-ink">{s.title}</b>
                <span className="text-sm leading-normal text-ink-3">{s.text}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
