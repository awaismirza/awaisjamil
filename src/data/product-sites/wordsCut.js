import release from '../../../public/wordscut/updates-arm64.json' with { type: 'json' }
import { Cpu, FileVideo, GitBranch, Scissors, ShieldCheck, Type } from 'lucide-react'

const checkoutUrl = (import.meta.env?.VITE_WORDSCUT_CHECKOUT_URL ?? globalThis.process?.env?.VITE_WORDSCUT_CHECKOUT_URL)?.trim()
if (checkoutUrl) {
  const checkout = new URL(checkoutUrl)
  if (checkout.protocol !== 'https:' || checkout.hostname !== 'buy.stripe.com' || checkout.pathname.startsWith('/test_') || checkout.username || checkout.password) {
    throw new Error('WordsCut checkout must be a public HTTPS checkout URL, never a secret key.')
  }
}

const installer = `/wordscut/downloads/WordsCut_${release.version}_aarch64.dmg`
if (!/^\d+\.\d+\.\d+$/.test(release.version) || release.architecture !== 'arm64' ||
    release.download !== `https://awaisjamil.com${installer}`) {
  throw new Error('Invalid WordsCut public update feed')
}

export const wordsCut = {
  slug: 'wordscut',
  directPages: true,
  aliases: ['yusafcut'],
  name: 'WordsCut',
  category: 'Local AI video editor for macOS',
  icon: '/wordscut/icon.svg',
  socialPreview: '/wordscut/social-preview.png',
  seoDescription:
    'WordsCut is a local-first, transcript-based video editor for Apple Silicon Macs. Edit the words; WordsCut edits the video. Local processing, no cloud upload, no telemetry.',

  accent: '#4F5EE8',
  accentOnDark: '#9AA8FF',
  accentDark: '#3644B8',
  accentSoft: 'rgba(79, 94, 232, 0.12)',
  download: { kind: 'website', url: installer, label: 'Download WordsCut for Mac', compactLabel: 'Download' },

  facts: [
    { label: 'Platform', value: 'macOS 13+ · Apple Silicon' },
    { label: 'Availability', value: checkoutUrl ? 'Free editor · one-time Pro upgrade' : 'Free editor · 15-day Pro trial' },
    { label: 'Data', value: 'Local-first · No telemetry' },
    { label: 'Latest Mac build', value: release.version },
  ],

  hero: {
    eyebrow: 'Transcript-based video editing',
    headline: 'Edit words.',
    headlineAccent: 'Shape video.',
    sub: 'A local-first desktop editor for cutting talking-head videos, podcasts, interviews, courses, and creator clips by editing their transcript. Delete a word and the matching video disappears — everything runs on your Mac.',
    ctaNote: checkoutUrl ? undefined : 'Lifetime purchases are temporarily paused. The free editor and 15-day Pro trial are available.',
    ctas: [{ label: 'Visit the WordsCut website', href: 'https://www.wordscut.com/', external: true }, ...(checkoutUrl ? [{ label: 'Buy lifetime Pro', href: checkoutUrl }] : []), { label: 'Purchase and release questions', href: '/products/wordscut/support' }],
    badges: ['Local transcription', 'Apple Silicon · macOS 13+', 'Free download · 15-day Pro trial'],
  },

  closing: {
    secondaryAction: { label: 'Visit the WordsCut website', href: 'https://www.wordscut.com/' },
    title: 'Cut your next video by editing words.',
    sub: checkoutUrl ? 'Open Upgrade beside Export to see your plan or start a 15-day Pro trial. Buy lifetime Pro for US$49.99 or A$49.99 in Australia.' : 'Download the free Mac editor. Choose Upgrade beside Export to start an optional 15-day Pro trial. Lifetime purchases are temporarily paused.',
  },

  screenshotFormat: 'desktop',
  screenshotsTitle: 'Inside WordsCut',
  screenshots: [
    { src: '/wordscut/recording.png', alt: 'WordsCut recording controls for preparing a screen and microphone recording', title: 'Prepare a recording', caption: 'Choose capture settings in the Mac app before recording.' },
    { src: '/wordscut/editor.png', alt: 'WordsCut editor with a synthetic video, transcript and timeline', title: 'Words and footage together', caption: 'The real Mac editor, using a synthetic sample recording.' },
    { src: '/wordscut/transcript.png', alt: 'WordsCut transcript and cleanup controls', title: 'Keep the words you want', caption: 'Edit the transcript and refine the timing of your cut.' },
    { src: '/wordscut/export.png', alt: 'WordsCut video export settings', title: 'Export on your Mac', caption: 'Choose the format and render from your original media.' },
  ],
  featuresTitle: 'From recording to final cut',
  features: [
    { icon: Type, title: 'Edit the transcript', description: 'Delete words, reorder passages, remove fillers, and shorten pauses. The connected video follows your edits, with undo and redo.' },
    { icon: FileVideo, title: 'Record or import', description: 'Import footage or use screen, window, area, camera and microphone recording controls. Recording permissions are managed by macOS; native capture validation is still in progress.' },
    { icon: Cpu, title: 'Local transcription', description: 'whisper.cpp uses Core ML and Metal on Apple Silicon. Download a speech model, then transcribe on your Mac without uploading the recording.' },
    { icon: Scissors, title: 'Shape the timeline', description: 'Trim, split, duplicate and reorder clips. Work with chapters, in–out ranges, playback quality controls and audio waveforms.' },
    { icon: Type, title: 'Captions and annotations', description: 'Add captions and annotations, adjust their timing, and include them in a video export. Use source-time privacy masks for static regions and check their coverage.' },
    { icon: FileVideo, title: 'Style the frame', description: 'Choose backgrounds, padding, corners, aspect ratios and device frames. Add zooms, follow-cursor movement and cursor styling when event data is available.' },
    { icon: FileVideo, title: 'Music and narration', description: 'Add music and voice-over tracks with fades, mute and solo controls. Export supports music ducking, loudness targets and an audio report; preview does not apply ducking.' },
    { icon: Cpu, title: 'Export your way', description: 'Export MP4, MOV, ProRes, GIF, M4A or WAV, selected ranges and audio stems. ProRes 4444 supports transparency; other formats flatten unsupported alpha.' },
    { icon: GitBranch, title: 'Projects that stay editable', description: 'Save .scribe projects with edit decisions, snapshots and restore points. Existing YusafCut project files and application preferences keep their compatibility identifiers.' },
    { icon: ShieldCheck, title: 'Local by default', description: 'Media processing stays on your Mac. No telemetry or remote crash reporting. Optional CLI and MCP agent control is off by default and must be enabled in the app.' },
  ],
  howItWorksTitle: 'Make your next cut',
  howItWorks: [
    { title: 'Bring in a take', description: 'Import footage or record a take, then create its transcript locally.' },
    { title: 'Keep the story', description: 'Edit words, trim pauses, arrange clips and refine captions, framing and sound.' },
    { title: 'Export and keep editing', description: 'Render the finished video on your Mac and save the .scribe project for your next revision.' },
  ],

  support: {
    email: 'support@awaisjamil.com',
    intro:
      'Contact support for installation, transcription, purchases or project recovery.',
    links: [
      { label: 'Purchase and release information', href: '/products/wordscut' },
      ...(checkoutUrl ? [{ label: 'Recover a direct purchase', href: '/wordscut/license/' }] : []),
      { label: 'Licence information', href: '/products/wordscut/terms' },
    ],
    faqs: [
      {
        q: 'Where do I get transcription models in the new editor?',
        a: 'Choose Download transcription models on the welcome screen. Each model shows its size. Choose Download, then select the installed model to use it by default. You can change this later in Settings under Transcription models.',
      },
      {
        q: 'How do upgrades work in the new editor?',
        a: 'Choose Upgrade beside Export to see your plan and Pro features. The website edition uses Stripe. After checkout, paste the activation code into the app and choose Activate Pro. A copy also goes to your checkout email. Check your spam folder if it does not appear.',
      },
      {
        q: 'Does WordsCut upload my videos anywhere?',
        a: 'No. Media, transcripts, models, and project files all stay on your Mac. Downloading a Whisper model connects to Hugging Face. The direct edition also connects for checkout, licensing and updates. The Store edition uses Apple for purchases and restoration.',
      },
      {
        q: 'What do I need to run it?',
        a: 'WordsCut requires an Apple Silicon Mac running macOS 13 Ventura or later. Contact support for installation help.',
      },
      { q: 'Is WordsCut available in the Mac App Store?', a: 'WordsCut is distributed through this product website. A Mac App Store release date has not been scheduled.' },
      { q: 'What happened to YusafCut?', a: 'YusafCut is now WordsCut. Existing .scribe projects stay compatible. The old product URLs redirect here.' },
      {
        q: 'How much does WordsCut cost?',
        a: 'The new editor has a free plan and an optional 15-day Pro trial. Lifetime Pro costs US$49.99 in the US or A$49.99 in Australia. Existing recipients of the earlier AGPL-licensed 1.0.0 release retain their licence rights and can request matching source files from support.',
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    lastUpdated: '29 November 2026',
    seoDescription:
      'WordsCut privacy: local-first video editing with no uploads, no telemetry, and no analytics.',
    summary:
      'WordsCut is local-first. Your media is not uploaded, transcripts stay on your machine, and there is no telemetry, analytics, or remote crash reporting.',
    sections: [
      {
        heading: 'Local-first by design',
        blocks: [
          { p: 'WordsCut edits and transcribes on your Mac.' },
          {
            ul: [
              'Your media is not uploaded.',
              'Generated transcripts stay on your machine.',
              'There is no telemetry, analytics, or remote crash reporting.',
              'Downloading a Whisper model connects to Hugging Face. The direct edition also connects for checkout, licensing and updates. The Store edition uses Apple for purchases and restoration.',
            ],
          },
        ],
      },
      {
        heading: 'Project files',
        blocks: [
          {
            p: 'Projects are saved locally as .scribe bundles with edit decisions, metadata and snapshots. Media references may point to original files, so keep those files available and backed up. Optional agent integrations can access project information when you explicitly enable them.',
          },
        ],
      },
      { heading: 'Purchases and recovery', blocks: [{ p: 'For the direct edition, Stripe processes payment. The Cloudflare licensing service uses purchase records and an identifier derived from the checkout email to validate access and process recovery requests. Resend delivers activation and recovery messages to the purchase email. Apple processes Store edition purchases. These services do not receive your videos or transcripts from WordsCut.' }] },
      { heading: 'Permissions and network requests', blocks: [{ p: 'macOS requests screen recording, camera or microphone access when needed. Model downloads and release links connect to third-party services. Optional agent connections are off by default. This product page uses the same hosting and external resources as awaisjamil.com; visiting a link sends ordinary connection information to its provider.' }] },
      {
        heading: 'Security reporting',
        blocks: [
          {
            p: 'Please do not open public issues for vulnerabilities. Email [support@awaisjamil.com](mailto:support@awaisjamil.com) privately with vulnerability details; do not include private recordings or credentials.',
          },
        ],
      },
      {
        heading: 'Contact',
        blocks: [
          {
            p: 'Questions about privacy? Email [support@awaisjamil.com](mailto:support@awaisjamil.com).',
          },
        ],
      },
    ],
  },

  terms: {
    title: 'Terms & Conditions',
    lastUpdated: '29 November 2026',
    seoDescription: 'WordsCut release and purchase information, earlier-version licence rights, and support.',
    summary:
      'WordsCut offers local video editing. The earlier 1.0.0 release remains subject to its existing licence.',
    sections: [
      {
        heading: 'Corresponding source',
        blocks: [{ p: 'For the application and dependency sources matching your WordsCut download, email [support@awaisjamil.com](mailto:support@awaisjamil.com?subject=WordsCut%20source%20request) with the version shown in About WordsCut. The matching archives are available at no additional charge.' }],
      },
      {
        heading: 'Earlier release licence',
        blocks: [
          {
            p: 'The earlier WordsCut 1.0.0 release was provided under [AGPL-3.0-or-later](/wordscut/legacy-AGPL-3.0.txt). Removing the former distribution repository does not revoke those rights. Existing recipients can contact [support](mailto:support@awaisjamil.com?subject=WordsCut%201.0.0%20source) for the matching application and dependency sources at no additional charge. A paid release does not automatically change earlier licences.',
          },
        ],
      },
      {
        heading: 'Purchase availability',
        blocks: [
          {
            p: 'The lifetime Pro upgrade is a one-time purchase. The US price is US$49.99 and the Australian price is A$49.99. Stripe shows the total before you confirm payment. A 15-day trial starts when you choose it and ends automatically. Your projects remain accessible on the Free plan.',
          },
        ],
      },
      {
        heading: 'Trademarks and name',
        blocks: [
          {
            p: 'Availability of the source code does not grant rights to use the WordsCut name or design assets outside what the license permits.',
          },
        ],
      },
      {
        heading: 'Changes',
        blocks: [
          {
            p: 'The project is under active development; features may change, and packaging still has rough edges. Contact support for current release status.',
          },
        ],
      },
      {
        heading: 'Contact',
        blocks: [
          {
            p: 'Questions about these terms or an earlier release? Email [support@awaisjamil.com](mailto:support@awaisjamil.com).',
          },
        ],
      },
    ],
  },
}
