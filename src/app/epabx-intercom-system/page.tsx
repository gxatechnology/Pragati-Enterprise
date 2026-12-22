import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("epabx-intercom-system")!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  ogImage: service.heroImage,
});

export default function EpabxPage() {
  return <ServicePageTemplate service={service} />;
}
