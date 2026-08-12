import type { Metadata } from "next";
import { getHome, getPestControl, getSite } from "@/lib/cms";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { PcHero } from "@/components/PcHero";
import { PcIntro } from "@/components/PcIntro";
import { PcPestGrid } from "@/components/PcPestGrid";
import { PcWhatToExpect } from "@/components/PcWhatToExpect";
import { PcProcess } from "@/components/PcProcess";
import { PcGuarantee } from "@/components/PcGuarantee";
import { PcFaq } from "@/components/PcFaq";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPestControl();
  return { title: seo.title, description: seo.description };
}

export default async function PestControlPage() {
  const [site, pc, home] = await Promise.all([getSite(), getPestControl(), getHome()]);

  return (
    <>
      <Header site={site} />
      <main className="flex-1">
        <PcHero content={pc.hero} />
        <PcIntro content={pc.intro} />
        <PcPestGrid pests={pc.pests} />
        <PcWhatToExpect content={pc.whatToExpect} />
        <PcProcess content={pc.process} />
        <PcGuarantee content={pc.guarantee} />
        <PcFaq content={pc.faq} />
        <PreFooterCTA content={home.preFooterCta} phone={site.phone} />
      </main>
      <Footer site={site} />
    </>
  );
}
