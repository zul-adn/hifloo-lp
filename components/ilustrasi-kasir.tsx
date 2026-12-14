import { readFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Ilustrasi meja kasir: Mini Display (3,2 in) menghadap pembeli, tablet hifloo POS
 * dan kasir di belakangnya. SVG ditanam langsung (bukan <img>) supaya teks layar
 * memakai font halaman (Inter/Poppins) dan animasi CSS-nya jalan. Kelas, id, dan
 * nama keyframes diawali "il-" agar tidak bentrok dengan gaya halaman.
 * Sumber: canvas "Landing page Hifloo" artboard Ilustrasi, 14 Des 2026.
 */
const SVG = readFileSync(join(process.cwd(), "components/ilustrasi-kasir.svg"), "utf8");

export default function IlustrasiKasir({ className = "" }: { className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: SVG }} />;
}
