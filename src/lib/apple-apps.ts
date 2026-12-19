export interface AppleAppFaq {
  question: string
  answer: string
}

export interface AppleAppFeature {
  title: string
  description: string
}

export interface AppleAppDefinition {
  slug: string
  name: string
  subtitle: string
  platform: 'macOS' | 'iOS'
  minimumOs: string
  bundleId: string
  githubUrl: string
  issuesUrl: string
  summary: string
  features: AppleAppFeature[]
  permissions: {
    name: string
    reason: string
  }[]
  privacy: {
    lastUpdated: string
    summary: string
    dataCollection: string
    localStorage: string
    networkUsage: string
    dataDeletion: string
  }
  support: {
    setupSteps: string[]
    faqs: AppleAppFaq[]
  }
}

export const APPLE_APPS: AppleAppDefinition[] = [
  {
    slug: 'evenbettersnap',
    name: 'EvenBetterSnap',
    subtitle: 'Native macOS Menu Bar Window Manager',
    platform: 'macOS',
    minimumOs: 'macOS 13 Ventura or later (Apple silicon & Intel)',
    bundleId: 'app.evenbettersnap.EvenBetterSnap',
    githubUrl: 'https://github.com/EklabDev/EvenBetterSnapTool',
    issuesUrl: 'https://github.com/EklabDev/EvenBetterSnapTool/issues',
    summary:
      'EvenBetterSnap is a lightweight native macOS menu bar window manager designed for multi-window productivity and portrait displays. Snap windows to halves, quarters, or custom grids, resize adjacent snapped windows together with linked splitters, and save layouts per display.',
    features: [
      {
        title: 'Linked Window Resizing',
        description:
          'Windows snapped side-by-side or stacked are linked like split panes. Drag the shared edge or divider handle—or use keyboard shortcuts—to resize a window while neighboring windows smoothly adjust to fill the remaining space.',
      },
      {
        title: 'Portrait Monitor First-Class Support',
        description:
          'Offers 2, 3, and 4 row layouts on every display. On portrait monitors, edge snapping and shortcuts adapt naturally to horizontal rows and top/bottom halves.',
      },
      {
        title: 'Per-Display Layout Island & Saved Grids',
        description:
          'Drag a window to the top center of any monitor to choose from built-in or custom layouts. Each display remembers its own layout by display UUID.',
      },
      {
        title: 'Snap Assist Without Screen Recording',
        description:
          'After snapping a window into a grid slot, empty slots offer a list of open windows by app icon and title—no window thumbnails and no Screen Recording permission required.',
      },
      {
        title: 'Custom Layout Editor & Shortcuts',
        description:
          'Create your own reusable window zone layouts and control window sizing and gaps directly from the menu bar or keyboard.',
      },
    ],
    permissions: [
      {
        name: 'Accessibility (macOS Privacy & Security)',
        reason:
          'Required by macOS so EvenBetterSnap can read window positions and move or resize windows of other applications when you snap or drag divider handles.',
      },
    ],
    privacy: {
      lastUpdated: 'December 19, 2026',
      summary:
        'EvenBetterSnap does not collect, store, transmit, or sell any personal data. All window management operates 100% locally on your Mac.',
      dataCollection:
        'EvenBetterSnap collects zero personal data, zero usage analytics, zero crash telemetry, and includes no third-party advertising or tracking SDKs.',
      localStorage:
        'Your saved display layouts, custom grid configurations, and app preferences are stored exclusively on your device using standard macOS UserDefaults.',
      networkUsage:
        'EvenBetterSnap does not transmit any data over the network and does not require an internet connection to function. It never requests Screen Recording permission and never captures screenshots or window pixel contents.',
      dataDeletion:
        'You can clear saved per-display layouts at any time from the menu bar (Saved Layouts → Clear / Clear All). Uninstalling the app and removing its preferences file removes all locally stored settings.',
    },
    support: {
      setupSteps: [
        'Launch EvenBetterSnap from your Applications folder; its icon will appear in the macOS menu bar.',
        'When prompted on first launch, grant Accessibility access in System Settings → Privacy & Security → Accessibility.',
        'Drag any window to a screen edge, corner, or the top center of a display to snap it into place.',
      ],
      faqs: [
        {
          question: 'Why does EvenBetterSnap ask for Accessibility permission?',
          answer:
            'macOS requires Accessibility permission for any window manager to inspect window frames and move or resize windows belonging to other apps. EvenBetterSnap does not read text input or capture screen content.',
        },
        {
          question: 'Does EvenBetterSnap require Screen Recording permission?',
          answer:
            'No. Snap Assist displays application icons and window titles only, so Screen Recording permission is never requested.',
        },
        {
          question: 'How do I change or clear a saved display layout?',
          answer:
            'While dragging a window near the top center of a display with a saved layout, hover over the Clear layout island for one second, or open Menu Bar → Saved Layouts to clear individual displays or all displays.',
        },
        {
          question: 'How do I report a bug or request a feature?',
          answer:
            'Email us at edward.wong@eklab.xyz or open an issue on the EvenBetterSnap GitHub repository with your macOS version and display setup.',
        },
      ],
    },
  },
  {
    slug: 'ios-traffic-inspector',
    name: 'iOS Traffic Inspector',
    subtitle: 'On-Device Local VPN Network Traffic Inspector',
    platform: 'iOS',
    minimumOs: 'iOS 16.0 or later (Physical iPhone or iPad)',
    bundleId: 'dev.eklab.adblocker',
    githubUrl: 'https://github.com/EklabDev/iOSWebProxyFilter',
    issuesUrl: 'https://github.com/EklabDev/iOSWebProxyFilter/issues',
    summary:
      'iOS Traffic Inspector is an on-device local VPN traffic inspection and rule-filtering utility for iOS. Built with Apple Network Extension (NEPacketTunnelProvider), it inspects IPv4 DNS queries and TLS SNI hostnames directly on your device, logs connections locally, and enforces your custom allow and block rules.',
    features: [
      {
        title: '100% On-Device Packet Inspection',
        description:
          'All packet parsing, hostname extraction (DNS queries and TLS SNI), and rule matching happen locally inside an iOS Network Extension—nothing is routed through external VPN servers.',
      },
      {
        title: 'Granular Allow & Block Rule Engine',
        description:
          'Define prioritized rules by hostname, host suffix, IP/CIDR, or traffic type. Rules are evaluated in ascending priority order (first match wins, fail-open by default).',
      },
      {
        title: 'Live Connection Logging',
        description:
          'Browse inspected connections and rule matches across Home, Connections, Rules, and Apps tabs backed by a local SQLite store.',
      },
      {
        title: 'Live Rule Updates Without Reconnecting',
        description:
          'Edit, enable, or disable filtering rules while the local tunnel is active; the extension polls rule changes automatically via the shared App Group database.',
      },
    ],
    permissions: [
      {
        name: 'VPN Configuration / Network Extension (NEPacketTunnelProvider)',
        reason:
          'Required by iOS to create a local loopback tunnel on your device so IPv4 traffic can be inspected and matched against your user-defined allow/block rules locally.',
      },
    ],
    privacy: {
      lastUpdated: 'December 19, 2026',
      summary:
        'iOS Traffic Inspector processes all network packets strictly on your device. No browsing history, DNS queries, connection logs, or rules are ever uploaded to EKLab or any third party.',
      dataCollection:
        'iOS Traffic Inspector does not collect personal information, account data, device identifiers, analytics, or crash reports. There are no third-party advertising or tracking SDKs.',
      localStorage:
        'Your filtering rules and recent connection logs are stored exclusively on your device in a local SQLite database inside the app’s private App Group container (group.dev.eklab.adblocker).',
      networkUsage:
        'The local VPN tunnel operates entirely on-device and does not proxy your traffic through any EKLab server. Allowed outbound traffic connects directly to its destination, and DNS requests are relayed to the configured upstream DNS resolver.',
      dataDeletion:
        'You can clear connection logs and delete rules directly inside the app at any time. Deleting the app from your iOS device permanently removes the local SQLite database and VPN configuration.',
    },
    support: {
      setupSteps: [
        'Install iOS Traffic Inspector on a physical iOS device (Network Extensions are not supported in the iOS Simulator).',
        'Open the app and tap Start on the Home tab to allow iOS to add the local VPN configuration.',
        'Review live connection entries in the Connections tab and add allow or block rules in the Rules tab.',
      ],
      faqs: [
        {
          question: 'Does iOS Traffic Inspector send my internet traffic to a remote VPN server?',
          answer:
            'No. It uses a local-only NEPacketTunnelProvider on your device. All inspection and filtering happen locally on your iPhone or iPad, and no logs are uploaded.',
        },
        {
          question: 'Why are some DNS-over-HTTPS (DoH) or QUIC connections not showing hostnames?',
          answer:
            'Encrypted DNS (DoH/DoT) queries are not visible to a standard DNS parser. You can enable the Block QUIC toggle (UDP/443) and use TLS SNI-based HOST or HOST_SUFFIX rules for broader visibility.',
        },
        {
          question: 'Can I turn off filtering at any time?',
          answer:
            'Yes. Toggle the local tunnel off from the Home tab in the app, or disable it from iOS Settings → General → VPN & Device Management.',
        },
        {
          question: 'How can I get help or report an issue?',
          answer:
            'Contact EKLab support at edward.wong@eklab.xyz or submit an issue on the iOS Traffic Inspector GitHub repository.',
        },
      ],
    },
  },
]

export function getAppleAppBySlug(slug: string): AppleAppDefinition | undefined {
  return APPLE_APPS.find((app) => app.slug === slug)
}

export function getAppleAppStaticPaths(): string[] {
  return APPLE_APPS.flatMap((app) => [
    `/products/${app.slug}`,
    `/products/${app.slug}/privacy`,
    `/products/${app.slug}/support`,
  ])
}
