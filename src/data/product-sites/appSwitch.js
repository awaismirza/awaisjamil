import { AppWindow, ArchiveRestore, Bluetooth, Camera, ClipboardList, Coffee, Command, EyeOff, Files, FolderOpen, Gauge, Globe, Hand, Keyboard, Link, Lock, MenuSquare, MicOff, Monitor, Moon, Mouse, MousePointer2, PanelBottom, PanelsTopLeft, PenTool, Power, Presentation, Settings2, ShieldCheck, Speaker, Sunset, Timer, ToggleRight, Video, Wrench, Zap } from 'lucide-react'

const downloadUrl = '/app-switch/downloads/App-Switch-2.8-arm64.dmg'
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
  { icon: Wrench, title: '78 tools', description: 'Turn on only what you need. Options include a window switcher, menu bar icon hider, calendar and world clocks, drop shelf, app uninstaller, disk space map, colour picker, screen ruler, presenter tools, audio devices and more. Each tool has its own page, settings and shortcuts.' },
]

// Highlights of the latest release (2.1). When the next release ships, fold these into
// features and point `latest` at the new highlights.
const latestRelease = 'New in 2.1'

const latestFeatures = [
  { icon: Command, title: 'Command Palette', description: 'Press Control–Option–Command–Space to search every tool, switch, window action, app and settings page. Arrow keys move, Return runs, ← and → turn a switch off or on, and Tab changes scope.' },
  { icon: Presentation, title: 'Presentation Mode', description: 'One shortcut, Control–Option–Command–P, for drawing, spotlight and zoom. Hold ⌥ for colours, ⌃ for shapes, ⇧ for a spotlight and ⌘ for a zoom lens, and scroll to resize them.' },
  { icon: ToggleRight, title: 'Quick Switches', description: 'A menu bar icon with one-click switches for Dark Mode, desktop icons, hidden files, Keep Awake, Night Shift, Bluetooth, mic mute, audio devices, lock and more. Choose which switches appear.' },
  { icon: Zap, title: 'Power Tweaks', description: 'Optional macOS fixes, each off until you turn it on: Finder cut and paste, Quit Guard for ⌘Q, window-button and Dock behaviour, Caps Lock as a Hyper key, Downloads tidying and more. Turning the group off undoes every change.' },
  { icon: Link, title: 'Browser Picker', description: 'Choose where each link opens. Click a link in Slack, Mail or any app and a small picker appears at the pointer, with a row for each browser and profile. Press 1–9 to open it, or ⌥ to open it in the background.' },
  { icon: Gauge, title: 'Activity and menus you can use', description: 'The main window shows what is running now, such as timers, Keep Awake and recordings, with controls. Timer, alarm, mic and recording items in the menu bar open menus to pause, stop or snooze.' },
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
  // The overview is the standalone page app-switch/index.html; React only hands over to it.
  staticOverview: true,
  name: 'App Switch',
  category: 'Mac shortcuts, captures and tools',
  icon: '/app-switch/icon.png',
  seoDescription: 'Switch Mac apps, snap windows, capture and annotate screenshots, record your screen, and run more than 50 menu bar tools with keyboard shortcuts and gestures.',
  accent: '#4a6600',
  accentOnDark: '#d4f25c',
  accentDark: '#2f4100',
  accentSoft: 'rgba(200, 236, 63, 0.16)',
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
    announcement: { label: 'New', text: '2.1 adds Command Palette, Power Tweaks and more', href: '#whats-new' },
    sneakPeek: {
      label: 'App Switch sneak peek',
      interval: 5200,
      badgeShort: 'New',
      scenes: [
        { id: 'shortcuts', label: 'App shortcuts', title: 'Open Notes', visual: 'image', image: '/app-switch/editor.png', keys: ['Right ⌘', 'K'], caption: 'Give each side of the keyboard its own apps. Tap Right Command and K to launch, focus or hide Notes.' },
        { id: 'gestures', label: 'Gestures', title: 'Snap left', visual: 'gesture', gesture: 'Three-finger tap', window: 'Safari', caption: 'Map trackpad taps and swipes, Magic Mouse gestures and extra mouse buttons to apps, windows and shortcuts.' },
        { id: 'windows', label: 'Window snapping', title: 'Halves, thirds and corners', visual: 'snap', keys: ['⌃', '⌥', '←'], windows: ['Notes', 'Calendar'], caption: 'Snap windows into halves, corners or thirds, move them between displays, and save your own layouts.' },
        { id: 'capture', label: 'Capture Studio', title: 'Capture and annotate', visual: 'image', image: '/app-switch/capture-editor.png', caption: 'Capture an area, window or screen, then add arrows, text, counters and blur, or record to MP4 or GIF.' },
        { id: 'tools', label: '50+ tools', title: 'Every tool has its own page', visual: 'image', image: '/app-switch/tools.png', caption: 'Turn on clipboard history, snippets, timers, System Stats, a window switcher and more. Each tool stays off until you want it.' },
        { id: 'palette', label: 'Command Palette', badge: latestRelease, title: 'Run anything', visual: 'palette', query: 'mode', scope: 'All', results: [
          { icon: Moon, label: 'Dark Mode', hint: 'Switch · ← →' },
          { icon: Presentation, label: 'Presentation Mode', hint: '⌃⌥⌘P' },
          { icon: Power, label: 'Low Power Mode', hint: 'Switch' },
        ], caption: 'Press Control–Option–Command–Space to search and run every tool, switch, window action and app.' },
        { id: 'presentation', label: 'Presentation Mode', badge: latestRelease, title: 'Draw, spotlight and zoom', visual: 'presentation', modifiers: ['⌥ Colours', '⌃ Shapes', '⇧ Spotlight', '⌘ Zoom'], caption: 'One shortcut for drawing, a spotlight and a zoom lens. Hold a modifier to switch, and scroll to resize.' },
        { id: 'switches', label: 'Quick Switches', badge: latestRelease, title: 'One click from the menu bar', visual: 'switches', tiles: [
          { icon: Moon, label: 'Dark Mode', on: true },
          { icon: Coffee, label: 'Keep Awake', on: true },
          { icon: Monitor, label: 'Desktop Icons' },
          { icon: EyeOff, label: 'Hidden Files' },
          { icon: PanelBottom, label: 'Hide Dock' },
          { icon: Sunset, label: 'Night Shift' },
          { icon: MicOff, label: 'Mute Mic' },
          { icon: Bluetooth, label: 'Bluetooth' },
          { icon: Lock, label: 'Lock Screen' },
        ], caption: 'Toggle Dark Mode, Keep Awake, desktop icons, Night Shift, Bluetooth and more from one menu bar icon.' },
        { id: 'tweaks', label: 'Power Tweaks', badge: latestRelease, title: 'Fix the small things', visual: 'tweaks', rows: [
          { icon: FolderOpen, label: 'Finder Tweaks', detail: '⌘X then ⌘V moves files', on: true },
          { icon: ShieldCheck, label: 'Quit Guard', detail: 'Press ⌘Q twice to quit', on: true },
          { icon: Keyboard, label: 'Keyboard & Pointer', detail: 'Caps Lock as a ⌃⌥⇧⌘ Hyper key', on: true },
          { icon: AppWindow, label: 'Dock Tweaks', detail: 'Click the front app’s icon to hide it' },
        ], caption: 'Optional macOS fixes for Finder, window buttons, the Dock, quitting and the keyboard, each off until you turn it on.' },
        { id: 'links', label: 'Browser Picker', badge: latestRelease, title: 'Open links where you want', visual: 'picker', source: 'Slack', host: 'github.com', link: 'https://github.com/team/project/pull/42', browsers: [
          { name: 'Chrome', detail: 'Work', color: '#4285f4' },
          { name: 'Edge', detail: 'Personal', color: '#0ea5a4' },
          { name: 'Safari', color: '#1f8ef1' },
          { name: 'Helium', color: '#8b5cf6' },
        ], caption: 'Click a link in any app and pick a browser or profile at the pointer. Press 1–9 to open, ⌥ for the background.' },
      ],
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
    { icon: PanelsTopLeft, title: 'Snap and restore windows', description: 'Open Windows at the top of the App Switch window and turn on Windows Snapping. Press Control–Option–← to put one window on the left, then focus another and press Control–Option–→ to place it beside the first. Control–Option–Delete restores the focused window.' },
    { icon: PanelsTopLeft, title: 'Move a window between displays', description: 'Press Control–Option–Shift–→ for the next display or Control–Option–Shift–← for the previous one. A window that fills the left half of your laptop screen will fill the left half of your external monitor.' },
    { icon: PanelsTopLeft, title: 'Pick a window', description: 'Choose Edit beside an app shortcut and select Show window picker. Press the shortcut while the app is in front, then click a window or use the arrows and Return.' },
    { icon: ArchiveRestore, title: 'Take your shortcuts along', description: 'Export your assignments as a JSON file. On another Mac, restore the whole library or merge it and review conflicts individually.' },
  ],
  upcoming: {
    id: 'whats-new',
    label: latestRelease,
    badge: latestRelease,
    title: 'What’s new in 2.1',
    sub: 'Already using App Switch 1.5 or later? Choose Check for Updates… from the menu bar icon to install it.',
    features: latestFeatures,
  },
  toolCatalog: {
    id: 'tools',
    label: 'Tools',
    title: '78 tools, off until you want them',
    sub: 'Each tool has its own page, settings and optional shortcuts. Turn on a whole group or just one tool.',
    groups: [
      { icon: Camera, name: 'Capture Studio', description: 'Capture, annotate, beautify, pin and record the screen, with a history of everything you take.', tools: ['Capture & Annotate', 'Screen Recording', 'Scrolling Capture', 'Capture History'] },
      { icon: ClipboardList, name: 'Clipboard & Text', description: 'Everything you copy, text you type often, and quick conversions.', tools: ['Clipboard History', 'Snippets', 'Text Case', 'QR Code', 'Translate Selection', 'Dictation & Transcription'] },
      { icon: PanelsTopLeft, name: 'Windows & Apps', description: 'Switch between windows, save layouts, dim distractions and look up shortcuts.', tools: ['Window Switcher', 'Window Layouts', 'Dim Background', 'Shortcut Cheat Sheet'] },
      { icon: MenuSquare, name: 'Menu Bar', description: 'Tidy the menu bar and add stats, a calendar, world clocks and notes to it.', tools: ['Hide Menu Bar Icons', 'System Stats', 'Calendar & World Clocks', 'Quick Notes'] },
      { icon: Timer, name: 'Keep Awake & Timers', description: 'Stop the Mac sleeping for a while, run countdowns and Pomodoro rounds, and set alarms.', tools: ['Keep Awake', 'Countdown', 'Pomodoro', 'Alarms'] },
      { icon: Monitor, name: 'Screen', description: 'Pick colours, read text, measure and pin what is on screen.', tools: ['Colour Picker', 'Text from Screen', 'Screenshot', 'Screen Ruler', 'Float Window'] },
      { icon: Files, name: 'Files', description: 'Compress videos, save your own exports, review apps before removal and measure disk speed.', tools: ['Mac Care', 'Disk Speed Test', 'Video Compressor', 'YouTube Downloads', 'Drop Shelf', 'App Uninstaller', 'Disk Space Map', 'Image & PDF Converter'] },
      { icon: Presentation, name: 'Presenting', description: 'Show keys and clicks, draw on screen, spotlight or zoom the pointer, and mirror the camera.', tools: ['Keystrokes & Clicks', 'Presentation Mode', 'Camera Mirror'] },
      { icon: Settings2, name: 'System', description: 'One-shortcut switches for the things you dig through menus for.', tools: ['Dark Mode', 'Desktop Icons', 'Hidden Files', 'Quit All Apps', 'Force Quit', 'Keyboard Cleaning', 'Lock Screen', 'Sleep Display', 'Eject All Disks', 'Empty Trash', 'Focus Blocker'] },
      { icon: Speaker, name: 'Sound & Devices', description: 'Microphone, speakers, Bluetooth, displays, scrolling and accessory batteries.', tools: ['Microphone Mute', 'Audio Devices', 'Bluetooth Connect', 'Night Shift & Brightness', 'External Displays', 'Scroll Direction', 'Accessory Battery'] },
      { icon: Zap, name: 'Power Tweaks', badge: 'New', description: 'Small fixes for Finder, window buttons, the Dock, quitting, the keyboard, screenshots and Downloads.', tools: ['Finder Tweaks', 'Window Buttons', 'Dock Tweaks', 'Quit Guard', 'App Helpers', 'Keyboard & Pointer', 'Clipboard Cleaner', 'Screenshot Tweaks', 'Sound Tweaks', 'Downloads Tidy', 'System Extras'] },
      { icon: Globe, name: 'Command & Links', badge: 'New', description: 'Search and run everything from one shortcut, flip switches from the menu bar, and choose where links open.', tools: ['Command Palette', 'Quick Switches', 'Browser Picker'] },
    ],
  },
  howItWorksTitle: 'Set up a gesture',
  howItWorks: [
    { title: 'Choose your device', description: 'Open Gestures at the top of the App Switch window. Choose Trackpad, Magic Mouse or Mouse Buttons, then select Add Gesture.' },
    { title: 'Pick it or detect it', description: 'Choose an input from the menu or select Detect and perform it. Add a modifier if you want a separate action for the same gesture.' },
    { title: 'Choose an action', description: 'Open an app, send a keyboard shortcut, move or resize a window, run an Apple Shortcut, open a file or trigger a system action such as Mission Control.' },
  ],
  releases: {
    title: 'Version history',
    seoDescription: 'See what changed in each App Switch release, from keyboard shortcuts and window snapping to trackpad and mouse gestures.',
    sections: [
      { heading: 'Version 2.8 · Video Compressor and app cleanup', blocks: [
        { p: 'December 25, 2026 · Build 26' },
        { ul: [
          'In Files, queue videos for smaller phone-friendly MP4 copies. Choose 360p or a higher resolution, see the savings and keep the originals. Clip Prep can also trim a clip before export.',
          'YouTube Downloads opens Studio or Takeout for your own uploads. Save exported files or direct HTTPS video links you have permission to use.',
          'Review an app’s caches, preferences and support files before moving selected items to Trash. Restore them from Recovery during the same session.',
          'Compare matching Disk Speed Test runs and save a report. Open System, Power Tweaks and Quick Utilities from one menu.',
          'Capture an area with system sound, reopen annotations to edit them, or save your Presentation drawing with ⌘S.',
          'Find processes and eject disks in System Stats. Search menu bar items and see the version and edition at the bottom of the main window.',
        ] },
      ] },
      { heading: 'Version 2.7 · Disk Speed Test', blocks: [
        { p: 'December 25, 2026 · Build 25' },
        { ul: [
          'Open Tools → Files → Disk Speed Test and choose a folder on your Mac or a connected drive.',
          'Quick writes and reads a 256 MiB temporary file. Sustained uses 2 GiB. Watch throughput as the test runs, compare matching runs and copy the results without sharing the folder path.',
        ] },
      ] },
      { heading: 'Version 2.6 · Mac Care and Spotlight zoom', blocks: [
        { p: 'December 25, 2026 · Build 24' },
        { ul: [
          'Open Tools → Files → Mac Care to review storage, find duplicates and compare similar photos. Use the Mac Care menu to jump straight to a tool.',
          'Smart Scan lets you review cleanup suggestions and save a receipt. Scheduled scans are optional. Free Up Space shows eligible local Time Machine restore points and asks before requesting their removal. Space savings depend on macOS.',
          'In Presentation Mode, hold Shift for Spotlight and add Option to zoom inside the circle. Scroll to adjust magnification. Release Option to keep the spotlight without zoom.',
        ] },
      ] },
      { heading: 'Version 2.4.1 · A new icon', blocks: [
        { p: 'December 13, 2026 · Build 20' },
        { ul: [
          'A new app icon: a lime switch in the colours of the Deck. The logo at the top left of the main window is the same icon.',
        ] },
      ] },
      { heading: 'Version 2.4 · The Deck, Side Notes and Quick Utilities', blocks: [
        { p: 'December 13, 2026 · Build 19' },
        { ul: [
          'A new main window. Deck, Shortcuts, Windows, Gestures, Tools and Focus sit across the top (⌘1–⌘6) in place of the sidebar, and the window reopens on the page you left. Choose Dark, Light or Match System.',
          'The Deck draws your keyboard with every app shortcut on its key, with left and right modifiers drawn apart. Click a key to see what it opens, drag a running app onto a key to give it a shortcut, or press Try your keys to see what a combination does without opening anything.',
          'A Live column shows a running Pomodoro or countdown with its controls, and the tools that are quietly on. Focus gives the Pomodoro a full page with an intention, kind of work, round length and today’s sessions.',
          'Tools lists every group as a pill with a card to turn the whole group on or off. Settings is one page: General, Appearance, Licence, Permissions, Backups and Listening.',
          'Side Notes. A local notes drawer at the edge of the screen, with folders, Markdown, checklists, images and files, search, labels and a resizable workspace.',
          'Quick Math and Data Workbench. Calculate and convert units as you type in the Command Palette, and format JSON or encode Base64 in a private window.',
          'ZIP Browser, Batch Renamer and Clip Prep. Extract chosen entries from a ZIP, rename files with a preview and undo, and trim or compress a video.',
          'Pomodoro Sessions add an optional menu bar dropdown, notes and a reflection after each session, kept in a local history.',
        ] },
      ] },
      { heading: 'Version 2.3 · Tile Switcher', blocks: [
        { p: 'December 13, 2026 · Build 18' },
        { ul: [
          'Tile Switcher. Double-tap Shift, once you turn it on, or use its shortcut to see open windows, apps without windows, browser tabs, pinned files, folders, apps and links, and recently quit apps as one grid of tiles.',
          'Type to filter every tile. Two or more characters also search file names on your Mac. Arrow keys move, Return opens, and Esc clears the search, then closes.',
          'Tile sets such as Work and Home each choose their sections and pins. Switch with ⌘1–9, ⌃Tab or a two-finger swipe. A pinned folder can show its 30 newest items.',
        ] },
        { p: 'Browser tabs come from Safari and Chromium browsers that are already open, and each browser asks once for Automation permission. Window previews need Screen Recording.' },
      ] },
      { heading: 'Version 2.2 · Link Rules and General settings', blocks: [
        { p: 'December 13, 2026 · Build 17' },
        { ul: [
          'Link Rules. A link that matches a rule opens straight in the chosen browser or profile. Rules can match sites, text in the link or the app the link came from, and the first match wins. Hold ⇧ while clicking to skip rules.',
          'General settings. A new page for App Switch’s own settings: version and edition, Open at Login, update checks, Accessibility status, backups and your purchase. Open it from Settings in the sidebar or with ⌘, in the menu bar menu.',
          'The version now shows at the bottom of the sidebar and in the menu bar menu.',
          'A tool’s shortcut now brings up only that tool, and the settings window stays behind your other apps. Clipboard History no longer takes focus from the app you are working in.',
        ] },
      ] },
      { heading: 'Version 2.1 · Command Palette, Power Tweaks and Browser Picker', blocks: [
        { p: 'December 13, 2026 · Build 16' },
        { ul: [
          ...latestFeatures.map(({ title, description }) => `${title}. ${description}`),
          'Capture Studio can have its own menu bar icon with every capture and recording action and a live recording timer.',
          'Keystrokes & Clicks can ring the pointer in a colour and size you choose.',
          'Click a tool group in the sidebar for one page with an Enable switch, its menu bar options and every tool’s settings. Turning a group off silences its shortcuts, menus and icons.',
          'Clipboard History has a new three-pane browser with categories, a preview card and a shortcut bar.',
        ] },
        { p: 'Presentation Mode replaces Spotlight, Draw & Zoom, and those shortcuts still work. Power Tweaks are off until you turn them on, and turning the group off undoes every change. Browser Picker asks macOS to make App Switch the default browser, and turning it off gives links back to your previous browser.' },
      ] },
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
      { q: 'How do I take and annotate a screenshot?', a: 'Open Tools at the top of the App Switch window, choose Capture Studio, allow Screen Recording when asked, and set a shortcut for Capture Area or All-in-One. After a capture, use the Quick Access thumbnail to copy, save, pin or choose Annotate. In the editor, press a single key to change tools: V select, R rectangle, F filled rectangle, O ellipse, L line, A arrow, T text, X pixelate, B blur, S spotlight, N counter, P pencil, H highlighter and C crop. 1–8 pick a colour and [ or ] change the size. Done (Command–S) saves to History.' },
      { q: 'How do I record my screen?', a: 'Open Screen Recording under Capture Studio, choose MP4 or GIF and any audio, keystroke or camera options, then set shortcuts for Record Area or Record Screen. A short countdown runs first. Stop from the red button in the menu bar or your stop shortcut.' },
      { q: 'How do I turn on a tool?', a: 'Open Tools at the top of the App Switch window, pick a group and choose Open on a tool. Its page shows the options and shortcuts for that tool. You can also run tools from the Tools menu in the menu bar. Tools stay off and unassigned until you choose them.' },
      { q: 'What does the System Stats dropdown show?', a: 'Turn on System Stats under Menu Bar and click the readings in the menu bar. The dropdown shows CPU and memory graphs, the five busiest processes, memory parts and swap, network speeds and your local address, disk space and activity, and on a laptop, battery status, health and cycles.' },
      {"q": "How do I create a custom window layout?", "a": "Open Windows Snapping and choose New Custom Value. Enter a name, X, Y, width and height. X and Y count from the top-left of the focused window’s usable display, in macOS points. Check the preview and optionally record a shortcut. Save, then focus a window and use the shortcut or choose the layout from the menu bar. On a smaller display, App Switch fits the layout inside the usable area."},
      {"q": "Where can I see my assigned shortcuts and gestures?", "a": "Open the App Switch keyboard icon in the menu bar. Running Apps shows saved app shortcuts alongside open apps. Windows Snapping shows assigned actions first, with unassigned actions under More. In Windows Snapping settings, expand More to set an unassigned shortcut. The Mouse Buttons, Magic Mouse and Trackpad menus show saved gestures and the actions they run."},
      { q: 'How do I install App Switch?', a: 'Download the disk image on an Apple silicon Mac running macOS 13 or later. Open the image, drag App Switch into Applications, then launch it from Applications.' },
      { q: 'How do I reopen App Switch?', a: 'Choose Open App Switch… from the keyboard icon in the macOS menu bar. Command–W closes settings and leaves hotkeys active. App Switch stays out of the Dock and Command–Tab.' },
      { q: 'How do I update App Switch?', a: 'If you have version 1.4 or earlier, download the current version from the [App Switch overview](/app-switch/), quit App Switch and replace the existing copy in Applications. Your shortcuts and license carry over. From version 1.5, the app checks for updates at launch and daily while running. Choose Check for Updates… from its menu bar icon to check manually. When a newer compatible release is available, choose Download and Relaunch or Later.' },
      { q: 'How do I set up my first shortcut?', a: 'Allow App Switch in System Settings → Privacy & Security → Accessibility. In App Switch, choose a running or installed app and select Set Shortcut. Click the modifier buttons for a tap shortcut, or select Record and press a combination. Save and try it from another app.' },
      { q: 'How do I set up a gesture?', a: 'Open Gestures at the top of the App Switch window and select your device. Choose Add Gesture and pick an input or use Detect. Choose an action, then save. App Switch needs Accessibility access. If a macOS gesture also fires, check your Mouse or Trackpad settings for a conflict.' },
      { q: 'How do I start using Windows Snapping?', a: 'Open App Switch from the keyboard icon in the menu bar. Select Windows at the top of the window and turn on Windows Snapping. Allow Accessibility access if prompted. Focus the window you want to arrange. You can try a layout from the Windows Snapping menu before assigning it a shortcut.' },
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
