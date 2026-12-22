import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("time-attendance")!;

export const metadata = buildPageMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  ogImage: service.heroImage,
});

export default function TimeAttendancePage() {
  return <ServicePageTemplate service={service} />;
}
