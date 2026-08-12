import { getHome, getSite } from "@/lib/cms";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FindBranchSection } from "@/components/FindBranchSection";
import { PromoSection } from "@/components/PromoSection";
import { AccountSection } from "@/components/AccountSection";
import { ServicesIntro } from "@/components/ServicesIntro";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { PestLibrarySection } from "@/components/PestLibrarySection";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { Footer } from "@/components/Footer";

export default async function Home() {
  const [site, home] = await Promise.all([getSite(), getHome()]);

  return (
    <>
      <Header site={site} />
      <main className="flex-1">
        <HeroSection hero={home.hero} phone={site.phone} />
        <FindBranchSection content={home.findBranch} phone={site.phone} />
        <PromoSection content={home.promo} />
        <AccountSection content={home.account} />
        <ServicesIntro content={home.servicesIntro} />
        <ServicesCarousel services={home.services} />
        <GuaranteeSection content={home.guarantee} />
        <ReviewsSection content={home.reviews} />
        <PestLibrarySection content={home.pestLibrary} />
        <PreFooterCTA content={home.preFooterCta} phone={site.phone} />
      </main>
      <Footer site={site} />
    </>
  );
}
