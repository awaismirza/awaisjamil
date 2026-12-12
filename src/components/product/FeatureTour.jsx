import clsx from 'clsx'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ease } from '../../lib/animation.js'

// A tabbed hero "sneak peek" that cycles through a product's main features.
// Each scene comes from product data; the visuals are decorative illustrations
// of the described behaviour, and the visible title and caption carry the meaning.

const stageText = 'text-[#dce3ff]'

function Keys({ keys, className }) {
  if (!keys?.length) return null
  return (
    <div className={clsx('flex items-center gap-1.5', className)}>
      {keys.map((key) => (
        <kbd
          className="min-w-[2rem] rounded-lg border border-white/25 bg-white/10 px-2 py-1 text-center font-sans text-xs font-semibold text-white shadow-[0_2px_0_#0008] backdrop-blur sm:text-sm"
          key={key}
        >
          {key}
        </kbd>
      ))}
    </div>
  )
}

function Panel({ className, children }) {
  return (
    <div className={clsx('rounded-xl border border-white/15 bg-[#f7f8fc] text-[#1b2140] shadow-[0_18px_44px_#060b2bcc] dark:bg-[#f7f8fc]', className)}>
      {children}
    </div>
  )
}

function ImageScene({ scene }) {
  return (
    <>
      <div className="absolute inset-x-[5%] bottom-[5%] top-[17%] flex items-center justify-center">
        <motion.img
          alt=""
          animate={{ opacity: 1, y: 0 }}
          className="max-h-full w-auto max-w-full rounded-lg border border-white/15 object-contain shadow-[0_18px_44px_#060b2bcc]"
          initial={{ opacity: 0, y: 12 }}
          src={scene.image}
          transition={{ duration: 0.6, ease }}
        />
      </div>
      <Keys className="absolute right-[5%] top-[5%]" keys={scene.keys} />
    </>
  )
}

function Window({ className, title, accent }) {
  return (
    <div className={clsx('absolute overflow-hidden rounded-lg border border-white/20 shadow-[0_12px_30px_#050a28aa]', accent ? 'bg-[#e9edff]' : 'bg-[#f7f8fc]', className)}>
      <div className="flex items-center gap-1 border-b border-black/10 px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff6159]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c941]" />
        <span className="ml-1.5 truncate text-[10px] font-semibold text-[#1b2140]">{title}</span>
      </div>
      <div className="space-y-1.5 p-2.5">
        <div className="h-1.5 w-3/4 rounded bg-[#1b2140]/15" />
        <div className="h-1.5 w-1/2 rounded bg-[#1b2140]/10" />
        <div className="h-1.5 w-2/3 rounded bg-[#1b2140]/10" />
      </div>
    </div>
  )
}

function SnapScene({ scene, reduce }) {
  const loop = reduce ? { duration: 0 } : { duration: 4.2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.4 }
  const [first, second] = scene.windows ?? ['Notes', 'Calendar']
  return (
    <>
      <div className="absolute inset-x-[5%] bottom-[16%] top-[18%] rounded-xl border border-dashed border-white/20" />
      <motion.div
        animate={reduce ? { left: '5%', top: '18%', width: '44.5%', height: '66%' } : {
          left: ['22%', '5%', '5%', '22%'], top: ['26%', '18%', '18%', '26%'], width: ['48%', '44.5%', '44.5%', '48%'], height: ['52%', '66%', '66%', '52%'],
        }}
        className="absolute"
        transition={{ ...loop, times: [0, 0.2, 0.85, 1] }}
      >
        <Window accent className="inset-0" title={first} />
      </motion.div>
      <motion.div
        animate={reduce ? { left: '50.5%', top: '18%', width: '44.5%', height: '66%' } : {
          left: ['44%', '44%', '50.5%', '50.5%', '44%'], top: ['34%', '34%', '18%', '18%', '34%'], width: ['42%', '42%', '44.5%', '44.5%', '42%'], height: ['48%', '48%', '66%', '66%', '48%'],
        }}
        className="absolute"
        transition={{ ...loop, times: [0, 0.35, 0.55, 0.85, 1] }}
      >
        <Window className="inset-0" title={second} />
      </motion.div>
      <Keys className="absolute bottom-[4%] right-[5%]" keys={scene.keys} />
    </>
  )
}

