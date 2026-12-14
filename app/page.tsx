import DaftarDialog from "@/components/daftar-dialog";
import SignupDeeplink from "@/components/signup-deeplink";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  Apps,
  Audiences,
  Faq,
  Features,
  FinalCta,
  Hero,
  Highlights,
  MiniDisplaySection,
  Pricing,
  Steps,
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
        <Highlights />
        <Audiences />
        <Steps />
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
