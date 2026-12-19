export type ProductLinkKind = 'npm' | 'site' | 'github'

export type ApplePlatform = 'macOS' | 'iOS'

export interface ProductAppPages {
  platform: ApplePlatform
  slug: string
  overviewPath: string
  privacyPath: string
  supportPath: string
}

export interface ProductItem {
  name: string
  url: string
  description: string
  linkKind: ProductLinkKind
  appleApp?: ProductAppPages
}

export const PRODUCT_LIBRARIES: ProductItem[] = [
  {
    name: '@eklabdev/regexid',
    url: 'https://www.npmjs.com/package/@eklabdev/regexid',
    description:
      'A deterministic, lexicographic regex match generator for fixed-length patterns. Generate predictable sequences of regex matches with support for literal and ranged character sets, making it perfect for testing, data generation, and pattern matching applications.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/loggerts4',
    url: 'https://www.npmjs.com/package/@eklabdev/loggerts4',
    description:
      'A modular and extensible TypeScript logging library with multiple channels, log levels, and stage 2 decorators. Supports both synchronous and asynchronous logging with built-in console and file channels, plus extensible custom channel support.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/blingts4',
    url: 'https://www.npmjs.com/package/@eklabdev/blingts4',
    description:
      'A TypeScript decorators library providing class and method manipulation, caching, and error handling utilities built for TypeScript 4+ projects.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/gochan',
    url: 'https://www.npmjs.com/package/@eklabdev/gochan',
    description:
      'A channel-based communication library inspired by Go channels, bringing goroutine-like concurrency patterns, shared channels, and worker pools to JavaScript and TypeScript.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/bling',
    url: 'https://www.npmjs.com/package/@eklabdev/bling',
    description:
      'A TypeScript decorators library offering class and method utilities for singletons, scheduling, caching, error handling, and common development patterns.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/dotjson',
    url: 'https://www.npmjs.com/package/@eklabdev/dotjson',
    description:
      'A TypeScript library for converting between nested JSON objects and dot notation representations, with deep structural comparison and get/set helpers.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/superset',
    url: 'https://www.npmjs.com/package/@eklabdev/superset',
    description:
      'Enhanced Set and Map implementations in TypeScript with immutable operations, functional utilities (map, filter, reduce), and advanced set operations.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/logger',
    url: 'https://www.npmjs.com/package/@eklabdev/logger',
    description:
      'A modular and extensible TypeScript logging library with multiple log levels, synchronous and asynchronous channels, built-in console/file outputs, and method decorators.',
    linkKind: 'npm',
  },
  {
    name: '@eklabdev/dfsm',
    url: 'https://github.com/EklabDev/dfsm',
    description:
      'A polyglot, XState-aligned Durable Finite State Machine and Saga workflow orchestration framework using a canonical YAML specification across TypeScript, Java, C#, Go, Rust, and Python.',
    linkKind: 'github',
  },
  {
    name: '@eklabdev/fix-swift-forge',
    url: 'https://github.com/EklabDev/FixSwiftForge',
    description:
      'A TypeScript-first financial messaging toolkit covering FIX protocol, SWIFT MT (ISO 15022), and SWIFT MX (ISO 20022) to parse, validate, build, convert, and mask messages.',
    linkKind: 'github',
  },
]

