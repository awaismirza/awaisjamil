import { ArchiveRestore, Camera, ClipboardList, Gauge, Hand, Keyboard, Mouse, MousePointer2, PanelsTopLeft, PenTool, Timer, Video, Wrench } from 'lucide-react'

const downloadUrl = '/app-switch/downloads/App-Switch-2.0-arm64.dmg'
const version = downloadUrl.match(/App-Switch-([\d.]+)-arm64\.dmg$/)[1]
const releasesPath = '/app-switch/releases'

const gestureFeatures = [
  { icon: Hand, title: 'Mac trackpad', description: 'Use three, four or five fingers to tap, click or swipe on your built-in trackpad or Magic Trackpad. Try a three-finger tap to snap a window to the left half.' },
  { icon: Mouse, title: 'Magic Mouse', description: 'Assign taps, multi-finger clicks and two- or three-finger swipes. Try a two-finger swipe to run an Apple Shortcut, or map a click at the centre to middle click.' },
  { icon: MousePointer2, title: 'Mouse buttons', description: 'Map the wheel click and buttons 4–8 on a regular mouse. Hold a modifier to use the left or right button. Try a side button to bring your calendar forward.' },
]

const studioFeatures = [
  { icon: Camera, title: 'Capture Studio', description: 'Capture an area, a window or the whole screen, on a timer or by repeating the last area. A Quick Access thumbnail lets you copy, save, annotate, pin or drag the capture into another app. Scrolling Capture stitches a long page into one image.' },
  { icon: PenTool, title: 'Annotate in seconds', description: 'Add arrows, shapes, text with a background box, numbered counters, blur, pixelate and a spotlight. Redact every line of text in one step, then crop or place the capture on a gradient background. Single keys switch tools, such as R for rectangle and T for text.' },
  { icon: Video, title: 'Record your screen', description: 'Record an area or a whole screen to MP4 or GIF, with optional system audio, microphone, keystrokes and your camera. Stop from the menu bar.' },
  { icon: ClipboardList, title: 'Clipboard and text', description: 'Keep a searchable clipboard history that skips password managers. Expand snippets as you type, change text case, make QR codes, and translate or dictate text on your Mac.' },
  { icon: Gauge, title: 'System Stats', description: 'Show CPU, memory or network in the menu bar. Click for graphs, the busiest processes, memory and swap, disk activity, and battery health and cycles.' },
  { icon: Timer, title: 'Keep Awake and timers', description: 'Keep your Mac awake for a set time, run a countdown or a Pomodoro, and set alarms, all from the menu bar.' },
  { icon: Wrench, title: 'More than 50 tools', description: 'Turn on only what you need. Options include a window switcher, menu bar icon hider, calendar and world clocks, drop shelf, app uninstaller, disk space map, colour picker, screen ruler, presenter tools, audio devices and more. Each tool has its own page, settings and shortcuts.' },
]

const support = 'support@awaisjamil.com'
const contact = `[Contact App Switch support](mailto:${support}?subject=App%20Switch)`
const checkout = import.meta.env?.VITE_APP_SWITCH_CHECKOUT_URL?.trim()
if (checkout) {
  const url = new URL(checkout)
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Use a public HTTPS checkout URL.')
}

