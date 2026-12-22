"use client";

import dynamic from "next/dynamic";

const EnquiryFormInner = dynamic(
  () => import("@/components/EnquiryForm").then((mod) => mod.EnquiryForm),
  {
    ssr: true,
  }
);

export function LazyEnquiryForm({
  defaultService = "",
  compact = false,
}: {
  defaultService?: string;
  compact?: boolean;
}) {
  return <EnquiryFormInner defaultService={defaultService} compact={compact} />;
}
