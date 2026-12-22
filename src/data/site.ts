export const SITE_CONFIG = {
  name: "Pragati Enterprise",
  legalName: "Pragati Enterprise",
  tagline: "Enterprise Surveillance, Networking, Access Control & Smart Automation",
  description:
    "Pragati Enterprise provides applied technology solutions including wired and wireless CCTV surveillance, controller-based Wi-Fi setups, NAS storage, biometric time attendance, EPABX intercoms, POS & inventory software, home automation, and office peripherals in Mumbai.",
  developerCredit: "GXA Technologies",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://www.pragatient.in",
  contact: {
    phoneDisplay: "+91 99674 35555",
    phoneRaw: "9967435555",
    phoneHref: "tel:+919967435555",
    email: "pratik@pragatient.in",
    emailHref: "mailto:pratik@pragatient.in",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "919967435555",
    address: {
      line1: "209, 2nd Floor, City Centre Mall",
      line2: "S.V. Road, Goregaon West",
      city: "Mumbai",
      postalCode: "400062",
      state: "Maharashtra",
      country: "India",
      full: "209, 2nd Floor, City Centre Mall, S.V. Road, Goregaon West, Mumbai – 400062",
    },
  },
  founder: {
    name: "Pratik Khandelwal",
    role: "Founder, Pragati Enterprise",
    education: "Bachelor's Degree in Information Technology (IT)",
    bio: [
      "Pratik Khandelwal, founder of Pragati Enterprise, is a young, dynamic leader and self-motivated achiever holding a bachelor's degree in Information Technology (IT).",
      "Deeply passionate about leveraging technology to its optimum potential, his habit of continuous experimentation and practical implementation keeps Pragati Enterprise focused on reliable, real-world deployments.",
      "Active with the Art of Living Foundation and a leader in the Volunteer for a Better India movement, he brings disciplined leadership, community credibility, and a strong commitment to giving back to society.",
    ],
  },
  vision: [
    "To pioneer in latest applied technology",
    "To ensure quality service to customers",
    "To grow holistically as an organization",
  ],
  vendors: [
    "CP PLUS",
    "D-Link",
    "EnGenius",
    "eSSL",
    "Cisco",
    "Alcatel-Lucent",
  ],
  testimonial: {
    organization: "Foresight Vision Care Company (Private) Limited",
    shortOrg: "Foresight Vision Care Co. Pvt. Ltd.",
    subject: "To Whomsoever it may certified",
    date: "11th August, 2014",
    signatory: "Authorized Signatory",
    quote:
      "We want you to know that we have installed a CCTV camera from Pragati Enterprises in all our stores & we are very pleased with the quality of service of your company provides. We sincerely appreciate your responsiveness and the way you conduct business. We have recommended your company to others because of our satisfaction with your service. We look forward to doing business with you for years to come.",
    image: "/assets/testimonials/foresight-vision-care-letter.webp",
    imageAlt:
      "Signed appreciation letter from Foresight Vision Care Company (Private) Limited dated 11th August, 2014 endorsing Pragati Enterprise CCTV installations across all stores",
  },
} as const;

export const HERO_SLIDES = [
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

export const WHY_CHOOSE_POINTS = [
  {
    title: "24 x 7 Applied Technology Focus",
    description:
      "Designed around continuous operation and cloud-connected accessibility so homes and organizations stay vigilant around the clock.",
  },
  {
    title: "Hassle-Free Operation & Installation",
    description:
      "Simple setup and intuitive day-to-day operation allow teams to focus on their core business without steep technical learning curves.",
  },
  {
    title: "Sourced from Trusted Global Vendors",
    description:
      "Hardware and networking systems are sourced from reliable industry manufacturers including CP PLUS, D-Link, EnGenius, eSSL, Cisco, and Alcatel-Lucent.",
  },
  {
    title: "End-to-End Infrastructure Coverage",
    description:
      "From CCTV surveillance and PoE Wi-Fi networks to biometric access, EPABX voice systems, POS billing, NAS storage, and office workstations.",
  },
] as const;

export const INDUSTRY_APPLICATIONS = [
  {
    sector: "Retail Stores & Multi-Branch Outlets",
    summary:
      "POS billing hardware, barcode inventory control, wide-angle or fisheye CCTV coverage, and multi-site remote monitoring.",
    relevantServices: [
      { label: "POS & Inventory Software", href: "/pos-machine-inventory-software/" },
      { label: "CCTV Surveillance", href: "/cctv-wired-wireless/" },
    ],
  },
  {
    sector: "Corporate Offices & SMEs",
    summary:
      "Controller-based PoE Wi-Fi with user bandwidth controls, PRI/Analog EPABX intercoms, centralized NAS storage, biometric attendance, and desktops/AIO workstations.",
    relevantServices: [
      { label: "Wi-Fi Setup", href: "/wi-fi-set-up/" },
      { label: "NAS Storage", href: "/nas-network-attached-storage/" },
      { label: "EPABX & Intercom", href: "/epabx-intercom-system/" },
    ],
  },
  {
    sector: "Hotels & Hospitality",
    summary:
      "High-concurrency seamless Wi-Fi across rooms and lobbies, intercom voice extensions, corridor dome cameras, and POS order customization.",
    relevantServices: [
      { label: "Wi-Fi Setup", href: "/wi-fi-set-up/" },
      { label: "EPABX & Intercom", href: "/epabx-intercom-system/" },
    ],
  },
  {
    sector: "Manufacturing, Warehouses & Parking",
    summary:
      "Long-range weatherproof bullet and IR night-vision perimeter cameras, work-order and BOM inventory tracking, and shift-based biometric punch logging.",
    relevantServices: [
      { label: "CCTV Surveillance", href: "/cctv-wired-wireless/" },
      { label: "Time Attendance", href: "/time-attendance/" },
    ],
  },
  {
    sector: "Residential & Smart Homes",
    summary:
      "Z-Wave wireless automation for lighting, HVAC, appliances, door/window sensors, and mobile CCTV viewing for family safety and energy efficiency.",
    relevantServices: [
      { label: "Home Automation", href: "/home-automation/" },
      { label: "CCTV Surveillance", href: "/cctv-wired-wireless/" },
    ],
  },
] as const;