export const appSwitch = {
  slug: 'app-switch',
  publicPath: '/app-switch',
  directPages: true,
  name: 'App Switch',
  category: 'Mac shortcuts, captures and tools',
  icon: '/app-switch/icon.png',
  seoDescription: 'Switch Mac apps, snap windows, capture and annotate screenshots, record your screen, and run more than 50 menu bar tools with keyboard shortcuts and gestures.',
  accent: '#364fbe',
  accentOnDark: '#a6baff',
  accentDark: '#293793',
  accentSoft: 'rgba(71, 99, 202, 0.12)',
  download: {
    kind: 'website',
    url: downloadUrl,
    label: 'Download and try free',
    compactLabel: 'Download and try free',
  },
  hero: {
    eyebrow: 'App Switch for Mac',
    headline: 'Switch apps.',
    headlineAccent: 'Snap windows.',
    sub: 'Use your keyboard, trackpad, Magic Mouse or mouse buttons to open apps and snap windows. Capture, annotate and record your screen, and turn on more than 50 menu bar tools.',
    ctas: [{ href: releasesPath, label: 'Version history' }],
    ctaNote: `Version ${version} · Apple silicon · macOS 13 or later`,
    heroShot: '/app-switch/editor.png',
    heroShotAlt: 'App Switch shortcut editor with Right Command and K assigned to Notes',
    gestureDemo: {
      label: 'Gesture preview',
      target: 'Left half',
      mouse: { device: 'Magic Mouse', description: 'Two-finger swipe up to open Notes', action: 'Open Notes' },
      trackpad: { device: 'Mac trackpad', description: 'Three-finger tap to snap left', action: 'Snap left' },
    },
  },
  screenshotFormat: 'desktop',
  screenshotsTitle: 'Your apps, one shortcut away',
  screenshots: [{
    src: '/app-switch/shortcuts.png',
    alt: 'My Shortcuts lists Calendar, Finder, Mail and Notes with their assigned keys',
    title: 'My Shortcuts',
    caption: 'Use the switch beside an app to pause its shortcut, or pause all app shortcuts from the top of My Shortcuts.',
  }, {
    src: '/app-switch/capture-editor.png',
    alt: 'The Capture Studio editor with an arrow, a highlighted box, numbered counters and a red text label on a capture of App Switch settings',
    title: 'Capture and annotate',
    caption: 'Mark up a capture with shapes, text, counters and redaction, then copy, pin or save it.',
  }, {
    src: '/app-switch/tools.png',
    alt: 'App Switch settings with the Tools sidebar expanded to Clipboard & Text and Timers, showing the Snippets page',
    title: 'Every tool has its own page',
    caption: 'Tool groups expand in the sidebar. Each tool has its own options and shortcuts.',
  }],
  featuresTitle: 'Shortcuts, captures and tools in one app',
  features: [
    ...studioFeatures,
    ...gestureFeatures,
    { icon: Keyboard, title: 'Use either side', description: 'Assign left and right Command, Option, Shift or Control independently. Tap a modifier on its own or pair it with a character key.' },
    { icon: PanelsTopLeft, title: 'Bring an app forward', description: 'Launch a closed app, focus a running app, or tap again to hide it. Choose running-only mode to leave the keypress alone when the app is closed.' },
    { icon: PanelsTopLeft, title: 'Snap and restore windows', description: 'Turn on Windows Snapping in the sidebar. Press Control–Option–← to put one window on the left, then focus another and press Control–Option–→ to place it beside the first. Control–Option–Delete restores the focused window.' },
    { icon: PanelsTopLeft, title: 'Move a window between displays', description: 'Press Control–Option–Shift–→ for the next display or Control–Option–Shift–← for the previous one. A window that fills the left half of your laptop screen will fill the left half of your external monitor.' },
    { icon: PanelsTopLeft, title: 'Pick a window', description: 'Choose Edit beside an app shortcut and select Show window picker. Press the shortcut while the app is in front, then click a window or use the arrows and Return.' },
    { icon: ArchiveRestore, title: 'Take your shortcuts along', description: 'Export your assignments as a JSON file. On another Mac, restore the whole library or merge it and review conflicts individually.' },
  ],
  howItWorksTitle: 'Set up a gesture',
  howItWorks: [
    { title: 'Choose your device', description: 'Open Gestures in the App Switch sidebar. Choose Trackpad, Magic Mouse or Mouse Buttons, then select Add Gesture.' },
    { title: 'Pick it or detect it', description: 'Choose an input from the menu or select Detect and perform it. Add a modifier if you want a separate action for the same gesture.' },
    { title: 'Choose an action', description: 'Open an app, send a keyboard shortcut, move or resize a window, run an Apple Shortcut, open a file or trigger a system action such as Mission Control.' },
  ],
  releases: {
    title: 'Version history',
    seoDescription: 'See what changed in each App Switch release, from keyboard shortcuts and window snapping to trackpad and mouse gestures.',
    sections: [
      { heading: 'Version 2.0 · Capture Studio and more than 50 tools', blocks: [
        { p: 'December 9, 2026 · Build 15' },
        { ul: [
          ...studioFeatures.map(({ title, description }) => `${title}. ${description}`),
          'Settings has a new design. Tool groups are collapsible sections in the sidebar, and every tool has its own page.',
        ] },
        { p: 'Capture Studio needs Screen Recording permission. Tools are off until you turn them on, and none has a shortcut until you set one.' },
      ] },
      {"heading": "Version 1.10 · Custom window layouts and menu-bar shortcuts", "blocks": [{"p": "December 2, 2026 · Build 14"}, {"ul": ["See the shortcuts assigned to running apps and snapping actions from the App Switch menu bar. Open Mouse Buttons, Magic Mouse or Trackpad to see or edit gesture mappings.", "Create named custom window layouts with an X and Y position, width, height, a live preview and an optional shortcut.", "Windows Snapping shows assigned actions first. Expand More to reveal unassigned actions and any assigned actions that need extra space."]}]},
      { heading: 'Version 1.9 · Gestures', blocks: [
        { p: 'December 2, 2026 · Build 13' },
        { ul: [
          ...gestureFeatures.map(({ title, description }) => `${title}. ${description}`),
          'Trackpads also support TipTap left and right. On Magic Mouse, choose one-, two- or three-finger taps, and two- or three-finger clicks.',
          'Use Detect to record an input, add optional modifiers, and enable, edit or remove each assignment.',
          'Gestures can launch or focus an app, send a keyboard shortcut, move or resize a window, run an Apple Shortcut, open a file, run an Automator workflow or AppleScript, or invoke Mission Control, Application Windows, Show Desktop or Middle Click.',
          'Improved focus when bringing a hidden app forward with a running-only shortcut.',
        ] },
        { p: 'Gestures use Accessibility access. macOS system gestures can still fire, so turn off conflicting gestures in System Settings. Shortcut backups currently cover keyboard shortcuts.' },
      ] },
      { heading: 'Version 1.8 · Multiple displays', blocks: [
        { p: 'November 29, 2026 · Build 12' },
        { ul: [
          'Move the focused window to the next or previous display with Control–Option–Shift–→ or Control–Option–Shift–←. The window keeps its relative size and position.',
          'Edit both display shortcuts under Windows Snapping. Control–Option–Delete restores the window to its original position and size.',
        ] },
      ] },
      { heading: 'Version 1.7.1 · Menu bar', blocks: [
        { p: 'November 29, 2026 · Build 11' },
        { ul: ['App Switch lives in the menu bar. Command–W closes settings while shortcuts keep working. Choose Open App Switch… from the menu bar to reopen settings.'] },
      ] },
      { heading: 'Version 1.7 · Window picker', blocks: [
        { p: 'November 29, 2026 · Build 10' },
        { ul: ['Added Edit buttons for app and snapping shortcuts.', 'Added a per-app window picker with thumbnails, mouse selection and keyboard navigation.', 'Renamed Window Shortcuts to Windows Snapping.'] },
      ] },
      { heading: 'Version 1.6 · Window snapping', blocks: [
        { p: 'November 29, 2026 · Build 9' },
        { ul: ['Snap windows into halves, corners or thirds with editable shortcuts. Restore returns a window to its original frame.', 'Pause app shortcuts individually or all at once while keeping window snapping available.', 'Improved focus when bringing a hidden app forward in running-only mode.'] },
      ] },
      { heading: 'Version 1.5.1 · Hide and refocus fix', blocks: [
        { p: 'November 28, 2026 · Build 8' },
        { ul: ['Fixed a false error after an app successfully hides. Pressing its shortcut again brings it forward.'] },
      ] },
      { heading: 'Version 1.5 · In-app updates', blocks: [
        { p: 'November 28, 2026 · Build 7' },
        { ul: ['Added signed in-app updates for Apple silicon Macs.', 'Added the License Manager for checking an activation code and getting purchase recovery help.'] },
      ] },
      { heading: 'Version 1.4 · Keyboard shortcuts', blocks: [
        { p: 'Build 6' },
        { ul: ['Added side-specific modifier keys and running-only app shortcuts.', 'Back up and restore assignments, review merge conflicts, or undo the last import.', 'Try unlimited shortcuts for 15 days. Keep three active for free or unlock Unlimited with a one-time purchase.'] },
      ] },
    ],
  },
  pricing: {
    title: 'Start with 15 days of unlimited shortcuts',
    sub: 'The trial starts when you open App Switch. When it ends, your first three app shortcuts stay active for free. All other assignments stay saved. Capture Studio and the tools are included on every plan.',
    plans: [
      { name: 'Free', price: '$0', description: 'Your first three shortcuts stay active after the trial.', features: ['15 days with unlimited shortcuts', 'Additional assignments stay saved'] },
      { name: 'Unlimited', price: 'US$4.99', per: 'once', description: checkout ? 'A$4.99 in Australia. Pay once to keep every assignment active.' : 'Planned one-time price, or A$4.99 in Australia. Purchases are currently unavailable.', features: ['Unlimited active shortcuts', 'Unlock your saved assignments'], note: checkout ? 'You can also upgrade from App Switch on your Mac.' : undefined, cta: checkout ? { href: checkout, label: 'Buy Unlimited' } : undefined },
    ],
  },
  support: {
    email: support,
    primaryLink: { label: 'License Manager', href: '/app-switch/license/' },
    intro: 'Get help setting up your first shortcut, moving your library or activating a purchase.',
    checklist: ['Your macOS and App Switch versions', 'For shortcut problems, the app and keys you assigned', 'For purchase problems, the checkout email and purchase date. Keep your activation code and card details private.'],
    faqs: [
      { q: 'How do I take and annotate a screenshot?', a: 'Open Capture Studio in the Tools sidebar, allow Screen Recording when asked, and set a shortcut for Capture Area or All-in-One. After a capture, use the Quick Access thumbnail to copy, save, pin or choose Annotate. In the editor, press a single key to change tools: V select, R rectangle, F filled rectangle, O ellipse, L line, A arrow, T text, X pixelate, B blur, S spotlight, N counter, P pencil, H highlighter and C crop. 1–8 pick a colour and [ or ] change the size. Done (Command–S) saves to History.' },
      { q: 'How do I record my screen?', a: 'Open Screen Recording under Capture Studio, choose MP4 or GIF and any audio, keystroke or camera options, then set shortcuts for Record Area or Record Screen. A short countdown runs first. Stop from the red button in the menu bar or your stop shortcut.' },
      { q: 'How do I turn on a tool?', a: 'Expand a group under Tools in the sidebar and choose the tool. Its page shows the options and shortcuts for that tool. You can also run tools from the Tools menu in the menu bar. Tools stay off and unassigned until you choose them.' },
      { q: 'What does the System Stats dropdown show?', a: 'Turn on System Stats under Menu Bar and click the readings in the menu bar. The dropdown shows CPU and memory graphs, the five busiest processes, memory parts and swap, network speeds and your local address, disk space and activity, and on a laptop, battery status, health and cycles.' },
      {"q": "How do I create a custom window layout?", "a": "Open Windows Snapping and choose New Custom Value. Enter a name, X, Y, width and height. X and Y count from the top-left of the focused window’s usable display, in macOS points. Check the preview and optionally record a shortcut. Save, then focus a window and use the shortcut or choose the layout from the menu bar. On a smaller display, App Switch fits the layout inside the usable area."},
      {"q": "Where can I see my assigned shortcuts and gestures?", "a": "Open the App Switch keyboard icon in the menu bar. Running Apps shows saved app shortcuts alongside open apps. Windows Snapping shows assigned actions first, with unassigned actions under More. In Windows Snapping settings, expand More to set an unassigned shortcut. The Mouse Buttons, Magic Mouse and Trackpad menus show saved gestures and the actions they run."},
      { q: 'How do I install App Switch?', a: 'Download the disk image on an Apple silicon Mac running macOS 13 or later. Open the image, drag App Switch into Applications, then launch it from Applications.' },
      { q: 'How do I reopen App Switch?', a: 'Choose Open App Switch… from the keyboard icon in the macOS menu bar. Command–W closes settings and leaves hotkeys active. App Switch stays out of the Dock and Command–Tab.' },
      { q: 'How do I update App Switch?', a: 'If you have version 1.4 or earlier, download the current version from the [App Switch overview](/app-switch/), quit App Switch and replace the existing copy in Applications. Your shortcuts and license carry over. From version 1.5, the app checks for updates at launch and daily while running. Choose Check for Updates… from its menu bar icon to check manually. When a newer compatible release is available, choose Download and Relaunch or Later.' },
      { q: 'How do I set up my first shortcut?', a: 'Allow App Switch in System Settings → Privacy & Security → Accessibility. In App Switch, choose a running or installed app and select Set Shortcut. Click the modifier buttons for a tap shortcut, or select Record and press a combination. Save and try it from another app.' },
      { q: 'How do I set up a gesture?', a: 'Open Gestures in the sidebar and select your device. Choose Add Gesture and pick an input or use Detect. Choose an action, then save. App Switch needs Accessibility access. If a macOS gesture also fires, check your Mouse or Trackpad settings for a conflict.' },
      { q: 'How do I start using Windows Snapping?', a: 'Open App Switch from the keyboard icon in the menu bar. Select Windows Snapping in the sidebar and turn it on. Allow Accessibility access if prompted. Focus the window you want to arrange. You can try a layout from the Windows Snapping menu before assigning it a shortcut.' },
      { q: 'Which keys snap a window to a half, corner or third?', a: 'Hold Control and Option and press an arrow for the corresponding screen half. For corners, use U and I for top left and top right, or J and K for bottom left and bottom right. D, F and G select the left, centre and right thirds. E, R and T select the left, centre and right two-thirds layouts. The defaults accept Control and Option on either side of the keyboard.' },
      { q: 'How do I move a window to my other monitor?', a: 'With Windows Snapping enabled, focus the window and press Control–Option–Shift–→ for the next display or Control–Option–Shift–← for the previous display. The shortcuts wrap around at either end of your display arrangement. Choose Edit beside Move to Next Display or Move to Previous Display to change the keys. Control–Option–Delete restores the frame from before the first snap or move.' },
      { q: 'How do I undo a snap or change its shortcut?', a: 'Press Control–Option–Delete to return the focused window to its size and position before the first snap in this session. To change a binding, open Windows Snapping and choose Edit beside the action. You can record new keys, clear the binding or choose Reset to Default.' },
      { q: 'Why does a snapping shortcut switch apps instead?', a: 'An enabled app assignment takes priority when it uses the same keys. Check Windows Snapping for the name of the conflicting app, then edit either binding. If Rectangle uses the same keys, pause it while testing. Try a regular resizable window, since App Switch skips full-screen windows and some apps enforce a minimum size.' },
      { q: 'Why is my shortcut passing through?', a: 'Check that App Switch is running and Accessibility is enabled for the copy in Applications. Relaunch it if macOS asks. A modifier-only shortcut fires when you release a short tap. In running-only mode the target must already be open. If another app or macOS reserves a combination, try a different one.' },
      { q: 'What changes at the end of the trial?', a: 'After 15 days your first three shortcuts stay active. Extra assignments remain saved and become active again when you unlock Unlimited. You can keep the free version without purchasing.' },
      { q: 'How do I unlock my purchase?', a: checkout ? 'Choose Upgrade in the App Switch toolbar. After Stripe Checkout, copy your activation code. Back in App Switch, choose Enter Code…, paste the code and click Activate Unlimited. In earlier builds, open the trial or free-plan button for both Buy once and the activation field. Use the [License Manager](/app-switch/license/) to check a code or get help recovering it. Contact support for help with a refund.' : 'Paid upgrades are currently unavailable. The preview includes a 15-day unlimited trial and three active shortcuts afterwards.' },
      { q: 'Can I move shortcuts to another Mac?', a: 'Open Backups → Export Shortcuts. Transfer the JSON file and open Backups → Import Shortcuts on the other Mac. Choose Merge to review conflicts or Restore to replace its library. Undo Last Import returns to the previous library, including reverting later edits. Grant Accessibility access on the new Mac.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy', lastUpdated: '9 December 2026',
    seoDescription: 'How App Switch handles shortcuts, keyboard events, purchases and support enquiries.',
    summary: 'App Switch matches shortcuts and runs its capture and tools on your Mac. Checkout and purchase activation use online services.',
    sections: [
      { heading: 'Keyboard access', blocks: [{ p: 'Accessibility permission lets App Switch recognise global shortcuts and bring the chosen app forward. Keyboard events are matched in memory. App Switch does not record typed text or transmit keyboard events.' }] },
      { heading: 'Window previews', blocks: [{ p: 'If you enable window previews, Screen Recording permission allows App Switch to capture thumbnails of the selected app’s windows. Thumbnails stay in memory on your Mac while the picker is open. You can choose windows by title without allowing capture.' }] },
      { heading: 'Screen captures and recordings', blocks: [{ p: 'Capture Studio uses Screen Recording permission to capture and record the screen. Captures and recordings are saved on your Mac, in the folder you choose and in a local history that you can clear or limit. Microphone and camera access are requested only if you turn on those recording options. Text recognition, text redaction and QR reading run on your Mac using Apple’s Vision framework.' }] },
      { heading: 'Clipboard, snippets and text tools', blocks: [{ p: 'If you turn on Clipboard History, App Switch saves copied text, images and file references in its Application Support folder on your Mac. It skips copies from password managers and content marked as concealed, and you can pause capture or clear the history. Snippets and Quick Notes are also stored locally. Translate Selection uses Apple’s translation on your Mac. Dictation & Transcription uses Apple’s speech recognition and requires on-device recognition where your Mac supports it; otherwise Apple’s speech service may process the audio under Apple’s privacy policy.' }] },
      { heading: 'Calendar and system readings', blocks: [{ p: 'Calendar & World Clocks reads upcoming events from your Mac only after you allow Calendar access. System Stats reads CPU, memory, network, disk, battery and process information on your Mac to display it. These readings are not stored or sent anywhere.' }] },
      { heading: 'Your shortcut library', blocks: [{ p: 'App Switch stores application identifiers, names, paths, assigned keys and chosen behaviours locally. The app keeps an undo copy before a restore or merge. Exporting creates a JSON file at the location you choose. If you share a backup, its recipient can see the assignments and application paths.' }] },
      { heading: 'Downloads, purchases and activation', blocks: [{ p: 'The download host and purchase activation service receive ordinary connection information, including your IP address. The app stores the trial start in local preferences and a verified activation code in your login Keychain. When activating or periodically rechecking a purchase, the app sends the checkout code to the licensing service. The License Manager sends the code you submit to check its status. For email recovery it sends the checkout email you provide. An active purchase can be recovered only through its original purchase address. Shortcut assignments, keyboard events and device identifiers are excluded from these requests.' }, { p: 'Stripe processes the payment and receives the checkout information you provide, including your email and payment details. The developer can use transaction details to verify purchases, handle refunds and resolve support requests. [Stripe Privacy Policy](https://stripe.com/privacy)' }] },
      { heading: 'Your choices and questions', blocks: [{ p: 'You can remove individual assignments, delete exported backups and revoke Accessibility permission in System Settings. If you contact support, the developer receives your email and the details you choose to share. To request access or deletion of purchase or support data, contact support. Some transaction information may need to be retained for accounting or legal purposes.' }, { p: contact }] },
    ],
  },
  terms: {
    title: 'Terms & Conditions', lastUpdated: '28 November 2026',
    seoDescription: 'App Switch software licence, trial terms, one-time pricing and purchase support.',
    summary: 'These terms describe the licence to use App Switch and the optional Unlimited purchase offered by Awais Jamil.',
    sections: [
      { heading: 'Using the app', blocks: [{ p: 'You receive a non-exclusive licence to install and use App Switch on a compatible Mac. The developer retains ownership of the software. Keep your activation code private and use it for your own purchase.' }] },
      { heading: 'Trial and one-time purchase', blocks: [{ p: 'The 15-day trial includes unlimited shortcuts. When it ends, the first three assignments stay active. Additional assignments remain saved. The trial does not automatically charge you. The advertised one-time price for Unlimited is US$4.99, or A$4.99 in Australia. Review the currency and final total in Stripe Checkout before paying.' }] },
      { heading: 'Activation and purchase support', blocks: [{ p: 'Activation requires an internet connection so the app can verify your purchase. Contact support about a missing activation code, duplicate payment, or refund. Include the email used at checkout and the purchase date.' }] },
      { heading: 'Compatibility and consumer rights', blocks: [{ p: 'Global shortcuts need macOS Accessibility access. System shortcuts and other utilities can affect which key combinations are available. Back up your library before a restore. Your rights and remedies under applicable consumer law continue to apply, including [Australian consumer guarantees](https://www.accc.gov.au/consumers/buying-products-and-services/consumer-rights-and-guarantees) where applicable.' }] },
      { heading: 'Updates and contact', blocks: [{ p: 'Changes to these terms will appear here with a revised date. For questions about using the software or a purchase, contact the developer.' }, { p: contact }] },
    ],
  },
}
