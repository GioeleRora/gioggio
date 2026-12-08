import { ProjectItem } from "@/types/project";

export const projectsData: ProjectItem[] = [
  {
    slug: "egg-edge-ai",
    title: "EGG",
    summary:
      "~€100 Edge-AI traffic node replacing €15k+ sensors. 1st Place at HackTurin.",
    fullDescription:
      "Distributed mesh node running on-camera neural inference on dual-core hardware to track urban traffic with <7 ms latency and zero raw video transmission.",
    takeaways:
      "Working under tight hackathon pressure taught me to perform at full potential in very little time and take ownership of tough choices. Managing marketing alongside Leonardo and pushing for an ambitious 3D enclosure—designed around product identity rather than the easiest print—showed me how teamwork and a 360° product vision turn a prototype into a winning pitch.",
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
        title: "3D-Printed Enclosure",
        caption: "Houses the Arduino UNO Q, 8MP IMX219 camera, and I2C bus.",
      },
      {
        url: "/projects/egg/egg-hackturin-award.jpg",
        title: "1st Place @ HackTurin",
        caption: "Award ceremony at Unione Industriali di Torino.",
      },
    ],
    tags: ["C++", "Python", "Arduino UNO Q", "YOLOX-nano", "Docker", "RPC"],
    architectureHighlights: [
      "Dual-core Arduino UNO Q: real-time I2C sensing in C++, Linux/Docker via RPC (<7 ms).",
      "Local YOLOX-nano on 8MP IMX219 camera streaming collision alerts to a 3D map.",
      "Custom 3D-printed aerodynamic shell engineered for roadside mounting.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Real-time vision on low-power hardware without thermal throttling.",
        solution: "Isolated timers and I2C in C++ firmware; ran vision in Linux Docker containers.",
      },
      {
        challenge: "GDPR compliance on public streets.",
        solution: "Frames stay on-device; only anonymous coordinates and counts leave the node.",
      },
    ],
  },
  {
    slug: "tapout-alarm",
    title: "TapOut",
    summary:
      "Android alarm (public beta) with zero snooze, 100% locked volume, 3D-printed NFC disarm, and focus app blocker.",
    fullDescription:
      "Built natively in Kotlin and Jetpack Compose with Room persistence. Alarm engine, NFC reader, pose tracking, and app blocker all run 100% offline on-device.",
    takeaways:
      "TapOut taught me to be pragmatic: taking a real everyday problem and building a feasible, reliable, user-friendly solution around it. Beyond the code, it pushed me into the business side—product positioning, hardware, website, and beta rollout—approaching it almost like a startup, which remains a real option for what comes next.",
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
        "Get out of bed and tap your 3D-printed TapOut Key, or finish the Dance Mission to turn it off.",
      statusBadges: ["Android 8–15 · Beta", "Free Base Plan", "100% Offline"],
      download: {
        label: "Download Android Beta",
        url: "https://appdistribution.firebase.google.com/testerapps",
        note: "1-tap APK install via Firebase App Distribution.",
      },
      pillars: [
        {
          title: "The Alarm",
          subtitle: "100% volume. Zero snooze.",
          description: "Fires over lock screen, DND, and Airplane Mode.",
          points: ["AudioGuard volume lock", "Custom music ringtones"],
          imageUrl: "/projects/tapout/05_alarm_active_nfc.jpg",
        },
        {
          title: "TapOut Key",
          subtitle: "Get up. Tap. Done.",
          description: "Keep it in another room so you have to leave bed.",
          points: ["Passive NFC chip, no battery", "Multi-Tag support (VIP)"],
          imageUrl: "/projects/tapout/key-front.jpg",
        },
        {
          title: "3D Printed",
          subtitle: "Bambu Lab A1 mini.",
          description: "Two-color matte black & pastel pink, made on demand.",
          points: ["Works with any standard NFC tag", "Shopify store coming soon"],
          imageUrl: "/projects/tapout/printer-bambu-a1-mini.jpg",
        },
      ],
      comparison: {
        without: [
          "4× sleepy snoozes",
          "Volume lowered via side buttons",
          "40 min morning scrolling",
        ],
        withApp: [
          "Up immediately",
          "100% volume until NFC tap",
          "Distracting apps locked",
        ],
      },
      privacy: {
        headline: "Privacy-First",
        points: [
          {
            title: "No photos saved",
            description: "Camera frames stay in RAM for milliseconds.",
          },
          {
            title: "Zero trackers",
            description: "No account, no cloud, no telemetry.",
          },
        ],
      },
    },
    screenshotAspect: "portrait",
    screenshots: [
      {
        url: "/projects/tapout/01_sveglie.jpg",
        title: "Alarms",
        caption: "Countdown to next ring, custom ringtone, and NFC unlock badge.",
      },
      {
        url: "/projects/tapout/02_app_blocker.jpg",
        title: "App Blocker",
        caption: "Quick Focus locks (30m/1h/2h), weekly schedules, and per-app toggles.",
      },
      {
        url: "/projects/tapout/03_statistiche.jpg",
        title: "Statistics",
        caption: "Daily streak in Base; reaction times, focus hours, and 7-day chart in VIP.",
      },
      {
        url: "/projects/tapout/04_impostazioni.jpg",
        title: "Settings",
        caption: "NFC tag pairing, Base vs VIP limits, and guided permissions.",
      },
      {
        url: "/projects/tapout/05_alarm_active_nfc.jpg",
        title: "Active Alarm",
        caption: "Lock-screen ringing view with NFC prompt and emergency exit.",
      },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Android 15", "ML Kit", "NFC", "Room"],
    architectureHighlights: [
      "AudioGuard: locks STREAM_ALARM at 100%, blocks volume-down, survives reboots.",
      "NFC ReaderMode: reads raw UIDs from NTAG, Mifare, and ISO 14443 tags.",
      "Dance Mission: CameraX + ML Kit Pose Detection in RAM; torso-normalized against shaking.",
      "App Blocker: O(1) AccessibilityService overlay + OEM autostart routing (HyperOS, ColorOS, OneUI).",
    ],
    challengesAndSolutions: [
      {
        challenge: "Unlocking the phone for NFC without triggering anti-cheat.",
        solution: "20s Keyguard Safe Pause during biometric unlock while keeping the alarm active.",
      },
      {
        challenge: "Monitoring foreground apps with zero battery drain.",
        solution: "Filtered strictly on TYPE_WINDOW_STATE_CHANGED with in-memory package caching.",
      },
    ],
  },
  {
    slug: "drone-delivery-simulator",
    title: "Drone Delivery Simulator",
    status: "Unfinished",
    summary:
      "Unfinished Unity 3D flight simulator exploring real-time aerodynamics, shifting payload mass, and battery drain.",
    fullDescription:
      "Custom multirotor physics engine modeling drag, inertia changes on payload drop, and motor power draw, paired with procedural missions and seamless level streaming.",
    takeaways:
      "This project was never finished, yet it was one of my most valuable learning experiences. Building it taught me how to use agentic AI effectively—how to structure workflows, split complex tasks, and pick the right agents for each job.",
    category: "simulation",
    categoryLabel: "3D Physics & Simulation",
    featured: true,
    order: 3,
    thumbnailUrl: "/projects/drone-delivery.png",
    screenshots: [
      {
        url: "/projects/drone-delivery.png",
        title: "Multirotor Workbench",
        caption: "Component layout and aerodynamic prop guards in Unity.",
      },
    ],
    tags: ["Unity", "C#", "3D Physics", "HLSL / Shader Graph"],
    architectureHighlights: [
      "Per-tick aerodynamic drag, dynamic center-of-mass shifts, and motor-load battery drain.",
      "Procedural mission pipeline with branching unlocks and loading-free streaming.",
      "Low-latency analog gamepad controls and custom HLSL shaders.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Instant center-of-mass shift on payload release.",
        solution: "Recalculated moment-of-inertia tensors dynamically every physics tick.",
      },
      {
        challenge: "Stutter-free transitions between zones.",
        solution: "Async level streaming with lightweight Shader Graph materials.",
      },
    ],
  },
  {
    slug: "route-2025",
    title: "Route 2025",
    summary:
      "Zero-build web planner computing optimal Scout route dates via interactive heatmaps.",
    fullDescription:
      "Replaces group polls with a 62-day touch calendar, Neon PostgreSQL persistence, and a sliding-window algorithm that finds the highest-attendance continuous date range.",
    takeaways:
      "As my first real project, Route 2025 taught me how to turn my technical skills into practical software that solves a real problem for real people.",
    category: "web-app",
    categoryLabel: "Full-Stack Web App",
    featured: true,
    order: 4,
    thumbnailUrl: "/projects/route2025-results.png",
    screenshots: [
      {
        url: "/projects/route2025-results.png",
        title: "Attendance Heatmap",
        caption: "Optimal continuous interval across participants with 1-click WhatsApp share.",
      },
      {
        url: "/projects/route2025-calendar.png",
        title: "Touch Calendar",
        caption: "62-day mobile grid separating taps (<8 px) from vertical scrolling.",
      },
      {
        url: "/projects/route2025-home.png",
        title: "Multi-Clan Hub",
        caption: "Tenant-isolated groups with live counts and response badges.",
      },
    ],
    tags: ["Node.js", "Express", "PostgreSQL (Neon)", "Vanilla JS", "Vercel"],
    architectureHighlights: [
      "Zero-build HTML5/CSS/JS client for instant loads on weak mountain 3G/4G.",
      "Sliding-window algorithm finding optimal continuous intervals (2–31 days).",
      "Multi-clan isolation on Neon Serverless PostgreSQL with atomic upserts.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Accidental date taps while scrolling on mobile.",
        solution: "Custom touch listener toggling dates only when finger movement is <8 px.",
      },
      {
        challenge: "No single date with 100% attendance.",
        solution: "Sliding window maximizing joint presence and daily average across adjacent days.",
      },
    ],
  },
];
