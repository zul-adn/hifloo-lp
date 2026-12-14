import DaftarDialog from "@/components/daftar-dialog";
import SignupDeeplink from "@/components/signup-deeplink";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  Apps,
  Faq,
  Features,
  FinalCta,
  Hero,
  MiniDisplaySection,
  Pricing,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <Features />
        <Apps />
        <MiniDisplaySection />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <SignupDeeplink />
      <DaftarDialog />
    </>
  );
}
