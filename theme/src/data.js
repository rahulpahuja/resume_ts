export const TIMELINE = [
 {
  "role": "Principal Mobile Systems Architect",
  "co": "Independent Systems Advisory & Engineering Lab (Mobile1x)",
  "period": "Dec 2025 – Present",
  "tag": "Systems Advisory",
  "bullets": [
   "DeDup: privacy-first, on-device duplicate media cleaner on Google Play and the App Store; 700+ combined Android and iOS users.",
   "Notes: Archive & Reflect, offline-first capture app in native Swift and Kotlin with a biometric vault, OCR and speech-to-text; 287 users across Android and iOS.",
   "Commerce by Mobile1x: production e-commerce architecture (Razorpay, Cloudflare R2, carrier shipping APIs) sustained at 2,500 DAU.",
   "Smart Form Engine: schema-driven JSON form engine that cut enterprise form-creation cycles by 50%."
  ],
  "links": [
   {
    "label": "Mobile1x",
    "href": "https://mobile1x.com"
   },
   {
    "label": "DeDup",
    "href": "https://dedup.space"
   },
   {
    "label": "Notes",
    "href": "https://mobile1x.com/notes/"
   }
  ]
 },
 {
  "role": "Staff Software Engineer - Mobile Architecture",
  "co": "Idira by Palo Alto Networks (formerly CyberArk)",
  "period": "Nov 2024 – Dec 2025",
  "tag": "Mobile Security",
  "bullets": [
   "Architected TeeSDK (zero-trust encrypted storage on Android Keystore and iOS Secure Enclave), establishing the offline baseline that unlocked $240M in commercial contract value across 1M+ active enterprise seats.",
   "Engineered hardware-enforced biometric tampering detection with Keystore CryptoObjects and hardened binaries with customized DexGuard rulesets without regressing cold-start budgets.",
   "Authored the company-wide Preferences vs. Proto DataStore ADR from P50/P95/P99 benchmarks; multi-layer caching cut TeeSDK cold-start initialization latency by 28%.",
   "Mapped mobile security topologies with C4 diagrams and authored foundational ADRs across mobile, backend and security teams."
  ],
  "links": [
   {
    "label": "Idira Identity: iOS App Store",
    "href": "https://apps.apple.com/in/app/idira-identity/id499910663"
   },
   {
    "label": "Google Play Store",
    "href": "https://play.google.com/store/apps/details?id=com.centrify.mdm.samsung&hl=en_IN"
   }
  ]
 },
 {
  "role": "Technical Lead (Android & iOS)",
  "co": "Coforge (Contract, Bankwest / Commonwealth Bank of Australia)",
  "period": "Mar 2024 – Nov 2024",
  "tag": "Banking",
  "bullets": [
   "Zero production rollbacks across digital banking features serving 1M+ daily users; 35% reduction in password-reset failures.",
   "Architected self-service features: password reset, currency conversion, and account management across Android and iOS.",
   "Established code coverage standards and CI test pipelines that reduced regression cycles significantly."
  ],
  "links": [
   {
    "label": "Bankwest: iOS App Store",
    "href": "https://apps.apple.com/au/app/bankwest/id419259235"
   },
   {
    "label": "Bankwest: Google Play Store",
    "href": "https://play.google.com/store/apps/details?id=au.com.bankwest.mobile&hl=en_IN"
   }
  ]
 },
 {
  "role": "Senior Engineer (Android Sensors)",
  "co": "Conviva",
  "period": "May 2022 – Sep 2023",
  "tag": "Observability",
  "bullets": [
   "12B+ metric computations/min; 45% reduction in playback issues via ExoPlayer & Brightcove integrations.",
   "Owned ExoPlayer and Brightcove integrations for audience quality measurement at streaming platform scale.",
   "Contributed to SDK architecture decisions that shaped data reliability guarantees across major streaming clients.",
   "Resolved CSAI/SSAI ad-tracking discrepancies and race conditions.",
   "Redesigned multithreading for Tier-1 enterprise clients including ShareChat, eliminating critical out-of-memory and race-condition crashes."
  ]
 },
 {
  "role": "Senior Software Engineer (Mobile SDK)",
  "co": "Intellicus Technologies",
  "period": "Dec 2019 – Apr 2022",
  "tag": "Business Analytics",
  "bullets": [
   "32% crash-rate reduction and 40% faster dashboard loads via Kotlin modernization and SDK profiling.",
   "Developed the Intellicus Mobile SDK, bringing embedded analytics and BI reporting to Android.",
   "Integrated on-premise and cloud data sources for enterprise customers including Chevron and Shell.",
   "Added Firebase Crashlytics observability, JUnit testing and modularization standards across legacy codebases."
  ],
  "links": [
   {
    "label": "Intellicus Mobile on Google Play",
    "href": "https://play.google.com/store/apps/details?id=com.intellicus.android&hl=en_IN"
   }
  ]
 },
 {
  "role": "Unified Mobile App Developer",
  "co": "Wipro Limited",
  "period": "Aug 2014 – Dec 2019",
  "tag": "IoT, Supply Chain, Connected Cars",
  "bullets": [
   "Industrial Supply Chain (Chevron): Architected and delivered the native iOS Lubricant Track & Trace enterprise solution for industrial barcode tracking and supply chain verification.",
   "Smart Cities BU (ELCITA Bengaluru): Architected and shipped the ELCITA Citizen native iOS application for Electronic City municipal services, incident reporting, and civic infrastructure.",
   "Connected Vehicles (Mahindra First Choice Wheels - AutoInsights): Engineered automotive telematics pipelines delivering \"Word of Car,\" \"Health of Car,\" and pioneering live location sharing ahead of mainstream platforms.",
   "Automated SSIS data migration interfaces, cutting enterprise migration times by 95%."
  ],
  "links": [
   {
    "label": "Lubricant Track & Trace: App Store",
    "href": "https://apps.apple.com/in/app/lubricant-trackandtrace/id1534588269"
   },
   {
    "label": "ELCITA Citizen: App Store",
    "href": "https://apps.apple.com/in/app/elcita-citizen/id1473400141"
   },
   {
    "label": "Connected Automobiles: Wipro",
    "href": "https://www.wipro.com/insurance/solutions/connected-automobiles/"
   }
  ]
 }
];
export const SKILLS = {
 "Mobile Security & Cryptography": [
  "Android Keystore",
  "iOS Secure Enclave",
  "Biometric CryptoObject",
  "DexGuard",
  "STRIDE Threat Modeling",
  "OWASP Mobile Top 10",
  "SSDLC",
  "Zero-Trust Architecture",
  "Snyk"
 ],
 "Client Architecture & Platforms": [
  "Kotlin",
  "Swift",
  "Jetpack Compose",
  "SwiftUI",
  "Coroutines & Flow",
  "Combine",
  "Clean Architecture",
  "MVI",
  "MVVM",
  "Modularization",
  "C4 Architecture Modeling",
  "ADRs"
 ],
 "Performance & Benchmarking": [
  "P50/P95/P99 Tail-Latency Profiling",
  "Preferences vs. Proto DataStore",
  "Cold-Start Optimization",
  "Memory Leak / OOM Profiling",
  "ExoPlayer",
  "AVFoundation"
 ],
 "Cloud, Infrastructure & Payments": [
  "Cloudflare R2",
  "Razorpay",
  "S3-Compatible Object Storage",
  "CI/CD (Fastlane, GitHub Actions, TeamCity)",
  "Docker"
 ],
 "Additional Platforms & Backend": [
  "Java",
  "Objective-C",
  "UIKit",
  "Android SDK",
  "iOS SDK",
  "React Native",
  "Flutter",
  "Node.js",
  "Python",
  "Spring Boot",
  "Firebase",
  "REST APIs",
  "Dependency Injection (Hilt, Dagger, Koin)",
  "Jenkins",
  "CircleCI"
 ]
};
export const C = {
 "hero_headline": "Rahul Pahuja\nStaff / Principal\nMobile Systems Architect",
 "hero_tagline": "Enterprise Mobile Security • Hardware-Backed Cryptography • Multi-Million Dollar Scale",
 "hero_sub": "I architect the foundational security and high-concurrency client infrastructure that global enterprises build upon. 11+ years designing mission-critical mobile systems: from architecting the zero-trust hardware-backed credential vault at Idira by Palo Alto Networks (formerly CyberArk), to real-time observability sensors processing 12B+ events/min at Conviva, to tier-1 digital banking at Bankwest (Commonwealth Bank of Australia), and enterprise supply chain / connected vehicle platforms for Chevron and Mahindra First Choice Wheels.",
 "hero_status": "🟢 Actively evaluating Staff / Principal Mobile Systems Architect roles (Bangalore, Hyderabad, or Remote) • Open for Immediate Engagement",
 "hero_email": "therahulpahuja@gmail.com",
 "impact_stats": [
  {
   "n": "$240M+",
   "l": "Contract pipeline unlocked",
   "d": "Commercial contract pipeline unlocked by architecting the hardware-backed secure storage and offline feature baseline at Palo Alto Networks."
  },
  {
   "n": "12B+",
   "l": "Events / min",
   "d": "Events/min processed via Conviva Android/iOS sensors across ExoPlayer and Brightcove streaming pipelines."
  },
  {
   "n": "1M+",
   "l": "DAU",
   "d": "Enterprise identities secured at Palo Alto Networks & daily banking users on Bankwest (CBA)."
  },
  {
   "n": "2.5K",
   "l": "DAU",
   "d": "Daily active users sustained on full-stack client e-commerce architecture with zero-egress Cloudflare R2 caching."
  }
 ],
 "impact_domain": "Four deep specialisms: mobile security & cryptography, client architecture, performance engineering, and cloud / payments infrastructure, proven across more than a decade of production systems.",
 "feature_title": "Idira by Palo Alto Networks",
 "feature_aside": "(formerly CyberArk)",
 "feature_sub": "Staff Software Engineer - Mobile Architecture | Nov 2024 – Dec 2025",
 "feature_desc": "Architected TeeSDK, the zero-trust, hardware-backed credential vault that secures 1M+ active enterprise seats on Android and iOS.",
 "feature_decisions": [
  {
   "h": "$240M Commercial Contract Impact",
   "b": "Architected TeeSDK, a zero-trust encrypted storage foundation on Android Keystore and iOS Secure Enclave, establishing the offline baseline to unlock $240M in commercial contract value across 1M+ active enterprise seats."
  },
  {
   "h": "Hardware-Enforced Biometric Defense",
   "b": "Engineered cryptographic biometric tampering detection using Keystore CryptoObjects; closed zero-day memory-hooking and runtime Frida bypass vectors across the enterprise mobile attack surface."
  },
  {
   "h": "Binary Hardening with Zero Performance Penalty",
   "b": "Replaced baseline R8/ProGuard with customized DexGuard rulesets (control-flow virtualization, string encryption) and profiled class-loading paths to safeguard cold-start SLA budgets."
  },
  {
   "h": "Storage Architecture ADR (P50/P95/P99)",
   "b": "Benchmarked tail latencies comparing Preferences DataStore vs. Proto DataStore; authored the company-wide ADR standardizing Preferences DataStore to eliminate Protobuf serialization overhead while guaranteeing atomic, non-blocking asynchronous I/O."
  },
  {
   "h": "28% Latency Reduction",
   "b": "Optimized TeeSDK cryptographic and I/O execution paths using multi-layer caching with DataStore, cutting cold-start initialization latency by 28%."
  },
  {
   "h": "C4 Architecture Modeling",
   "b": "Modeled system topologies across Context, Container, Component, and Code levels, driving STRIDE threat modeling and SSDLC compliance across mobile, backend, and security teams."
  }
 ],
 "training_count": "41",
 "training_sub": "Engineers trained, 100% placed",
 "training_body": "Ran a Google-affiliated Android bootcamp in partnership with LTIMindtree. Full curriculum from fundamentals through production-grade development. Every graduate placed in industry.",
 "music_bio": "Outside of systems architecture, I produce and DJ as Rellow, blending house, deep house, and ambient electronics. The same attention to structure and flow I bring to software, applied to sound.",
 "about_p1": "I'm a Staff / Principal Mobile Systems Architect who works on problems that require deep context: the kind where understanding the threat model, the hardware limitations, and the business constraints all at once is what separates a good solution from one that will cause an incident in 18 months.",
 "about_p2": "I hold an M.Tech from BITS Pilani and have worked across Hyderabad, Bengaluru, and remotely for organizations from Wipro and Conviva through to CBA's Bankwest and Idira by Palo Alto Networks (formerly CyberArk). I write about what I build: security architecture, SDK design, mobile platform decisions.",
 "about_p3": "When I'm not writing Kotlin or Swift I'm in Ableton as DJ Rellow, and occasionally reading about the night sky."
};
export const BLOGS = [
 {
  "title": "Google just crossed a line at I/O that changes the future of AI forever.",
  "tag": "Blog",
  "desc": "Google's Gemini Omni Flash, shown at I/O, moves past generating content to altering reality itself — and the engineering and trust implications that follow.",
  "href": "https://www.therahulpahuja.com/blog/2026-05-19-google-just-crossed-a-line-at-io-that-changes-the-future-of-ai-forever/"
 },
 {
  "title": "Google just changed the future of Search with “Ask YouTube” — and almost nobody is talking about the engineering implications.",
  "tag": "Blog",
  "desc": "At Google I/O, \"Ask YouTube\" quietly signalled the shift to conversational video search, AI-native discovery, and multi-modal retrieval systems.",
  "href": "https://www.therahulpahuja.com/blog/2026-05-19-google-just-changed-the-future-of-search-with-ask-youtube-and-almost-nobody-is-talking-abo/"
 },
 {
  "title": "Secure DB Proposal",
  "tag": "Blog",
  "desc": "A reactive, coroutine-native embedded database runtime for mobile that unifies storage, sync, event streams, analytics, vector search, and security in one lightweight engine.",
  "href": "https://www.therahulpahuja.com/blog/2026-05-07-secure-db-proposal/"
 },
 {
  "title": "Mobile App Architecture Comparison",
  "tag": "Blog",
  "desc": "MVC, MVP, MVVM, MVI, VIPER, and TCA compared for mobile apps: core idea, strengths, drawbacks, learning curve, testability, maintainability, and security considerations.",
  "href": "https://www.therahulpahuja.com/blog/2026-05-07-mobile-app-architecture-comparison/"
 },
 {
  "title": "MCP Servers, Resources, and Tools: Explained Without the Hype",
  "tag": "Blog",
  "desc": "*A no-nonsense, implementation-level guide for builders creating AI agents, copilots, and automation systems.*",
  "href": "https://www.therahulpahuja.com/blog/2026-04-29-mcp-servers-resources-and-tools-explained-without-the-hype/"
 },
 {
  "title": "Secure Data at Scale: Designing a Robust Storage Stack with TEESDK, Encrypted Data Stores, and Intelligent Caching",
  "tag": "Security",
  "desc": "Architecture decisions behind hardware-backed secure storage — TEE design, encrypted data stores, and the intelligent caching layer that ties it all together.",
  "href": "https://www.therahulpahuja.com/blog/2026-03-15-secure-data-at-scale-designing-a-robust-storage-stack-with-teesdk-encrypted-data-stores-and-intelligent-caching/"
 }
];