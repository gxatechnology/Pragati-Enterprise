import { Phone } from "lucide-react";
import { CLIENT_CONTACT } from "@/data/nav";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.359 2.453 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export function MobileStickyBar() {
  const whatsappDigits =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";
  const whatsappEnabled = whatsappDigits.length >= 10;
  const whatsappHref = whatsappEnabled
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        "Hello Pragati Enterprise, I would like to enquire about your services."
      )}`
    : undefined;

  return (
    <div
      role="region"
      aria-label="Quick mobile contact actions"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-6px_rgba(17,24,39,0.12)]"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CLIENT_CONTACT.phoneHref}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#39236C] px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#291851] active:scale-[0.99]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        {whatsappEnabled && whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D] active:scale-[0.99]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="WhatsApp enquiries will be enabled after owner number verification"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-900 opacity-75 cursor-not-allowed"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>WhatsApp</span>
          </button>
        )}
      </div>
    </div>
  );
}
