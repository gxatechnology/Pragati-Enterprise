"use client";

import dynamic from "next/dynamic";

const EnquiryFormInner = dynamic(
  () => import("@/components/EnquiryForm").then((mod) => mod.EnquiryForm),
  {
    ssr: true,
  }
);

export function LazyEnquiryForm({
  defaultCategory = "",
  defaultProduct = "",
  compact = false,
}: {
  defaultCategory?: string;
  defaultProduct?: string;
  compact?: boolean;
}) {
  return (
    <EnquiryFormInner
      defaultCategory={defaultCategory}
      defaultProduct={defaultProduct}
      compact={compact}
    />
  );
}