function GestureScene({ scene, reduce }) {
  const loop = reduce ? { duration: 0 } : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
  return (
    <>
      <motion.div
        animate={reduce ? { left: '5%', width: '44.5%' } : { left: ['40%', '40%', '5%', '5%', '40%'], width: ['52%', '52%', '44.5%', '44.5%', '52%'] }}
        className="absolute bottom-[16%] top-[18%]"
        transition={{ ...loop, times: [0, 0.3, 0.45, 0.9, 1] }}
      >
        <Window accent className="inset-0" title={scene.window ?? 'Safari'} />
      </motion.div>
      <div className="absolute bottom-[4%] right-[5%] flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur">
        <div className="relative grid h-9 w-14 place-items-center rounded-md border border-white/40 bg-white/10">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <motion.span
                animate={reduce ? { opacity: 1 } : { opacity: [0.35, 0.35, 1, 0.35], scale: [1, 1, 1.35, 1] }}
                className="h-2 w-2 rounded-full bg-white"
                key={dot}
                transition={{ ...loop, times: [0, 0.22, 0.3, 0.42] }}
              />
            ))}
          </div>
        </div>
        <span className={clsx('text-xs font-semibold', stageText)}>{scene.gesture}</span>
      </div>
    </>
  )
}

function PaletteScene({ scene }) {
  return (
    <Panel className="absolute left-1/2 top-[16%] w-[78%] -translate-x-1/2 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2.5">
        <span className="text-sm text-[#5b6390]">⌕</span>
        <span className="text-sm font-medium">{scene.query}</span>
        <motion.span animate={{ opacity: [1, 0, 1] }} className="-ml-1.5 h-4 w-px bg-[#364fbe]" transition={{ duration: 1, repeat: Infinity }} />
        <span className="ml-auto rounded bg-[#1b2140]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#5b6390]">{scene.scope}</span>
      </div>
      <ul className="p-1.5">
        {scene.results.map((result, index) => (
          <li className={clsx('flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-[13px]', index === 0 && 'bg-[#364fbe] text-white')} key={result.label}>
            <result.icon className={index === 0 ? 'text-white' : 'text-[#364fbe]'} size={14} />
            <span className="font-medium">{result.label}</span>
            <span className={clsx('ml-auto text-[10px] sm:text-[11px]', index === 0 ? 'text-white/80' : 'text-[#5b6390]')}>{result.hint}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function PresentationScene({ scene, reduce }) {
  return (
    <>
      <div className="absolute inset-x-[5%] bottom-[15%] top-[17%] overflow-hidden rounded-xl border border-white/15 bg-[#f7f8fc]">
        <div className="space-y-2 p-4">
          <div className="h-2.5 w-1/3 rounded bg-[#1b2140]/30" />
          <div className="h-2 w-3/4 rounded bg-[#1b2140]/12" />
          <div className="h-2 w-2/3 rounded bg-[#1b2140]/12" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-10 rounded bg-[#364fbe]/20" />
            <div className="h-10 rounded bg-[#364fbe]/30" />
            <div className="h-10 rounded bg-[#364fbe]/15" />
          </div>
        </div>
        <motion.div
          animate={reduce ? {} : { x: ['0%', '12%', '0%'] }}
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-[200%]"
          style={{ background: 'radial-gradient(circle at 42% 62%, transparent 0 7%, rgba(6, 10, 40, .72) 7.5%)' }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <svg className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 60">
          <motion.path
            animate={{ pathLength: 1 }}
            d="M58 18c8-6 22-5 25 3s-6 14-16 13-14-8-9-16"
            initial={{ pathLength: reduce ? 1 : 0 }}
            stroke="#ff5a5f"
            strokeLinecap="round"
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 4 }}
          />
          <motion.path
            animate={{ pathLength: 1 }}
            d="M20 50 46 40m0 0-6-1m6 1-3 5"
            initial={{ pathLength: reduce ? 1 : 0 }}
            stroke="#ffd23f"
            strokeLinecap="round"
            strokeLinejoin="round"
            transition={{ duration: 1.2, delay: 1.4, ease: 'easeInOut' }}
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 4 }}
          />
        </svg>
      </div>
      <div className="absolute bottom-[4%] left-[5%] flex flex-wrap gap-1.5">
        {scene.modifiers.map((modifier) => (
          <span className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white sm:text-[11px]" key={modifier}>
            {modifier}
          </span>
        ))}
      </div>
    </>
  )
}

function SwitchesScene({ scene }) {
  return (
    <Panel className="absolute right-[5%] top-[14%] w-[72%] p-2.5 sm:w-[64%]">
      <div className="grid grid-cols-3 gap-1.5">
        {scene.tiles.map((tile) => (
          <div
            className={clsx('flex flex-col items-start gap-1.5 rounded-lg p-2', tile.on ? 'bg-[#364fbe] text-white' : 'bg-[#1b2140]/[0.06]')}
            key={tile.label}
          >
            <tile.icon className={tile.on ? 'text-white' : 'text-[#364fbe]'} size={15} />
            <span className="text-[10px] font-semibold leading-tight sm:text-[11px]">{tile.label}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function TweaksScene({ scene }) {
  return (
    <Panel className="absolute left-1/2 top-[16%] w-[82%] -translate-x-1/2 divide-y divide-black/10 px-3">
      {scene.rows.map((row, index) => (
        <div className={clsx('flex items-center gap-3 py-2', index > 2 && 'max-sm:hidden')} key={row.label}>
          <row.icon className="shrink-0 text-[#364fbe]" size={15} />
          <span className="min-w-0">
            <span className="block text-xs font-semibold sm:text-[13px]">{row.label}</span>
            <span className="block truncate text-[10px] text-[#5b6390] sm:text-[11px]">{row.detail}</span>
          </span>
          <motion.span
            animate={{ backgroundColor: row.on ? '#364fbe' : '#c9cde0' }}
            className="relative ml-auto h-4 w-7 shrink-0 rounded-full"
            initial={{ backgroundColor: '#c9cde0' }}
            transition={{ delay: 0.3 + index * 0.15 }}
          >
            <motion.span
              animate={{ x: row.on ? 12 : 0 }}
              className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white shadow"
              initial={{ x: 0 }}
              transition={{ delay: 0.3 + index * 0.15 }}
            />
          </motion.span>
        </div>
      ))}
    </Panel>
  )
}

function PickerScene({ scene }) {
  return (
    <>
      <Window className="bottom-[10%] left-[5%] top-[18%] w-[46%]" title={scene.source} />
      <Panel className="absolute left-[34%] top-[26%] w-[56%] overflow-hidden">
        <div className="border-b border-black/10 px-3 py-2">
          <p className="text-xs font-bold sm:text-[13px]">{scene.host}</p>
          <p className="truncate text-[10px] text-[#5b6390] sm:text-[11px]">{scene.link}</p>
        </div>
        <ul className="p-1.5">
          {scene.browsers.map((browser, index) => (
            <li className={clsx('flex items-center gap-2 rounded-lg px-2 py-1', index === 0 && 'bg-[#364fbe] text-white', index > 2 && 'max-sm:hidden')} key={browser.name}>
              <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: browser.color }} />
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold leading-tight sm:text-xs">{browser.name}</span>
                {browser.detail ? <span className={clsx('block text-[10px] leading-tight', index === 0 ? 'text-white/75' : 'text-[#5b6390]')}>{browser.detail}</span> : null}
              </span>
              <span className={clsx('ml-auto text-[10px] font-semibold', index === 0 ? 'text-white/85' : 'text-[#5b6390]')}>{index + 1}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  )
}

const scenes = {
  image: ImageScene,
  snap: SnapScene,
  gesture: GestureScene,
  palette: PaletteScene,
  presentation: PresentationScene,
  switches: SwitchesScene,
  tweaks: TweaksScene,
  picker: PickerScene,
}

export function FeatureTour({ tour }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const tabs = useRef(null)
  const scene = tour.scenes[active]
  const Scene = scenes[scene.visual] ?? ImageScene

  function select(index) {
    const next = (index + tour.scenes.length) % tour.scenes.length
    setActive(next)
    const strip = tabs.current
    const tab = strip?.children[next]
    if (strip && tab) strip.scrollTo({ left: tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' })
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      const next = active + (event.key === 'ArrowRight' ? 1 : -1)
      select(next)
      tabs.current?.children[(next + tour.scenes.length) % tour.scenes.length]?.focus()
    }
  }

  return (
    <figure
      aria-label={tour.label}
      className="w-full overflow-hidden rounded-[1.35rem] border border-line bg-canvas shadow-soft"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="group"
    >
      <div aria-hidden="true" className="relative isolate aspect-[8/5] overflow-hidden bg-[#171d40]">
        <div className="absolute -right-12 -top-24 h-[132%] w-[90%] -rotate-12 rounded-[24%] bg-[#303f87]" />
        <div className="absolute -bottom-[70%] -right-12 h-[142%] w-[98%] -rotate-12 rounded-[24%] bg-[#222c65]" />
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            animate={{ opacity: 1 }}
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key={scene.id}
            transition={{ duration: 0.3 }}
          >
            <p className="absolute left-[5%] top-[6%] text-sm font-semibold text-white sm:text-base">{scene.title}</p>
            <Scene reduce={reduce} scene={scene} />
          </motion.div>
        </AnimatePresence>
        {scene.badge ? (
          <span className="absolute right-[5%] top-[5.5%] z-10 rounded-full bg-[#aab9ff] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#171d40] sm:text-[11px]">
            {scene.badge}
          </span>
        ) : null}
      </div>

      <div className="border-t border-line">
        <div aria-label={tour.label} className="no-scrollbar flex gap-1 overflow-x-auto p-2" onKeyDown={onKeyDown} ref={tabs} role="tablist">
          {tour.scenes.map((item, index) => {
            const selected = index === active
            return (
              <button
                aria-controls="feature-tour-caption"
                aria-selected={selected}
                className={clsx(
                  'focus-ring relative shrink-0 overflow-hidden rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors',
                  selected ? 'bg-[var(--accent-soft)] text-ink' : 'text-slate hover:text-ink',
                )}
                key={item.id}
                onClick={() => select(index)}
                role="tab"
                tabIndex={selected ? 0 : -1}
                type="button"
              >
                {item.label}
                {item.badge ? <span className="ml-1.5 align-middle text-[10px] font-bold text-[var(--accent)]">{tour.badgeShort ?? 'New'}</span> : null}
                {selected && !reduce ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-0.5 origin-left rounded-full bg-[var(--accent)]"
                    key={`${item.id}-progress`}
                    onAnimationEnd={() => select(index + 1)}
                    style={{ animation: `tour-progress ${tour.interval ?? 5000}ms linear both`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                ) : null}
              </button>
            )
          })}
        </div>
        <p aria-live={paused ? 'polite' : 'off'} className="min-h-[3.5rem] px-4 pb-4 pt-1 text-sm leading-6 text-slate" id="feature-tour-caption" role="tabpanel">
          <span className="font-semibold text-ink">{scene.label}. </span>
          {scene.caption}
        </p>
      </div>
    </figure>
  )
}
