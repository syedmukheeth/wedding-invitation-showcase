import { Worlds } from "@/components/Worlds";
import { Faq, FinalCta, Footer, Hero, HowItWorks, Includes, Nav, Pricing } from "@/components/Sections";
import { brand, siteUrl } from "@/config/brand";
import { designs } from "@/content/designs";
import { faq } from "@/content/faq";
import { tiers } from "@/content/pricing";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#org`, name: brand.name, url: siteUrl, areaServed: "IN" },
    { "@type": "WebSite", "@id": `${siteUrl}/#site`, url: siteUrl, name: brand.name, publisher: { "@id": `${siteUrl}/#org` } },
    {
      "@type": "Service",
      name: "Wedding invitation websites",
      serviceType: "Wedding invitation website",
      provider: { "@id": `${siteUrl}/#org` },
      areaServed: { "@type": "Country", name: "India" },
      offers: tiers.map((t) => ({
        "@type": "Offer",
        name: t.name,
        priceCurrency: "INR",
        ...(t.from
          ? { priceSpecification: { "@type": "PriceSpecification", minPrice: Number(t.inr.replace(/\D/g, "")), priceCurrency: "INR" } }
          : { price: Number(t.inr.replace(/\D/g, "")) }),
      })),
    },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Nav />
      <main>
        <Hero />
        <Worlds designs={designs} />
        <HowItWorks />
        <Includes />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
