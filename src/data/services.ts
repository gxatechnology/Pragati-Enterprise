export interface ServiceProductItem {
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  specs?: string[];
}

export interface ServiceDefinition {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: "Security & Access" | "Networking & Storage" | "Retail & Office Systems" | "Smart Living";
  shortSummary: string;
  cardImage: string;
  cardImageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  introParagraphs: string[];
  highlights: string[];
  benefits: string[];
  applications: string[];
  products: ServiceProductItem[];
  technicalProtocols?: {
    title: string;
    description: string;
  }[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "cctv-wired-wireless",
    href: "/cctv-wired-wireless/",
    title: "CCTV – Wired & Wireless",
    shortTitle: "CCTV Surveillance",
    category: "Security & Access",
    shortSummary:
      "IP and analog surveillance cameras paired with DVR and NVR storage for continuous monitoring from anywhere.",
    cardImage: "/assets/services/service-cctv.webp",
    cardImageAlt: "Wired and wireless dome and bullet CCTV surveillance cameras",
    heroImage: "/assets/banners/surveillance-systems-banner.webp",
    heroImageAlt: "Array of indoor pan-tilt CCTV cameras with infrared night vision",
    introParagraphs: [
      "CCTV stands for Closed Circuit Television, engineered for continuous, dependable visual surveillance across commercial, industrial, and residential properties.",
      "Modern CCTV architectures combine Digital Video Recorders (DVRs) for analog camera feeds with decentralized IP-based cameras featuring high-megapixel sensors that record directly to Network Video Recorders (NVRs) or Network Attached Storage (NAS), enabling secure viewing from anywhere over the internet.",
      "Every camera installation is built with quality cabling and connectors and supported by responsive after-sales service.",
    ],
    highlights: [
      "Wired analog (DVR) and decentralized IP (NVR / NAS) architectures",
      "Remote live viewing and event playback via internet access",
      "Dedicated Surveillance Hard Disk (S-HDD) continuous recording",
      "Indoor, weatherproof outdoor, PTZ tracking, 360° fisheye, and IR night vision",
    ],
    benefits: [
      "Watch your home or office from any part of the world at any time",
      "Eliminate blind spots in open spaces using 180° and 360° panoramic lenses",
      "Maintain sharp visual clarity in low-light and zero-light zones via IR optics",
      "Automated motion, sound, and heat-signature tracking with PTZ units",
    ],
    applications: [
      "Retail stores and multi-branch chains",
      "Corporate offices and building lobbies",
      "Airports, shopping malls, and parking lots",
      "Buses, trains, tunnels, and exterior perimeters",
    ],
    products: [
      {
        name: "DVR (Digital Video Recorder)",
        description:
          "Monitors, manages, and stores analog CCTV camera feeds onto an internal Surveillance Hard Disk (S-HDD), supporting both local wired display and remote internet viewing.",
        image: "/assets/products/cctv-dvr.webp",
        imageAlt: "Digital Video Recorder (DVR) unit for analog CCTV surveillance storage",
        specs: ["Analog camera compatibility", "Internal Surveillance HDD (S-HDD)", "Local wired & internet remote view"],
      },
      {
        name: "NVR (Network Video Recorder)",
        description:
          "Monitors, manages, and stores IP-based CCTV recordings onto an internal Surveillance Hard Disk (S-HDD) for scalable networked surveillance.",
        image: "/assets/products/cctv-nvr.webp",
        imageAlt: "Network Video Recorder (NVR) appliance for IP-based CCTV cameras",
        specs: ["IP camera network recording", "Internal Surveillance HDD (S-HDD)", "Centralized stream management"],
      },
      {
        name: "Dome Camera",
        description:
          "Designed for wide-angle, short-range indoor surveillance with easy ceiling mounting in offices, corridors, buses, trains, and tunnels. Built for indoor environments (not fully weatherproof).",
        image: "/assets/products/cctv-dome-camera.webp",
        imageAlt: "Ceiling-mount indoor Dome CCTV security camera",
        specs: ["Wide-angle, short-range lens", "Ceiling-mountable form factor", "Indoor deployment"],
      },
      {
        name: "Bullet Camera",
        description:
          "Weatherproof surveillance cameras designed for exterior wall installation with extended long-range viewing distances such as 20m, 30m, up to 100m.",
        image: "/assets/products/cctv-bullet-camera.webp",
        imageAlt: "Weatherproof exterior Bullet CCTV camera with sunshield",
        specs: ["Weatherproof housing", "Exterior wall mounting", "Long-range coverage (20m–100m)"],
      },
      {
        name: "PTZ Camera (Pan, Tilt & Zoom)",
        description:
          "High-sensitivity surveillance cameras that detect motion, sound, and heat-signature changes—automatically focusing, tracking activity across the monitored zone, and alerting human monitors.",
        image: "/assets/products/cctv-ptz-camera.webp",
        imageAlt: "Motorized Pan-Tilt-Zoom (PTZ) surveillance camera",
        specs: ["Pan, tilt & optical zoom", "Motion, sound & heat-signature triggers", "Automated tracking & operator alerts"],
      },
      {
        name: "Fish Eye Camera",
        description:
          "Delivers a 180° panoramic view (wall mount) or 360° surround view (ceiling, floor, or table mount) without blind spots—providing up to an 8x wider field of view than a standard VGA camera and reducing multi-camera count.",
        image: "/assets/products/cctv-fisheye-camera.webp",
        imageAlt: "360-degree panoramic Fish Eye CCTV dome camera",
        specs: ["180° wall / 360° ceiling panoramic view", "8x wider FOV than standard VGA", "Zero blind-spot open-area coverage"],
      },
      {
        name: "IR (Infrared) Night Vision Camera",
        description:
          "Purpose-built infrared cameras engineered specifically for night vision—delivering clear, sharp, and reliable movement capture even in complete darkness.",
        specs: ["Dedicated infrared night vision", "Clear capture in darkness", "24 x 7 day-night reliability"],
      },
    ],
    relatedSlugs: ["nas-network-attached-storage", "time-attendance", "wi-fi-set-up"],
    seoTitle: "CCTV Wired & Wireless Surveillance Systems (DVR, NVR, IP Cameras) | Pragati Enterprise",
    seoDescription:
      "Wired and wireless CCTV surveillance solutions in Mumbai from Pragati Enterprise: DVR, NVR, Dome, Bullet, PTZ, Fish Eye, and IR night-vision cameras with remote viewing.",
  },
  {
    slug: "pos-machine-inventory-software",
    href: "/pos-machine-inventory-software/",
    title: "POS Machine & Inventory Software",
    shortTitle: "POS & Inventory Control",
    category: "Retail & Office Systems",
    shortSummary:
      "Customized Point-of-Sale billing hardware, barcode scanners, and inventory software for retail, hospitality, and manufacturing.",
    cardImage: "/assets/services/service-pos-inventory.webp",
    cardImageAlt: "Point-of-sale touchscreen terminal, cash drawer, and barcode scanner",
    heroImage: "/assets/services/service-pos-inventory.webp",
    heroImageAlt: "Point-of-Sale cash register, receipt printer, and barcode scanner hardware",
    introParagraphs: [
      "Point-of-Sale (POS) is where every retail transaction is completed—calculating amounts owed, processing customer payments, and issuing accurate receipts.",
      "Pragati Enterprise supplies customized POS hardware and software tailored to your industry workflow, integrating weighing scales, barcode scanners, electronic and manual cash registers, EFTPOS terminals, and touchscreen terminals.",
      "Paired with computer-based Inventory Management Software, businesses gain clear visibility across stock levels, orders, sales, deliveries, and manufacturing production documentation.",
    ],
    highlights: [
      "Customized POS terminals, touchscreens, and EFTPOS integrations",
      "Barcode scanning, weighing scales, and cash register peripherals",
      "Real-time tracking of stock levels, orders, sales, and deliveries",
      "Manufacturing support for work orders and Bills of Materials (BOM)",
    ],
    benefits: [
      "Faster, accurate billing at retail checkout counters",
      "Custom order and item workflows for restaurants, bars, and specialty stores",
      "Unified stock visibility reducing shrinkage and out-of-stock events",
      "Integrated barcode labeling and production tracking",
    ],
    applications: [
      "Grocery and confectionery retail (with integrated weighing scales)",
      "Restaurants, cafes, and bars (custom item & modifier billing)",
      "Multi-counter retail stores and supermarkets",
      "Manufacturing units managing work orders and bills of materials",
    ],
    products: [
      {
        name: "Point-of-Sale (POS) Hardware & Billing",
        description:
          "Complete checkout stations combining touchscreen terminals, electronic or manual cash registers, EFTPOS card terminals, weighing scales, receipt printers, and custom retail/hospitality software.",
        image: "/assets/products/pos-terminal.webp",
        imageAlt: "Retail Point-of-Sale (POS) billing terminal and receipt hardware",
        specs: ["Touchscreen & cash register options", "Scale & EFTPOS integration", "Industry-specific billing software"],
      },
      {
        name: "Inventory Management & Barcode Software",
        description:
          "Computer-based inventory control platform tracking stock levels, purchase orders, sales, and deliveries, as well as manufacturing work orders, bills of materials (BOM), and production documents.",
        image: "/assets/products/inventory-barcode-system.webp",
        imageAlt: "Handheld barcode scanner reading product barcode for inventory management",
        specs: ["Stock, order & delivery tracking", "Barcode scanning workflow", "Work order & BOM support"],
      },
    ],
    relatedSlugs: ["office-peripheral", "nas-network-attached-storage", "cctv-wired-wireless"],
    seoTitle: "POS Machine & Barcode Inventory Management Software | Pragati Enterprise",
    seoDescription:
      "Point-of-Sale (POS) billing terminals, barcode scanners, cash registers, and inventory management software for retail, hospitality, and manufacturing.",
  },
  {
    slug: "epabx-intercom-system",
    href: "/epabx-intercom-system/",
    title: "EPABX & Intercom System",
    shortTitle: "EPABX & Intercom",
    category: "Retail & Office Systems",
    shortSummary:
      "PRI and Analog EPABX voice switching and internal intercom systems supporting multi-party call control and conferencing.",
    cardImage: "/assets/services/service-epabx.webp",
    cardImageAlt: "EPABX exchange control unit with multi-line office desk console telephone",
    heroImage: "/assets/services/service-epabx.webp",
    heroImageAlt: "Enterprise EPABX voice switching cabinet and operator console phone",
    introParagraphs: [
      "An EPABX (Electronic Private Automatic Branch Exchange) system manages multiple simultaneous incoming and outgoing voice calls across an organization while enabling internal and external conference calling.",
      "Available in both digital PRI and Analog line architectures, EPABX systems keep internal teams connected seamlessly and project a unified, professional business telephone presence.",
      "Intercom integration enables free internal calling across the same office or building network along with multi-party call conferencing.",
    ],
    highlights: [
      "Simultaneous handling of multiple incoming and outgoing voice lines",
      "Digital PRI trunk lines (1:100 ratio — 100 extensions on one number)",
      "Analog line configurations (1:1 line ratio)",
      "Standard modular port formats including 3:8, 4:12, 4:16, and scalable units",
    ],
    benefits: [
      "Zero internal call charges across intercom extensions on the same network",
      "Built-in internal and external office voice conferencing",
      "Clean extension routing under a single primary business number with PRI",
      "Scalable line capacity tailored to small offices through larger teams",
    ],
    applications: [
      "Corporate offices and SMEs",
      "Hotels and serviced apartments",
      "Clinics, diagnostic centers, and retail back-offices",
      "Multi-department workspaces requiring internal call routing",
    ],
    products: [
      {
        name: "EPABX Voice Switching & Intercom Units",
        description:
          "Modular PRI (1:100 digital extensions) and Analog (1:1) EPABX hardware in standard formats such as 3:8, 4:12, and 4:16, supporting internal intercom calling and office call conferencing.",
        image: "/assets/products/epabx-system-unit.webp",
        imageAlt: "Business EPABX intercom desk phone and call control hardware",
        specs: ["PRI (1:100) & Analog (1:1) lines", "3:8, 4:12, 4:16 standard formats", "Internal & external conferencing"],
      },
    ],
    relatedSlugs: ["wi-fi-set-up", "time-attendance", "office-peripheral"],
    seoTitle: "EPABX & Intercom Phone Systems (PRI & Analog) | Pragati Enterprise",
    seoDescription:
      "Business EPABX and intercom voice systems in Mumbai: PRI (1:100) and Analog (3:8, 4:12, 4:16) extensions with internal calling and office conferencing.",
  },
  {
    slug: "time-attendance",
    href: "/time-attendance/",
    title: "Time Attendance",
    shortTitle: "Time Attendance",
    category: "Security & Access",
    shortSummary:
      "Biometric fingerprint, RFID card, retina iris, and PIN time-attendance and access control systems for workforce tracking.",
    cardImage: "/assets/services/service-time-attendance.webp",
    cardImageAlt: "Biometric fingerprint time attendance and access control terminal",
    heroImage: "/assets/banners/time-attendance-banner.webp",
    heroImageAlt: "Employee authenticating on a biometric fingerprint access control terminal",
    introParagraphs: [
      "Time Attendance systems accurately calculate employee working hours through structured in-and-out punch records.",
      "Staff can verify their presence using biometric fingerprint scanning, RFID proximity cards, eye/retina iris recognition, or secure PIN entry directly on the terminal.",
      "Organizations of all sizes deploy these systems not only to record shift start and stop times and department assignments, but also to track meals, breaks, work types, and production output.",
    ],
    highlights: [
      "Multi-modal verification: Biometric fingerprint, RFID card, Eye iris & PIN code",
      "Automated in-and-out punch logging and working-hour calculation",
      "Department-level attendance tracking and break/meal logging",
      "Supports job-type and unit-production tracking workflows",
    ],
    benefits: [
      "Eliminate buddy-punching and manual register errors",
      "Consistent payroll-ready attendance logs across shifts and departments",
      "Combined physical door access control and time-keeping",
      "Fast, intuitive terminal operation for daily staff check-in",
    ],
    applications: [
      "Corporate offices and IT teams",
      "Retail stores and multi-shift outlets",
      "Manufacturing floors and workshops",
      "Warehouses, clinics, and educational institutions",
    ],
    products: [
      {
        name: "Biometric, RFID & Retina Access Control Terminals",
        description:
          "Standalone and networked attendance terminals combining fingerprint sensors, RFID card readers, eye/retina iris options, and keypad passcodes for employee in/out punches and door access control.",
        image: "/assets/services/service-time-attendance.webp",
        imageAlt: "Biometric fingerprint and keypad time attendance machine with LCD screen",
        specs: ["Fingerprint, RFID, Retina & PIN", "Department & shift tracking", "Meals, breaks & output logging"],
      },
    ],
    relatedSlugs: ["cctv-wired-wireless", "nas-network-attached-storage", "epabx-intercom-system"],
    seoTitle: "Biometric Time Attendance & Access Control Systems | Pragati Enterprise",
    seoDescription:
      "Biometric fingerprint, RFID card, eye iris, and PIN time-attendance and access control machines for accurate employee in-and-out tracking in Mumbai.",
  },
  {
    slug: "home-automation",
    href: "/home-automation/",
    title: "Home Automation",
    shortTitle: "Home Automation",
    category: "Smart Living",
    shortSummary:
      "Centralized smart home automation powered by reliable Z-Wave wireless technology for lighting, HVAC, security, and energy management.",
    cardImage: "/assets/services/service-home-automation.webp",
    cardImageAlt: "Mobile app interface controlling home automation lighting, security, and climate",
    heroImage: "/assets/banners/home-automation-banner.webp",
    heroImageAlt: "Connected smart home automation managed remotely from mobile",
    introParagraphs: [
      "Home automation brings centralized control of lighting, HVAC (heating, ventilation, and air conditioning), household appliances, and door/gate security locks—delivering greater convenience, comfort, energy efficiency, and family safety.",
      "Imagine returning home after a long day to welcoming lights, your preferred ambiance, and automated comfort without touching a switch—while knowing your loved ones and energy consumption are monitored effortlessly when you step out.",
      "Pragati Enterprise focuses on proven wireless Z-Wave automation—delivering simplicity, reliability, security, and long-term value for both new and existing residences.",
    ],
    highlights: [
      "Control indoor and outdoor lighting (on/off and intensity dimming)",
      "Operate electronic home appliances remotely from mobile",
      "Monitor room climate (temperature & humidity), doors, windows, and human presence",
      "Integrate surveillance cameras and track whole-home or per-load energy usage",
    ],
    benefits: [
      "Low-power RF Z-Wave communication avoids Wi-Fi congestion and interference",
      "Automate scenes and schedules using sensor and energy feedback",
      "Works smoothly in both new constructions and existing homes",
      "Built on four core pillars: Simplicity, Reliability, Security, and Value",
    ],
    applications: [
      "Apartments, villas, and independent residences",
      "Executive cabins and small offices",
      "Energy-conscious households monitoring individual appliance loads",
      "Remote second-home security and climate monitoring",
    ],
    products: [
      {
        name: "Z-Wave Smart Home & Office Control Ecosystem",
        description:
          "Low-power radio-frequency wireless automation linking lighting, climate sensors, appliances, door/window security, and cameras into unified mobile control.",
        image: "/assets/products/home-automation-smart-control.webp",
        imageAlt: "Z-Wave smart home automation connecting lighting, climate, locks, and mobile control",
        specs: ["Low-power RF Z-Wave protocol", "70%+ global smart home adoption", "Lighting, HVAC, locks & energy telemetry"],
      },
    ],
    technicalProtocols: [
      {
        title: "Z-Wave (Recommended Wireless Standard)",
        description:
          "Used in more than 70% of home automation installations worldwide. Operates on a dedicated low-power radio frequency below Wi-Fi to minimize interference, maximize energy efficiency, and deliver dependable, affordable availability in India.",
      },
      {
        title: "X10, C-Bus & Universal Powerline Bus",
        description:
          "Powerline communication protocols that signal over existing electrical wiring. X10 is known for low cost and wide legacy installations, though wireless mesh protocols offer superior modern flexibility.",
      },
      {
        title: "KNX",
        description:
          "A standardized wired network protocol for large intelligent buildings. Highly capable for full commercial building automation, though complex and costly for single residences.",
      },
      {
        title: "INSTEON",
        description:
          "Dual powerline and RF protocol primarily distributed in North America, Australia, and parts of Europe, making it unavailable locally in India.",
      },
    ],
    relatedSlugs: ["cctv-wired-wireless", "wi-fi-set-up", "time-attendance"],
    seoTitle: "Z-Wave Home Automation & Smart Home Control | Pragati Enterprise",
    seoDescription:
      "Manage lighting, HVAC, appliances, door security, and energy usage from mobile with Z-Wave home automation solutions by Pragati Enterprise.",
  },
  {
    slug: "wi-fi-set-up",
    href: "/wi-fi-set-up/",
    title: "Wi-Fi Set up",
    shortTitle: "Wi-Fi Setup",
    category: "Networking & Storage",
    shortSummary:
      "Controller-based enterprise Wi-Fi and PoE Access Point networks engineered for high concurrent users and seamless area coverage.",
    cardImage: "/assets/services/service-wifi.webp",
    cardImageAlt: "Enterprise dual-antenna wireless router for high-coverage Wi-Fi setup",
    heroImage: "/assets/products/wifi-enterprise-network.webp",
    heroImageAlt: "Enterprise wireless network deployment across multi-zone business premises",
    introParagraphs: [
      "Pragati Enterprise designs and deploys high-density Wi-Fi networks built for large organizations requiring seamless area coverage and reliable performance across high numbers of concurrent users.",
      "Every deployment is architected from the core outward—starting with an enterprise router, structured switching, and strategically placed Access Points—taking both concurrent user load and floor-plan coverage into account.",
      "With controller-based Wi-Fi management, administrators can govern usage per user across time limits, data quotas, and bandwidth speed—trusted across hotels, corporate offices, and SMEs.",
    ],
    highlights: [
      "Designed for high concurrent user capacity and seamless multi-zone coverage",
      "Structured topology: Enterprise Router → Managed Switch → Access Points",
      "PoE (Power over Ethernet) Access Points for cleaner cabling and reliable power",
      "Controller-based per-user management by time, data volume, and speed",
    ],
    benefits: [
      "Eliminate dead zones across multi-room offices and hotel floors",
      "Fair bandwidth allocation and guest/staff policy control per user",
      "Simplified ceiling/wall Access Point placement via Power over Ethernet (PoE)",
      "Proven deployments across hotels, corporates, and SME environments",
    ],
    applications: [
      "Hotels, resorts, and guest lounges",
      "Corporate offices and co-working floors",
      "Small and Medium Enterprises (SMEs)",
      "Multi-storey commercial spaces and retail showrooms",
    ],
    products: [
      {
        name: "Enterprise Wi-Fi Architecture & Controller Management",
        description:
          "End-to-end wireless network design integrating routers, switches, and controller policies to regulate per-user time, data, and speed across dense user environments.",
        image: "/assets/products/wifi-enterprise-network.webp",
        imageAlt: "High-coverage enterprise wireless network infrastructure",
        specs: ["High concurrent-user capacity", "Per-user time, data & speed control", "Hotels, corporates & SME proven"],
      },
      {
        name: "PoE (Power over Ethernet) Access Points",
        description:
          "Enterprise wireless Access Points extending coverage from a central router or switch over PoE cabling for clean installation and sustained throughput.",
        image: "/assets/products/wifi-poe-access-point.webp",
        imageAlt: "PoE wireless Access Point for commercial Wi-Fi coverage extension",
        specs: ["Power over Ethernet (PoE)", "Seamless multi-AP coverage", "Central switch connectivity"],
      },
    ],
    relatedSlugs: ["nas-network-attached-storage", "epabx-intercom-system", "cctv-wired-wireless"],
    seoTitle: "Controller-Based Enterprise Wi-Fi & PoE Access Point Setup | Pragati Enterprise",
    seoDescription:
      "Seamless enterprise Wi-Fi setup and PoE Access Points for hotels, corporates, and SMEs with per-user time, data, and speed control.",
  },
  {
    slug: "nas-network-attached-storage",
    href: "/nas-network-attached-storage/",
    title: "NAS (Network Attached Storage)",
    shortTitle: "NAS Storage",
    category: "Networking & Storage",
    shortSummary:
      "Centralized network storage with Surveillance Hard Disks (S-HDD), role-based access permissions, and continuous data mirroring.",
    cardImage: "/assets/services/service-nas.webp",
    cardImageAlt: "Multi-bay Western Digital Network Attached Storage (NAS) unit",
    heroImage: "/assets/banners/networking-storage-banner.webp",
    heroImageAlt: "Enterprise network cables connected to central NAS and NVR storage hardware",
    introParagraphs: [
      "Network Attached Storage (NAS) enables organizations to store business data centrally at a single secure location accessible to multiple offices and authorized employees.",
      "Engineered with dedicated Surveillance Hard Disks (S-HDD) for continuous 24 x 7 reliability, NAS systems support custom user roles and permission models tailored to your organizational structure.",
      "Through continuous data mirroring, NAS provides built-in data redundancy to protect critical company files and IP surveillance archives against single-drive failures.",
    ],
    highlights: [
      "Centralized single-location data storage for multiple offices and teams",
      "Built with Surveillance Hard Disks (S-HDD) for sustained operation",
      "Configurable user roles and access models per department or request",
      "Continuous data mirroring for automated redundancy and fault tolerance",
    ],
    benefits: [
      "Eliminate scattered files across disconnected employee PCs",
      "Enforce clear access boundaries with role-based permissions",
      "Protect business continuity with mirrored drive redundancy",
      "Integrates seamlessly as direct storage for decentralized IP CCTV cameras",
    ],
    applications: [
      "Multi-office businesses requiring shared central file access",
      "Organizations archiving high-megapixel IP CCTV footage",
      "Accounting, design, and operations teams needing controlled file sharing",
      "SMEs building private on-premise network backup infrastructure",
    ],
    products: [
      {
        name: "Multi-Bay Enterprise NAS Storage Systems",
        description:
          "Centralized network storage appliances equipped with S-HDD drives, role-based access control, and continuous mirroring redundancy for office files and IP surveillance.",
        image: "/assets/services/service-nas.webp",
        imageAlt: "Silver multi-bay WD Network Attached Storage appliance with status LEDs and USB port",
        specs: ["Surveillance HDD (S-HDD) bays", "Role-based access models", "Continuous data mirroring redundancy"],
      },
    ],
    relatedSlugs: ["cctv-wired-wireless", "wi-fi-set-up", "office-peripheral"],
    seoTitle: "NAS (Network Attached Storage) & Redundant Data Storage | Pragati Enterprise",
    seoDescription:
      "Centralized Network Attached Storage (NAS) with S-HDD drives, role-based user access, and continuous data mirroring for offices and CCTV archives.",
  },
  {
    slug: "office-peripheral",
    href: "/office-peripheral/",
    title: "Office Peripheral",
    shortTitle: "Office Peripheral",
    category: "Retail & Office Systems",
    shortSummary:
      "Business Desktops, All-in-One (AIO) workstations, and workplace peripherals including high-speed document scanners.",
    cardImage: "/assets/services/service-office-peripheral.webp",
    cardImageAlt: "High-speed office sheet-fed document scanner and workplace peripheral",
    heroImage: "/assets/services/service-office-peripheral.webp",
    heroImageAlt: "Office document scanner processing multi-page business paperwork on a desk",
    introParagraphs: [
      "Pragati Enterprise equips modern workplaces with dependable computing endpoints and office peripherals—spanning Desktop computers, space-saving All-in-One (AIO) systems, and document-handling peripherals.",
      "Selected for straightforward installation and hassle-free daily operation, our workstation and peripheral offerings help offices digitize paperwork, equip front-desk and back-office staff, and integrate cleanly into existing LAN, Wi-Fi, and NAS environments.",
      "Contact our team with your workstation count, desk footprint, and workflow requirements for an accurate, tailored hardware quotation.",
    ],
    highlights: [
      "Business Desktop systems for reliable office and back-office workloads",
      "All-in-One (AIO) computers combining display and compute in a compact footprint",
      "Document digitization peripherals including sheet-fed office scanners",
      "Seamless integration with office Wi-Fi, NAS storage, and POS/inventory systems",
    ],
    benefits: [
      "Single-vendor coordination for workstations, networking, and peripherals",
      "Clean, space-efficient All-in-One (AIO) setups for reception and retail desks",
      "Faster paper-to-digital archiving directly into centralized NAS folders",
      "Simple deployment with responsive local support in Mumbai",
    ],
    applications: [
      "Corporate administrative and finance desks",
      "Front-desk reception and billing counters",
      "SMEs standardizing employee desktop and AIO fleets",
      "Document-intensive offices digitizing records",
    ],
    products: [
      {
        name: "Desktop & All-in-One (AIO) Workstations",
        description:
          "Configured office Desktop PCs and compact All-in-One (AIO) systems built for day-to-day business software, billing terminals, and networked office operations.",
        specs: ["Desktop & All-in-One (AIO) form factors", "Network & NAS ready", "Custom team procurement"],
      },
      {
        name: "Document Scanners & Workplace Peripherals",
        description:
          "High-speed sheet-fed document scanners and essential office peripherals enabling rapid digitization and reliable daily workstation productivity.",
        image: "/assets/services/service-office-peripheral.webp",
        imageAlt: "Sheet-fed office document scanner handling multi-page business documents",
        specs: ["Sheet-fed document scanning", "Direct digital archiving", "Workplace accessory support"],
      },
    ],
    relatedSlugs: ["pos-machine-inventory-software", "nas-network-attached-storage", "wi-fi-set-up"],
    seoTitle: "Office Peripherals, Desktops & All-in-One (AIO) Systems | Pragati Enterprise",
    seoDescription:
      "Desktop PCs, All-in-One (AIO) workstations, and office document peripherals in Mumbai from Pragati Enterprise. Request a tailored business hardware quote.",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceDefinition[] {
  return slugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is ServiceDefinition => Boolean(s));
}
