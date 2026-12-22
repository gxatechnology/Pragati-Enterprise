export interface NavServiceItem {
  slug: string;
  href: string;
  title: string;
  shortSummary: string;
}

export const NAV_SERVICES: NavServiceItem[] = [
  {
    slug: "cctv-wired-wireless",
    href: "/cctv-wired-wireless/",
    title: "CCTV – Wired & Wireless",
    shortSummary:
      "IP and analog surveillance cameras paired with DVR and NVR storage for continuous monitoring from anywhere.",
  },
  {
    slug: "pos-machine-inventory-software",
    href: "/pos-machine-inventory-software/",
    title: "POS Machine & Inventory Software",
    shortSummary:
      "Customized Point-of-Sale billing hardware, barcode scanners, and inventory software for retail, hospitality, and manufacturing.",
  },
  {
    slug: "epabx-intercom-system",
    href: "/epabx-intercom-system/",
    title: "EPABX & Intercom System",
    shortSummary:
      "PRI and Analog EPABX voice switching and internal intercom systems supporting multi-party call control and conferencing.",
  },
  {
    slug: "time-attendance",
    href: "/time-attendance/",
    title: "Time Attendance",
    shortSummary:
      "Biometric fingerprint, RFID card, retina iris, and PIN time-attendance and access control systems for workforce tracking.",
  },
  {
    slug: "home-automation",
    href: "/home-automation/",
    title: "Home Automation",
    shortSummary:
      "Centralized smart home automation powered by reliable Z-Wave wireless technology for lighting, HVAC, security, and energy management.",
  },
  {
    slug: "wi-fi-set-up",
    href: "/wi-fi-set-up/",
    title: "Wi-Fi Set up",
    shortSummary:
      "Controller-based enterprise Wi-Fi and PoE Access Point networks engineered for high concurrent users and seamless area coverage.",
  },
  {
    slug: "nas-network-attached-storage",
    href: "/nas-network-attached-storage/",
    title: "NAS (Network Attached Storage)",
    shortSummary:
      "Centralized network storage with Surveillance Hard Disks (S-HDD), role-based access permissions, and continuous data mirroring.",
  },
  {
    slug: "office-peripheral",
    href: "/office-peripheral/",
    title: "Office Peripheral",
    shortSummary:
      "Business Desktops, All-in-One (AIO) workstations, and workplace peripherals including high-speed document scanners.",
  },
];

export const CLIENT_CONTACT = {
  phoneDisplay: "+91 99674 35555",
  phoneHref: "tel:+919967435555",
  whatsappHref: "https://wa.me/919967435555",
  email: "pratik@pragatient.in",
  emailHref: "mailto:pratik@pragatient.in",
};

export const HERO_CAROUSEL_SLIDES = [
  {
    id: "surveillance",
    tabLabel: "Surveillance",
    eyebrow: "Surveillance Systems",
    headline: "Watch your home and office from anywhere",
    subcopy:
      "Wired and wireless IP & analog CCTV systems paired with DVR/NVR recording and remote viewing over the internet.",
    image: "/assets/banners/surveillance-systems-banner.webp",
    imageAlt:
      "Pan-tilt indoor IP surveillance cameras with infrared night vision LEDs",
    href: "/cctv-wired-wireless/",
    ctaLabel: "Explore CCTV Solutions",
  },
  {
    id: "storage",
    tabLabel: "NAS & Storage",
    eyebrow: "Networking & Storage Solutions",
    headline: "Centralized NAS & NVR storage over your network",
    subcopy:
      "Multi-office shared storage with Surveillance Hard Disks (S-HDD), role-based permissions, and continuous data mirroring.",
    image: "/assets/banners/networking-storage-banner.webp",
    imageAlt:
      "Structured coaxial and network Patch cables connected to enterprise storage and surveillance hardware",
    href: "/nas-network-attached-storage/",
    ctaLabel: "Explore NAS Storage",
  },
  {
    id: "attendance",
    tabLabel: "Attendance",
    eyebrow: "Time Attendance & Access Control",
    headline: "Accurate workforce in-and-out verification",
    subcopy:
      "Biometric fingerprint, RFID card, retina iris, and passcode attendance systems built for transparent shift tracking.",
    image: "/assets/banners/time-attendance-banner.webp",
    imageAlt:
      "Employee placing finger on a keypad biometric fingerprint access control terminal",
    href: "/time-attendance/",
    ctaLabel: "Explore Time Attendance",
  },
  {
    id: "automation",
    tabLabel: "Automation",
    eyebrow: "Home Automation",
    headline: "Manage your home from your mobile device",
    subcopy:
      "Centralized Z-Wave wireless control for lighting, HVAC, appliances, security locks, and real-time energy monitoring.",
    image: "/assets/banners/home-automation-banner.webp",
    imageAlt:
      "Smart connected residence symbolizing mobile home automation and security control",
    href: "/home-automation/",
    ctaLabel: "Explore Home Automation",
  },
] as const;
