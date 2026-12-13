import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/siteConfig";
import { getServices } from "@/lib/getServices";

export const metadata = {
  title: "Services",
  description: `Explore ${siteConfig.name}'s services: wedding, pre-wedding, car delivery, Vastu Shanti, model shoot, birthday and baby shower photography.`,
};

export const revalidate = 60;

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div>
      <div className="pt-32 pb-16 container-px">
        <SectionHeading
          eyebrow="What We Offer"
          title="Our Services"
          description="Every package is tailored — from intimate weddings to car deliveries, model shoots, birthdays and baby showers. Tap View to watch reels."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
      <CTASection />
    </div>
  );
}
