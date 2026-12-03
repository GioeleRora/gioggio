import { ProjectItem } from "@/types/project";

export const projectsData: ProjectItem[] = [
  {
    slug: "egg-edge-ai",
    title: "EGG – Edge-AI Traffic Mesh Network",
    summary:
      "Low-cost (~€100) Edge-AI node for real-time urban traffic monitoring replacing €15k+ proprietary sensors. Awarded 1st Place at HackTurin.",
    fullDescription:
      "Awarded 1st place at HackTurin. EGG is a distributed Edge-AI mesh node network for real-time traffic monitoring. It combines on-camera neural inference (YOLOX-nano) and an energy-efficient dual-core firmware architecture to deliver sub-7ms latency while maintaining strict GDPR compliance without streaming raw video.",
    category: "edge-ai",
    categoryLabel: "Edge-AI & Embedded",
    featured: true,
    order: 1,
    devpostUrl: "https://devpost.com/software/egg-8famel",
    videoUrl: "https://youtu.be/gVzeYpoJ9_o?si=tZUxdF2cDVS-mbpG",
    repoUrl: "https://github.com/AlpMeteSenel/crossing-chickens",
    repoUrls: [
      {
        label: "Edge Node & Firmware",
        url: "https://github.com/AlpMeteSenel/crossing-chickens",
      },
      {
        label: "3D Web Dashboard",
        url: "https://github.com/AlpMeteSenel/egg-dashboard",
      },
    ],
    thumbnailUrl: "/projects/egg-banner.png",
    screenshotAspect: "portrait",
    screenshots: [
      {
        url: "/projects/egg/egg-prototype.jpg",
        title: "Physical 3D-Printed Enclosure Prototype",
        caption: "Aerodynamic egg enclosure engineered and 3D-printed to house the dual-core Arduino UNO Q microcontroller, 8MP IMX219 sensor, and custom I2C telemetry bus.",
      },
      {
        url: "/projects/egg/egg-hackturin-award.jpg",
        title: "1st Place Award Ceremony @ HackTurin",
        caption: "Team award presentation at Centro Congressi Unione Industriali di Torino, securing 1st Place overall with the functional EGG smart city mesh prototype.",
      },
    ],
    tags: [
      "C++",
      "Python",
      "Linux",
      "Docker",
      "Arduino UNO Q",
      "YOLOX-nano",
      "SQLite",
      "RPC",
    ],
    architectureHighlights: [
      "Led team to 1st place and engineered the 3D-printed hardware enclosure; co-architected a ~€100 edge-AI node to replace €15k+ proprietary traffic sensors.",
      "Architected dual-core firmware on Arduino UNO Q: offloaded real-time I2C sensing and traffic timers to low-level C++ microcontroller firmware, bridging to Linux/Docker via RPC with <7 ms latency.",
      "Integrated local YOLOX-nano inference on 8MP IMX219 camera for GDPR-compliant tracking; relayed pedestrian and collision alerts to a live 3D web map.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Running real-time neural computer vision models on low-power edge hardware without thermal throttling or latency spikes.",
        solution:
          "Dual-core architectural split: critical real-time sensing and timer tasks isolated in low-level C++ firmware, with high-level processing in Docker containers on Linux bridged via RPC.",
      },
      {
        challenge:
          "Ensuring full GDPR privacy compliance for public road monitoring.",
        solution:
          "100% on-device edge processing: video frames are never stored or transmitted over the network, converting immediately into anonymous vector coordinates and aggregate counts.",
      },
    ],
  },
  {
    slug: "tapout-alarm",
    title: "⚡ TapOut – Commercial-Grade Unstoppable Alarm & Physical App Blocker",
    summary:
      "Commercial-grade native Android alarm (public beta) with hardware-enforced volume lock, physical disarm via a 3D-printed NFC TapOut Key, on-device ML Kit Dance Mission, and an accessibility-based focus app blocker.",
    fullDescription:
      "TapOut is an advanced native Android application designed to definitively eradicate chronic snooze and morning smartphone distraction. Combining an unkillable, high-priority alarm engine with physical disarming mechanics, TapOut requires users to physically tap an NFC transponder placed across the room or complete an active dance mission analyzed 100% in volatile RAM via Google ML Kit Pose Detection. It further integrates a zero-overhead physical app blocker leveraging AccessibilityService window monitoring, alongside comprehensive Room v5 persistence tracking wake-up streaks and focus hours.",
    category: "mobile-app",
    categoryLabel: "Native Android & Systems",
    featured: true,
    order: 2,
    thumbnailUrl: "/projects/tapout-banner.png",
    liveUrl: "https://tapout-alarm.vercel.app",
    liveLabel: "Official Website",
    officialSite: {
      url: "https://tapout-alarm.vercel.app",
      label: "tapout-alarm.vercel.app",
      tagline: "The alarm you can't ignore.",
      intro:
        "No snooze. To turn it off you have to get up and tap your TapOut Key (an NFC tag), or complete the Dance Mission. Software that can't be stopped, hardware that's 3D-printed.",
      statusBadges: [
        "Android · Beta",
        "Android 8.0 – 15",
        "Free Base plan",
        "Volume locked at 100%",
        "100% Offline · Zero cloud",
      ],
      download: {
        label: "Download the Android Beta",
        url: "https://appdistribution.firebase.google.com/testerapps",
        note: "Open the link from your Android phone, install the APK in one tap, then pair a tag or try the Dance Mission.",
      },
      pillars: [
        {
          title: "The Alarm",
          subtitle: "Rings at 100%. Zero snooze.",
          description:
            "Fires above the lock screen, even in Do Not Disturb or Airplane Mode, and can only be silenced physically.",
          points: [
            "Volume locked by AudioGuard",
            "Unlock only via NFC or Dance Mission",
            "Use your favourite music as ringtone",
          ],
          imageUrl: "/projects/tapout/05_alarm_active_nfc.jpg",
        },
        {
          title: "TapOut Key",
          subtitle: "Get up. Tap. Done.",
          description:
            "Place it in the bathroom or kitchen: to silence the alarm you really have to leave your bed.",
          points: [
            "Iconic design with the TapOut lightning bolt",
            "Passive NFC chip, zero batteries",
            "Multi-Tag support in the VIP plan",
          ],
          imageUrl: "/projects/tapout/key-front.jpg",
        },
        {
          title: "3D Printing",
          subtitle: "Printed layer by layer.",
          description:
            "Made on our Bambu Lab A1 mini in matte black and pastel pink.",
          points: [
            "Precision two-colour print",
            "Compact and sturdy",
            "Handcrafted on demand",
          ],
          imageUrl: "/projects/tapout/printer-bambu-a1-mini.jpg",
        },
      ],
      comparison: {
        without: [
          "Hit snooze 4 times in your sleep",
          "Lower the volume with the side buttons",
          "40 minutes of scrolling right after waking up",
        ],
        withApp: [
          "You get up right away: no snooze",
          "Volume at 100% until the NFC tap",
          "Distracting apps blocked until you decide otherwise",
        ],
      },
      privacy: {
        headline: "100% on your phone. Zero cloud.",
        points: [
          {
            title: "No photos saved",
            description: "Camera frames stay in RAM for a few milliseconds only.",
          },
          {
            title: "Local processing",
            description: "Alarm, NFC and ML Kit run entirely on the device.",
          },
          {
            title: "Zero trackers",
            description: "No personal or advertising data ever leaves the phone.",
          },
        ],
      },
      shop: {
        title: "Shop coming soon",
        description:
          "A Shopify store is about to open so you can order the TapOut Key online with worldwide shipping. It already works today with any standard NFC tag or via Test Mode.",
      },
    },
    screenshotAspect: "portrait",
    screenshots: [
      {
        url: "/projects/tapout/01_sveglie.jpg",
        title: "Alarms",
        caption: "Alarm list with countdown to the next ring, personal ringtone and NFC unlock badge on each alarm. Bottom navigation switches between Alarms, App Blocker, Statistics and Settings.",
      },
      {
        url: "/projects/tapout/02_app_blocker.jpg",
        title: "App Blocker",
        caption: "Instant Focus chips (30m, 1h, 2h), weekly time windows such as the 23:00 – 07:30 night focus, and the list of blocked apps with per-app toggles.",
      },
      {
        url: "/projects/tapout/03_statistiche.jpg",
        title: "Statistics",
        caption: "Wake-up streak with personal record in the free Base plan; reaction times, focus hours and the 7-day chart are unlocked by the VIP plan.",
      },
      {
        url: "/projects/tapout/04_impostazioni.jpg",
        title: "Settings",
        caption: "NFC tag management, Base vs VIP plan limits (blockable apps, tags, time windows, statistics) and the guided permissions checklist.",
      },
      {
        url: "/projects/tapout/05_alarm_active_nfc.jpg",
        title: "Active Alarm — Tap the NFC Tag",
        caption: "Full-screen ringing view over the lock screen with live clock and NFC prompt, plus an emergency exit: no snooze button anywhere.",
      },
    ],
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "Android 15 (API 35)",
      "Google ML Kit",
      "CameraX",
      "NFC (ReaderMode)",
      "AccessibilityService",
      "Room Database",
      "Material 3",
      "Clean Architecture",
    ],
    architectureHighlights: [
      "Unstoppable Alarm & AudioGuard Engine: Routes audio strictly over STREAM_ALARM hardware channel at continuous 100% volume; bypasses volume-down tampering via real-time interception, operates over Keyguard via showWhenLocked/turnScreenOn, and implements AlarmManager.setAlarmClock() with boot-persistence receivers.",
      "Universal Physical NFC Disarm: Leverages NfcAdapter.enableReaderMode to extract low-level hexadecimal serial UIDs from NTAG213/215/216, Mifare Classic/Ultralight, and corporate/university RFID badges (ISO/IEC 14443-A/B/F/V), backed by 1-tap Settings.Panel quick prompts.",
      "Zero-Disk On-Device Dance Mission: Integrates CameraX ImageAnalysis with Google ML Kit Pose Detection; calculates kinetic torso variance normalized against shoulder span to render phone-shaking cheats ineffective, processing frames strictly in volatile RAM with zero disk writes or cloud offloading.",
      "Physical & Scheduled App Blocker: Intercepts TYPE_WINDOW_STATE_CHANGED via AppBlockerAccessibilityService with O(1) in-memory blacklist checks, displaying an unbreakable BlockerOverlayActivity disarmable only through physical NFC tap or kinetic dance challenge.",
      "OEM Hardening & Play Store Compliance: Integrates customized OEM routing (OemHelper) for autostart and popup permissions across Xiaomi (HyperOS), OnePlus/Oppo (ColorOS), and Samsung (OneUI), alongside a compliant Prominent Disclosure onboarding wizard.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Ensuring the alarm rings reliably and is impossible to dismiss or mute by drowsy users, even with lock screen or hardware volume buttons.",
        solution:
          "Enforced audio routing through STREAM_ALARM with a continuous background audio monitor neutralizing volume cuts; disabled snooze UI and used showWhenLocked and turnScreenOn with exact kernel alarm clocks.",
      },
      {
        challenge:
          "Preventing anti-cheat false triggers when users must unlock their device to activate the system NFC antenna on locked screens.",
        solution:
          "Engineered a controlled 20-second Keyguard Safe Pause that temporarily suspends the anti-cheat guard during biometric authentication without closing the active alarm activity.",
      },
      {
        challenge:
          "Performing real-time human pose detection on mobile camera frames without battery drain, lag, or privacy risks.",
        solution:
          "Configured CameraX ImageAnalysis to pipeline frames directly into Google ML Kit Pose Detection in volatile RAM; computed torso-normalized displacement tensors with deadband filters and immediately invoked imageProxy.close() without saving a single byte to disk.",
      },
      {
        challenge:
          "Maintaining zero latency and battery efficiency while intercepting unauthorized app launches on modern Android versions.",
        solution:
          "Implemented an ultra-lightweight AccessibilityService filtering exclusively on TYPE_WINDOW_STATE_CHANGED with pre-cached in-memory package lookups, strictly whitelisting core system UI and emergency dialers.",
      },
    ],
  },
  {
    slug: "drone-delivery-simulator",
    title: "Drone Delivery Simulator – 3D Aerodynamics & Systems Game",
    summary:
      "Physics flight simulator in Unity featuring real-time aerodynamics, dynamic payload center-of-mass shifts, and battery drain modeling.",
    fullDescription:
      "A flight and systems simulator engineered in Unity featuring a custom 3D physics engine. Accurately simulates multirotor aerodynamic behavior under varying payload masses, drag coefficients, and battery discharge rates.",
    category: "simulation",
    categoryLabel: "3D Physics & Simulation",
    featured: true,
    order: 3,
    thumbnailUrl: "/projects/drone-delivery.png",
    screenshots: [
      {
        url: "/projects/drone-delivery.png",
        title: "Multirotor Flight Workbench & Hardware Inspection",
        caption: "High-detail multirotor drone model on the workshop testing bench in Unity, visualizing component placement and aerodynamic prop guards.",
      },
    ],
    tags: [
      "Unity",
      "C#",
      "3D Physics Engine",
      "HLSL / Shader Graph",
      "Git",
    ],
    architectureHighlights: [
      "Engineered a physics flight simulator in Unity featuring real-time payload mass shifts, drag calculations, and dynamic battery drain.",
      "Architected procedural mission pipelines combined with branching state logic and unlocking mechanics for vertical exploration.",
      "Designed a low-latency analog gamepad input framework and continuous, loading-free level deployment using modern glassmorphism shaders.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Simulating authentic aerodynamic turbulence and instantaneous center-of-mass displacement upon payload release.",
        solution:
          "Mathematical aerodynamic force modeling computed every physics tick in Unity, dynamically updating moment-of-inertia tensors.",
      },
      {
        challenge:
          "Maintaining a stable high frame-rate without stuttering during seamless level transitions.",
        solution:
          "Asynchronous level streaming and optimized shaders built with Shader Graph and HLSL.",
      },
    ],
  },
  {
    slug: "route-2025",
    title: "Route 2025 – Full-Stack Scout Logistics & Heatmap Platform",
    summary:
      "Modern zero-build web platform and algorithmic continuous slot planner built for Scout groups with Neon PostgreSQL and interactive heatmaps.",
    fullDescription:
      "A zero-build web application engineered for Clan & Fuoco scout groups to eliminate messy chat polls. Features a touch-optimized 62-day summer calendar, PostgreSQL persistence on Neon Serverless, and an automated continuous window algorithm calculating the highest-attendance route dates.",
    category: "web-app",
    categoryLabel: "Full-Stack Web App",
    featured: true,
    order: 4,
    thumbnailUrl: "/projects/route2025-results.png",
    screenshots: [
      {
        url: "/projects/route2025-results.png",
        title: "Attendance Heatmap & Optimal Continuous Window",
        caption: "Color-graded calendar heatmap computing the highest common attendance interval across all registered participants with 1-click WhatsApp sharing.",
      },
      {
        url: "/projects/route2025-calendar.png",
        title: "Touch-Optimized Interactive Calendar",
        caption: "Custom 62-day mobile calendar with smart touch recognition distinguishing between taps (<8px) and vertical page scrolling.",
      },
      {
        url: "/projects/route2025-home.png",
        title: "Multi-Clan Group Dashboard",
        caption: "Centralized coordination hub with multi-clan data isolation, live participant counts, and individual response badges.",
      },
    ],
    tags: [
      "Node.js",
      "Express",
      "PostgreSQL (Neon)",
      "JavaScript (ES6+)",
      "Zero-Build Architecture",
      "Vercel",
    ],
    architectureHighlights: [
      "Engineered a zero-build client architecture (pure semantic HTML5 and vanilla CSS/JS) ensuring instant load times over remote 3G/4G mountain networks.",
      "Implemented an optimal continuous window algorithm that calculates maximum concurrent attendance intervals (customizable from 2 to 31 days).",
      "Architected multi-clan tenant isolation backed by Neon Serverless PostgreSQL with atomic upserts and indexed query resolution.",
      "Designed an intelligent touch interaction engine on mobile distinguishing tap events from scroll gestures for seamless calendar selection.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Eliminating unintentional date selections while scrolling through the 62-day calendar on small mobile screens.",
        solution:
          "Implemented a custom touch threshold listener that tracks pixel displacement, executing date toggles only when finger movement is under 8px.",
      },
      {
        challenge:
          "Computing the optimal continuous route window when no single date has 100% attendance across all members.",
        solution:
          "Engineered a resilient sliding-window algorithm that optimizes for maximum joint availability and daily average presence, dynamically extending adjacent matches.",
      },
    ],
  },
];
