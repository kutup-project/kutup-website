// English dictionary — the source of truth for the Dictionary shape.
// Strings marked "html:" prefixes in comments may contain inline markup
// (<code>, <a>, <strong>) and are rendered with set:html inside a .rich
// element. {placeholders} are interpolated with fill() from ./config.

const en = {
  site: {
    tagline:
      'An end-to-end encrypted suite you run yourself: Drive, Office, Chat, Mail, Calendar, Photos, Pass and more.',
    description:
      'Kutup is a privacy-first, self-hosted suite: files, documents, chat and meetings, mail, calendar, contacts, photos, maps and passwords. Protected content is encrypted on your device before it reaches a server.',
  },

  nav: {
    features: 'Apps',
    homeApps: 'Kutup Home',
    inference: 'Inference',
    download: 'Get Kutup',
    selfHost: 'Self-host',
    instances: 'Instances',
    docs: 'Docs',
  },

  header: {
    getKutup: 'Get Kutup',
    switchTheme: 'Switch theme',
    switchLanguage: 'Language',
  },

  footer: {
    blurb:
      'An end-to-end encrypted suite you run yourself. Protected content stays ciphertext on the server.',
    product: 'Kutup',
    family: 'More from Kutup',
    resources: 'Resources',
    documentation: 'Documentation',
    releases: 'Releases',
    issues: 'Issues',
    // html: contains the AGPL license link
    license:
      '© {year} Alperen Albayrak. Source licensed <a href="{license}" target="_blank" rel="noopener noreferrer">AGPL-3.0-only</a>.',
    // html: contains the brand-inquiry mailto link
    brand:
      'The Kutup name and three-diamond logo are brand assets, not granted by the AGPL. Brand inquiries: <a href="mailto:{email}">{email}</a>.',
  },

  // One entry per app, in the order of APPS (src/data/apps.ts).
  apps: {
    drive: { name: 'Drive', line: 'Files and folders the server can’t read, with versions, links and shares.' },
    office: { name: 'Office', line: 'Notes, documents, spreadsheets, slides and whiteboards, edited together live.' },
    chat: { name: 'Chat', line: 'Signal-protocol messages between Kutup servers, with media and voice notes.' },
    meetings: { name: 'Meetings', line: 'Encrypted 1:1 calls and meeting links guests can join without an account.' },
    mail: { name: 'Mail', line: 'OpenPGP mail between Kutup users, and to anyone else through your own domain.' },
    calendar: { name: 'Calendar', line: 'Events, invitations and shared calendars, with titles and places encrypted.' },
    contacts: { name: 'Contacts', line: 'One encrypted address book for every app, with groups and vCard.' },
    photos: { name: 'Photos', line: 'Timeline, albums and a map of your photos, with EXIF and places encrypted.' },
    maps: { name: 'Maps', line: 'Lists of places you keep and edit together, saved as encrypted files.' },
    pass: { name: 'Pass', line: 'KeePass vaults in your Drive: TOTP, security report and an SSH agent.' },
  },

  home: {
    hero: {
      badge: 'End-to-end encrypted · self-hosted · federated',
      // html: accent span around the highlighted phrase
      title: 'Your private <span class="text-ice">workspace</span>, on your own server',
      sub: 'Drive, Office, Chat and meetings, Mail, Calendar, Contacts, Photos, Maps and Pass: one suite with one account. Protected content is encrypted on your device before it reaches your server.',
      ctaSelfHost: 'Self-host Kutup',
      ctaDownload: 'Explore the apps',
      screenshotAlt: 'Kutup Drive with folders, documents and photos',
    },
    pillars: [
      {
        title: 'Zero-knowledge server',
        body: 'Keys live on your devices. The server stores ciphertext it can never read: file names and folder trees included.',
      },
      {
        title: 'Collaboration, still encrypted',
        body: 'Notes, office files and whiteboards sync live between people. The relay routes opaque, signed frames and never sees content.',
      },
      {
        title: 'Yours to run & federate',
        body: 'One Docker Compose stack. Share folders, chat and mail across Kutup servers without either backend seeing protected plaintext.',
      },
    ],
    suite: {
      eyebrow: 'The suite',
      title: 'Ten apps, one encrypted account',
      subtitle: 'Every app shares one sign-in, one storage pool and one set of keys. Open any of them from the app switcher.',
    },
    highlights: {
      eyebrow: 'What’s inside',
      title: 'Everyday apps, end-to-end encrypted',
      subtitle: 'One responsive web app for desktop and phone, with light and dark themes.',
      cta: 'See every app in detail',
      items: [
        {
          title: 'Files the server can’t read',
          alt: 'Kutup Drive: folders, documents and photos',
          body: 'Folders, drag-and-drop and resumable uploads, video that streams, version history and a trash. Names and the folder tree are encrypted too. Share with people on any Kutup server, or with a link.',
        },
        {
          title: 'Office files, fully in the browser',
          alt: 'A spreadsheet open in Kutup Office',
          body: 'Word, Excel and PowerPoint files open in OnlyOffice running entirely in your browser, with live co-editing. No document server ever sees them.',
        },
        {
          title: 'Chat on the Signal protocol',
          alt: 'A Kutup Chat conversation with replies, reactions and a photo',
          body: 'Messages between Kutup servers on libsignal with post-quantum key exchange. Replies, reactions, voice notes, polls, live location and disappearing messages. History comes back after you lose a browser.',
        },
        {
          title: 'Mail that stays encrypted',
          alt: 'Kutup Mail inbox with an encrypted conversation open',
          body: 'OpenPGP between Kutup users, by default. Filters, labels, snooze, scheduled and undo send, custom domains and shared mailboxes. Remote images load through a proxy.',
        },
        {
          title: 'A calendar that keeps your plans private',
          alt: 'Kutup Calendar week view with events',
          body: 'Day, week, month and agenda views, recurring events, reminders and invitations. Titles, places and guest lists are encrypted. Add a meeting link to any event.',
        },
        {
          title: 'Photos, with places and dates kept private',
          alt: 'Kutup Photos timeline',
          body: 'A timeline, albums, favourites, a map of where you took them, and a locked hidden album. HEIC, RAW and live photos. Photos are Drive files, so EXIF and locations are encrypted too.',
        },
        {
          title: 'Passwords in a KeePass vault',
          alt: 'Kutup Pass vault with entries and a TOTP code',
          body: 'Vaults are KDBX 4 files in your Drive that still open in KeePassXC. TOTP codes, offline editing, a security report, imports from other managers and an SSH agent in the CLI.',
        },
      ],
    },
    architecture: {
      eyebrow: 'Architecture in 30 seconds',
      title: 'The relay routes ciphertext it can never decrypt',
      subtitle:
        'Every collab frame is encrypted in the browser, signed with a per-device Ed25519 key, and sent through an opaque WebSocket relay.',
      browserA: {
        title: 'Browser A',
        body: 'AEAD-encrypt + sign the update with a per-device Ed25519 key.',
      },
      relay: {
        title: 'Rust relay',
        tag: 'ciphertext only',
        body: 'Verify the signature, route by file, persist and broadcast — bytes unchanged.',
      },
      browserB: {
        title: 'Browser B',
        body: 'Verify, decrypt, and apply. Per-file keys are wrapped by the folder’s keys.',
      },
      // html: contains the docs link
      docsNote:
        'Full key hierarchy, login flow, federation model, and wire spec live in the <a href="{docs}" target="_blank" rel="noopener noreferrer">documentation ↗</a>.',
    },
    family: {
      eyebrow: 'More from Kutup',
      title: 'For your home lab and your GPUs',
      home: {
        badge: 'Early releases',
        title: 'Kutup Home',
        body: 'Simple self-hosted apps for a home server: Drive for plain folders, Books, AI Chat and an AI Gateway, all behind one sign-in. No end-to-end encryption, so they are easy to run and to back up.',
        cta: 'Meet Kutup Home',
        alt: 'Kutup Home AI Chat answering with a local model',
      },
      inference: {
        badge: 'inference.kutup.dev',
        title: 'Kutup Inference',
        body: 'Fast vLLM on AMD Radeon AI PRO R9700: native 4-bit kernels, speculative decoding and recipes measured on real cards, with MXFP4 and FP8 models we quantize and publish on Hugging Face. It runs the models behind Kutup Home AI Chat.',
        cta: 'Visit Kutup Inference ↗',
        models: 'Quantized models on Hugging Face ↗',
        alt: 'The Kutup Inference website',
      },
    },
    stack: {
      eyebrow: 'Built on',
      title: 'A pragmatic, auditable stack',
    },
    ack: {
      lead: 'Inspired by great open-source projects:',
    },
    cta: {
      title: 'Run your own encrypted workspace today',
      // html: inline code
      body: 'Clone the repo, fill in a few secrets, and <code>docker compose up</code>. You’re the only one who can read your data.',
      getStarted: 'Get started',
      viewSource: 'View source ↗',
    },
  },

  features: {
    meta: {
      title: 'Apps',
      description:
        'Drive, Office, Chat, meetings, Mail, Calendar, Contacts, Photos, Maps and Pass: what each Kutup app does and what stays encrypted.',
    },
    hero: {
      eyebrow: 'Apps',
      title: 'Everything encrypted, nothing compromised',
      sub: 'Each app below runs in the same web app, with the same account and keys. Here is what each one does today, and what the server can and can’t see.',
    },
    serverSees: 'What the server sees',
    sections: [
      {
        id: 'drive',
        eyebrow: 'Drive',
        title: 'Files and folders the server can’t read',
        alt: 'Kutup Drive file browser',
        points: [
          'Folders, drag-and-drop and resumable uploads, whole folders included. Video and audio stream with seeking.',
          'Version history on every file, a trash with restore and 30-day retention.',
          'Share with people on any Kutup server with roles, or with a link that can have a password.',
          'Search with filters and keyboard shortcuts throughout.',
        ],
        sees: 'Sizes, timing, your quota and who shares with whom. Never names, types or contents.',
      },
      {
        id: 'office',
        eyebrow: 'Office',
        title: 'Notes, documents, sheets, slides, whiteboards',
        alt: 'Spreadsheet in Kutup Office',
        points: [
          'Word, Excel and PowerPoint files open in OnlyOffice running entirely in your browser, with live co-editing and presence.',
          'Markdown notes and code with live cursors: math, Mermaid diagrams, callouts and [[links]] between files.',
          'Excalidraw whiteboards that sync live.',
          'Every file keeps its versions: open History in any editor and restore.',
        ],
        sees: 'Opaque, signed frames to relay. Every edit is encrypted before it leaves the browser.',
      },
      {
        id: 'chat',
        eyebrow: 'Chat',
        title: 'Signal-protocol messages between servers',
        alt: 'Kutup Chat conversation',
        points: [
          '1:1 chats and Note to Self on libsignal with post-quantum key exchange, between users on different Kutup servers.',
          'Replies, reactions, edits, read receipts, typing, disappearing messages and private search on your device.',
          'Photos, files, voice notes, polls, stickers, link previews, a place or live location.',
          'An encrypted backup restores your history after you lose a browser.',
        ],
        sees: 'Routing, timing and sizes. Delivery between contacts is sealed.',
      },
      {
        id: 'meetings',
        eyebrow: 'Meetings',
        title: 'Calls and meetings, encrypted in the browser',
        alt: 'A Kutup meeting with participants',
        points: [
          '1:1 voice and video calls straight between browsers, set up through the encrypted chat.',
          'Meeting links anyone can join, with or without an account: waiting room, co-hosts, mute, remove and lock.',
          'Screen sharing, a people panel, and the chat beside the video.',
          'Schedule a meeting from Calendar and the link goes in the event.',
        ],
        sees: 'Room ids and anonymous participant tags. Media is encrypted frame by frame, so the meeting server can’t watch.',
      },
      {
        id: 'mail',
        eyebrow: 'Mail',
        title: 'Encrypted mail, with your own domain',
        alt: 'Kutup Mail inbox',
        points: [
          'OpenPGP between Kutup users by default; with outside users through WKD and Autocrypt key discovery.',
          'Folders, labels, filters and Sieve rules, block and allow lists, snooze, scheduled and undo send.',
          'Auto-reply, forwarding, custom domains, shared mailboxes and groups.',
          'Remote images through a proxy; body search runs in your browser.',
        ],
        sees: 'Subject, from, to and cc, like any mail server. Bodies and attachments are encrypted; mail from outside is encrypted as it arrives.',
      },
      {
        id: 'calendar',
        eyebrow: 'Calendar',
        title: 'Plans only your guests can read',
        alt: 'Kutup Calendar week view',
        points: [
          'Day, week, month and agenda views, time zones, a second zone and holidays.',
          'Recurring events, reminders, .ics import and export, and calendar feeds.',
          'Share calendars with roles, or as a public or busy/free link.',
          'Invitations over Mail, and a meeting link on any event.',
        ],
        sees: 'Times, repeat rules and reminder settings. Titles, descriptions, places and guests are encrypted.',
      },
      {
        id: 'contacts',
        eyebrow: 'Contacts',
        title: 'One address book for every app',
        alt: 'Kutup Contacts',
        points: [
          'One encrypted address book that Mail, Chat and Drive all use.',
          'Groups, and vCard import and export.',
          'Pinned PGP keys, and “Save to contacts” from Chat, Mail and Drive.',
        ],
        sees: 'Names and email addresses, signed by your account. Everything else is sealed.',
      },
      {
        id: 'photos',
        eyebrow: 'Photos',
        title: 'Your photos, your places, your eyes only',
        alt: 'Kutup Photos timeline',
        points: [
          'A timeline, albums, favourites, an archive and a hidden album behind a lock.',
          'A map of the places you took them, search, duplicates and large files.',
          'HEIC, RAW and live photos, and simple edits.',
          'Share albums with people or with a public link.',
        ],
        sees: 'Sizes and timing. Photos, EXIF data and locations are encrypted Drive files.',
      },
      {
        id: 'maps',
        eyebrow: 'Maps',
        title: 'Lists of places, kept together',
        alt: 'Kutup Maps with a list of places',
        points: [
          'Pin places into lists and edit them live with others.',
          'KML and GPX import and export, and send a place to a chat.',
          'Lists are encrypted files in your Drive.',
        ],
        sees: 'Nothing of your lists. Loading map tiles shows the area you view to the tile server, or only to your Kutup server if its proxy is on.',
      },
      {
        id: 'pass',
        eyebrow: 'Pass',
        title: 'A password manager on KeePass',
        alt: 'Kutup Pass vault',
        points: [
          'Vaults are KeePass (KDBX 4) files in your Drive and still open in KeePassXC.',
          'TOTP codes, attachments, entry history, site icons and a password generator.',
          'Offline editing that merges, a PIN and device lock, a security report and CSV imports.',
          'An SSH agent for the keys in your vaults, in the CLI.',
        ],
        sees: 'An encrypted file in your Drive, nothing more.',
      },
      {
        id: 'account',
        eyebrow: 'Account',
        title: 'You hold the only keys',
        alt: 'Kutup Account security settings',
        points: [
          'A 24-word recovery phrase that never leaves your device, and optional two-factor sign-in.',
          'Devices and sessions you can revoke one by one, and a log of security events.',
          'One storage pool for every app, with a page to free up space.',
          'An admin area for users, invitations, federation, mail domains and limits.',
        ],
        sees: 'Your account, sessions and usage. Unwrapped keys exist only on your devices.',
      },
    ],
    federation: {
      eyebrow: 'Federation',
      title: 'Share across servers without sharing trust',
      subtitle:
        'Share Drive folders, chat and send mail across Kutup instances. Both backends route ciphertext; neither receives protected plaintext.',
      // html: inline code
      body: 'Drive and Chat share one authenticated federation identity, peer policy, retry pipeline, and audit surface. Feature-specific encrypted payloads remain separate, and the encryption boundary doesn’t move when a second server is involved.',
    },
    cli: {
      eyebrow: 'Command line',
      title: 'The same E2EE primitives, in your shell',
      subtitle:
        'kutup is a Rust CLI to register, sign in, list, upload, download, sync, share, manage versions, devices and two-factor sign-in, and run an SSH agent for your vaults. End to end encrypted; the server only sees ciphertext.',
      install: 'Install (Linux and macOS)',
      installNote:
        'Installs the newest release from GitHub Releases and checks its SHA-256 first. Windows: install-cli.ps1 in PowerShell. Or build from source with Cargo.',
      workflows: 'Common workflows',
      standoutTitle: 'Files bigger than your RAM',
      // html: inline code
      standoutBody:
        'The CLI seals files in 4 MiB blocks with a signed manifest, keeps only a few blocks in memory and resumes an interrupted upload where the server stopped. File size is bounded by disk, not RAM — ISOs, raw video, datasets.',
    },
    cta: {
      title: 'Ready to try it?',
      readDocs: 'Read the docs ↗',
    },
  },

  download: {
    meta: {
      title: 'Get Kutup',
      description:
        'Use Kutup in any browser on your own server today. Native apps for phones are planned; the CLI is released.',
    },
    hero: {
      eyebrow: 'Get Kutup',
      title: 'Use Kutup today, in any browser',
      sub: 'The web app is the complete Kutup on desktop and phone: every app, every feature. Native apps come next.',
      badge: 'Pre-release — no stable v1 yet',
    },
    web: {
      eyebrow: 'Available now',
      title: 'The web app',
      body: 'Every app — Drive, Office, Chat and meetings, Mail, Calendar, Contacts, Photos, Maps, Pass — in one responsive web app that ships with every Kutup server. Add it to your phone’s home screen.',
      cta: 'Self-host Kutup',
      instances: 'Find a server',
    },
    mobile: {
      eyebrow: 'Planned',
      title: 'iOS & Android apps',
      body: 'Each product gets its own native app: Kutup Drive, Chat, Photos and Mail first. They are planned, not yet built.',
      apps: ['Kutup Drive', 'Kutup Chat', 'Kutup Photos', 'Kutup Mail'],
    },
    desktop: {
      eyebrow: 'Later',
      title: 'Desktop',
      body: 'A desktop app comes after the phone apps. Until then the web app works in any modern browser, and the CLI syncs folders.',
    },
    cli: {
      eyebrow: 'Command line',
      title: 'Install the CLI',
      subtitle:
        'End-to-end encrypted file operations from your shell — including uploads larger than the browser handles well.',
      linux: 'Linux and macOS',
      windows: 'Windows (PowerShell)',
      fromSource: 'From source (Rust ≥ 1.91)',
      // html: contains the releases link
      binaryNote:
        'The scripts install the newest release from <a href="{releases}" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a> and check its SHA-256 before installing; neither needs root. Builds exist for Linux x86-64/ARM64, macOS Intel and Apple Silicon, and Windows x86-64.',
    },
  },

  homeApps: {
    meta: {
      title: 'Kutup Home',
      description:
        'Kutup Home: simple self-hosted apps for a home server — Drive, Books, AI Chat, AI Gateway, Account and Crawl — behind one sign-in. Early releases you install with one command; Drive is still in development.',
    },
    hero: {
      eyebrow: 'Kutup Home',
      title: 'Apps for your home server',
      sub: 'The home editions of Kutup: plain, fast, easy-to-run apps for the things a home lab needs. They share one sign-in and the same look as Kutup, without end-to-end encryption, so your files stay plain files you can back up with anything.',
      badge: 'Early releases (0.1) · Drive still in development',
    },
    compare: {
      title: 'Kutup or Kutup Home?',
      kutup: {
        title: 'Kutup',
        body: 'End-to-end encrypted. For data you share across servers, or keep on a server you don’t fully trust.',
      },
      home: {
        title: 'Kutup Home',
        body: 'Not encrypted end to end. For your own machine at home: plain folders, simple backups, local AI.',
      },
    },
    common: {
      title: 'Built the same way',
      points: [
        'Rust servers with SQLite and a static web app: one small binary per app.',
        'One sign-in for every app through Kutup Home Account: passkeys, passphrase and TOTP.',
        'English and Turkish, light and dark, phone and desktop.',
      ],
      // html: contains the koru link
      proxy: 'They run behind <a href="{koru}" target="_blank" rel="noopener noreferrer">koru ↗</a>, an open-source web application firewall and reverse proxy.',
    },
    apps: [
      {
        id: 'account',
        name: 'Account',
        title: 'One sign-in for every home app',
        alt: 'Kutup Home Account with the status of the home apps',
        points: [
          'Passkeys, or a passphrase with TOTP.',
          'An OpenID Connect provider for the other apps, and a gate for apps without their own sign-in.',
          'A start page with the status and uptime of every service.',
        ],
      },
      {
        id: 'drive',
        name: 'Drive',
        title: 'Kutup Drive’s interface on plain folders',
        alt: 'Kutup Home Drive with folders and photos',
        points: [
          'Your files stay ordinary files in ordinary folders on disk.',
          'Versions of every file, resumable uploads, trash, shares and links.',
          'Photos and videos play in the browser; WebDAV for desktops and phones.',
        ],
      },
      {
        id: 'ai-chat',
        name: 'AI Chat',
        title: 'Chat with your own models',
        alt: 'Kutup Home AI Chat answering a question',
        points: [
          'A chat app for any OpenAI-compatible server, such as Kutup Inference.',
          'Web search and page reading as tools, with sources.',
          'Conversations stay on your server.',
        ],
      },
      {
        id: 'ai-gateway',
        name: 'AI Gateway',
        title: 'One door to your models',
        alt: 'Kutup Home AI Gateway with keys and usage',
        points: [
          'An OpenAI-compatible gateway with a key for each person or app.',
          'Session slots with a fair queue, so a few GPUs serve a whole household.',
          'A usage log and an admin page.',
        ],
      },
      {
        id: 'books',
        name: 'Books',
        title: 'Your library, in the browser',
        alt: 'Kutup Home Books library',
        points: [
          'EPUB, PDF and CBZ, read in the browser.',
          'OPDS for reader apps, and KOReader progress sync.',
          'Categories from your folders, series, search and covers; metadata fixed in the files themselves.',
        ],
      },
      {
        id: 'crawl',
        name: 'Crawl',
        title: 'A web reader for AI tools',
        alt: '',
        points: [
          'Scrape, search, map and crawl behind a Firecrawl-compatible API.',
          'Pages to clean Markdown; PDFs to text.',
          'A browser only when a page needs one.',
        ],
      },
    ],
    install: {
      source: 'Source, Docker image and docs ↗',
      notYet: 'In development, not released yet',
    },
    status: {
      title: 'Install',
      body: 'Each app installs with one command on Linux with systemd: it downloads the release for your machine (x86-64 or ARM64), checks its SHA-256 and sets up the service. Run it again to upgrade; the database is backed up first. In a clone, sudo ./install.sh builds that commit with Docker instead.',
      docker: 'Every app also has a container image for amd64 and arm64 on ghcr.io, and a Docker Compose example in its repository.',
      early: 'Version 0.1: used every day on its author’s home lab, but young and not audited.',
      repos: 'All repositories ↗',
    },
  },

  selfHost: {
    meta: {
      title: 'Self-hosting',
      description:
        'Run your own Kutup instance with Docker Compose. Prerequisites, configuration, TLS, backups, and hardening.',
    },
    hero: {
      eyebrow: 'Self-hosting',
      title: 'Run your own Kutup in minutes',
      sub: 'Kutup is self-hosted by design. A production deployment is a Docker Compose stack — backend, database, encrypted storage, and Nginx. Here’s the quick start; the full guide lives in the docs.',
      ctaDocs: 'Full self-hosting docs ↗',
      ctaRepo: 'View the repo ↗',
    },
    prereqs: {
      title: 'Prerequisites',
      items: [
        'Docker 24+ and Docker Compose v2 (the docker compose command).',
        'A Linux server with at least 1 GB of RAM.',
        'A domain name — required for HTTPS and for federation to work correctly.',
      ],
    },
    steps: {
      clone: {
        title: '1. Clone and configure',
        intro: 'Clone the repo and create your environment file:',
        // html: inline code
        envIntro:
          'Edit <code>.env</code> and fill in every value with strong secrets:',
        // html: inline code
        s3Note:
          'Compose injects the S3 credentials into SeaweedFS and the backend; there is no second credential file to edit.',
      },
      start: {
        title: '2. Start the stack',
        intro:
          'Build and launch all services — Postgres, SeaweedFS, backend, frontend, and Nginx:',
      },
      login: {
        title: '3. First login',
        intro:
          'Find the admin bootstrap confirmation in the logs, then open your domain and log in:',
        // html: <strong>
        note: 'On first login you’ll generate your <strong>24-word recovery phrase</strong> (write it down — it’s the only way to recover your account and is never sent to the server) and can optionally enable 2FA.',
      },
      tls: {
        title: '4. Add TLS',
        // html: inline code
        intro:
          'The bundled Nginx already requires TLS. Issue a certificate, place <code>fullchain.pem</code> and <code>privkey.pem</code> in <code>nginx/certs/</code>, and restart or reload Nginx:',
      },
    },
    operating: {
      title: 'Operating your instance',
      cards: [
        {
          title: 'Backups',
          // html-capable
          body: 'Dump PostgreSQL and archive the SeaweedFS data dirs. The file chunks are ciphertext only — a stolen backup is useless without user keys.',
        },
        {
          title: 'Updating',
          body: '<code>git pull</code> then <code>docker compose up -d --build</code>. Database migrations run automatically on backend startup.',
        },
        {
          title: 'Reverse proxy',
          body: 'Already running Nginx or Caddy? Bind the stack to <code>127.0.0.1:8080</code> and proxy to it (disable request buffering for large uploads).',
        },
        {
          title: 'Hardening',
          body: 'Change every secret, expose only the public TLS edge, and generate <code>JWT_SECRET</code> with <code>openssl rand -hex 64</code>. Keep the backend unreachable except through Nginx and protect the break-glass admin.',
        },
      ],
      // html: contains the docs link
      docsNote:
        'Office editing works in the default Compose build without DocumentServer or manual installation. For durable SeaweedFS metadata, retention, quotas, federation, and backup/restore requirements, see the <a href="{docs}" target="_blank" rel="noopener noreferrer">documentation ↗</a>.',
    },
    cta: {
      title: 'Already running Kutup?',
      body: 'List your server in the public instance directory so others can find it.',
      browse: 'Browse instances',
      submit: 'Submit your instance ↗',
    },
  },

  instances: {
    meta: {
      title: 'Public instances',
      description:
        'A directory of community-run Kutup servers you can sign up to — or host your own.',
    },
    hero: {
      eyebrow: 'Public instances',
      title: 'Find a Kutup server to join',
      sub: 'Because Kutup encrypts protected content on your device, an instance you don’t operate cannot read your files or messages. Pick a community-run server, or run your own for full control.',
    },
    trust: {
      title: 'A note on trust',
      body: 'Listing here is community-submitted and not an endorsement. Operators can’t read your content, but they do control availability and uptime. For sensitive or long-term data, self-hosting is the strongest guarantee.',
    },
    filter: {
      emptyTitle: 'No public instances listed yet',
      emptyBody:
        'Kutup is self-hosted by design and currently pre-release. Run your own server in minutes, or list yours here for others to find.',
      hostYourOwn: 'Host your own',
      submit: 'Submit your instance ↗',
      searchPlaceholder: 'Search instances…',
      allRegions: 'all',
      signups: {
        open: 'Open signups',
        invite: 'Invite only',
        closed: 'Closed',
      },
      noMatch: 'No instances match your filter.',
    },
  },

  notFound: {
    metaTitle: 'Page not found',
    metaDescription: 'The page you were looking for doesn’t exist.',
    title: 'This page is encrypted beyond recovery',
    body: 'We couldn’t find what you were looking for. It may have moved, or never existed.',
    home: 'Back home',
    features: 'Browse features',
  },

  copy: {
    label: 'Copy',
    copied: '✓ Copied',
  },
}

export default en