export const PRODUCT_TOOLS: ProductItem[] = [
  {
    name: 'EvenBetterSnap',
    url: 'https://github.com/EklabDev/EvenBetterSnapTool',
    description:
      'A native macOS menu bar window manager with linked pane resizing, portrait monitor row layouts, a per-display layout island and saved grid overlay, and Snap Assist.',
    linkKind: 'github',
    appleApp: {
      platform: 'macOS',
      slug: 'evenbettersnap',
      overviewPath: '/products/evenbettersnap',
      privacyPath: '/products/evenbettersnap/privacy',
      supportPath: '/products/evenbettersnap/support',
    },
  },
  {
    name: 'iOS Traffic Inspector',
    url: 'https://github.com/EklabDev/iOSWebProxyFilter',
    description:
      'An on-device iOS local-VPN traffic inspector built with NEPacketTunnelProvider that extracts DNS and TLS SNI hostnames, logs connections locally, and enforces allow/block rules.',
    linkKind: 'github',
    appleApp: {
      platform: 'iOS',
      slug: 'ios-traffic-inspector',
      overviewPath: '/products/ios-traffic-inspector',
      privacyPath: '/products/ios-traffic-inspector/privacy',
      supportPath: '/products/ios-traffic-inspector/support',
    },
  },
  {
    name: 'EKTools',
    url: 'https://ektool.eklab.xyz',
    description:
      'A comprehensive web toolkit and MCP server (Mini CyberChef) for developers and hobbyists to run data transformations and utilities directly in the browser or from AI agents.',
    linkKind: 'site',
  },
  {
    name: 'EKTools Image Backend',
    url: 'https://github.com/EklabDev/EKtools-image',
    description:
      'A FastAPI image processing backend for EKTools providing PNG-to-SVG vectorization, SVG-to-PNG rasterization, and automated background removal.',
    linkKind: 'github',
  },
  {
    name: 'OpenDagger',
    url: 'https://opendagger.eklab.xyz',
    description:
      'An open YAML standard and CLI for documenting database design — OpenAPI/Swagger for databases. Capture personas, use cases, workflows, entities, and relations in one reviewable document.',
    linkKind: 'site',
  },
  {
    name: 'Altman',
    url: 'https://github.com/EklabDev/altman',
    description:
      'A 100% offline, local-first HTTP/HTTPS API client for Visual Studio Code built as a cloud-free Postman alternative for high-security and enterprise environments.',
    linkKind: 'github',
  },
  {
    name: 'BetterThanCopilot',
    url: 'https://github.com/EklabDev/BetterThanCopilot',
    description:
      'A Cursor-like Composer and Autonomous Agent extension inside VS Code powered by GitHub Copilot, featuring Hybrid Graph-RAG, Plan & Agent Modes, and MCP Tools.',
    linkKind: 'github',
  },
  {
    name: 'FTMRSAViewer',
    url: 'https://github.com/EklabDev/FTMRSAViewer',
    description:
      'A VS Code extension and CLI to parse and visualize IBM FTM / RSA UML2/XMI state machines with model checks and Mermaid, Markdown, and JSON exports.',
    linkKind: 'github',
  },
  {
    name: 'VibeQuiz',
    url: 'https://github.com/EklabDev/vibequiz',
    description:
      'A VS Code extension that turns your current git diff into a multiple-choice quiz and gates GitHub pull request creation on a passing score.',
    linkKind: 'github',
  },
  {
    name: 'VectorClient',
    url: 'https://github.com/EklabDev/vectorclient',
    description:
      'An API gateway for AI-powered workflows. Create API keys, route requests, inspect call history, and integrate with vector databases and drop-in web channels.',
    linkKind: 'github',
  },
  {
    name: 'Weaviate Collections Explorer',
    url: 'https://github.com/EklabDev/weviateview',
    description:
      'An Electron desktop application to browse Weaviate schemas, run BM25, vector, and hybrid search, and create, edit, or delete objects.',
    linkKind: 'github',
  },
  {
    name: 'Android Ad Blocker',
    url: 'https://github.com/EklabDev/AndroidAdBlocker',
    description:
      'An on-device Android request inspector that intercepts web requests, sorts traffic by hostname, route, and type, and applies granular allow or deny rules.',
    linkKind: 'github',
  },
  {
    name: 'Receipt Scanner',
    url: 'https://github.com/EklabDev/receipt-n8n',
    description:
      'A mobile-first PWA backed by self-hosted n8n workflows for capturing receipt photos, tracking GPS business mileage, and organizing Gmail bills in Google Sheets and Drive.',
    linkKind: 'github',
  },
  {
    name: 'EKMBTI',
    url: 'https://github.com/EklabDev/EKMBTI',
    description:
      'A localized, client-side MBTI personality test web app built for offline sales booth use with local progress persistence and zero server data storage.',
    linkKind: 'github',
  },
  {
    name: 'jdkvm',
    url: 'https://github.com/EklabDev/jdkvm',
    description:
      'A cross-platform, user-local JDK version manager (nvm-style) that installs Eclipse Temurin builds and switches JAVA_HOME in the current terminal without admin privileges.',
    linkKind: 'github',
  },
  {
    name: 'hictopswapper',
    url: 'https://github.com/EklabDev/alternative-hictopswapper',
    description:
      'An AMS-safe Bambu Lab plate-swap 3MF concatenator that merges sliced plates into one continuous print while preserving AMS filament maps, colors, and tray IDs.',
    linkKind: 'github',
  },
]

export function productCtaLabel(linkKind: ProductLinkKind): string {
  switch (linkKind) {
    case 'npm':
      return 'View on npm'
    case 'github':
      return 'View on GitHub'
    case 'site':
      return 'Visit Tool'
  }
}
