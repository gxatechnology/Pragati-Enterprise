import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("office-peripheral")!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  ogImage: service.heroImage,
});

export default function OfficePeripheralPage() {
  return <ServicePageTemplate service={service} />;
}
