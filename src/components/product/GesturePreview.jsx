import clsx from 'clsx'
import { useState } from 'react'

function Device({ trackpad }) {
  return (
    <svg aria-hidden="true" className="h-11 w-12 shrink-0 text-[var(--accent)]" fill="none" viewBox="0 0 56 48">
      {trackpad ? (
        <>
          <rect fill="currentColor" fillOpacity=".10" height="32" rx="6" stroke="currentColor" strokeOpacity=".55" width="52" x="2" y="8" />
          <path d="M5 35h46" stroke="currentColor" strokeOpacity=".32" />
          <circle cx="18" cy="22" fill="currentColor" r="2.5" />
          <circle cx="28" cy="22" fill="currentColor" r="2.5" />
          <circle cx="38" cy="22" fill="currentColor" r="2.5" />
        </>
      ) : (
        <>
          <rect fill="currentColor" fillOpacity=".10" height="44" rx="13" stroke="currentColor" strokeOpacity=".55" width="27" x="14.5" y="2" />
          <path d="M17 35c4 6 18 6 22 0" stroke="currentColor" strokeOpacity=".32" />
          <path d="M24 28v-11m-3 3 3-3 3 3m5 8v-11m-3 3 3-3 3 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}

export function GesturePreview({ demo, image, alt }) {
  const [snap, setSnap] = useState(false)
  const selected = snap ? demo.trackpad : demo.mouse

  return (
    <figure aria-label={demo.label} className="w-full overflow-hidden rounded-[1.35rem] border border-line bg-canvas shadow-soft" role="group">
      <div className="relative isolate aspect-[8/5] overflow-hidden bg-[#171d40]">
        <div aria-hidden="true" className="absolute -right-12 -top-24 h-[132%] w-[90%] -rotate-12 rounded-[24%] bg-[#303f87]" />
        <div aria-hidden="true" className="absolute -bottom-[70%] -right-12 h-[142%] w-[98%] -rotate-12 rounded-[24%] bg-[#222c65]" />
        <p aria-live="polite" className="absolute left-[5%] top-[6%] text-sm font-semibold text-white sm:text-base" role="status">
          {selected.action}
        </p>
        <div
          aria-hidden="true"
          className={clsx(
            'absolute bottom-[6%] left-[5%] top-[18%] flex w-[44%] items-end rounded-xl border px-3 pb-2 sm:rounded-2xl',
            snap ? 'border-[#aab9ff] bg-[#aab9ff]/25' : 'border-dashed border-[#c1cbff]/60 bg-white/5',
          )}
        >
          <span className="text-xs font-medium text-[#dce3ff] sm:text-sm">{demo.target}</span>
        </div>
        <img
          alt={alt}
          className={clsx(
            'absolute top-[51%] h-auto -translate-y-1/2 rounded-lg border border-white/15 shadow-[0_14px_38px_#080d30aa] motion-safe:transition-[left,width] motion-safe:duration-500 sm:rounded-xl',
            snap ? 'left-[8%] w-[38%]' : 'left-[43%] w-[52%]',
          )}
          height={874}
          src={image}
          width={1020}
        />
      </div>
      <div className="grid grid-cols-2 divide-x divide-line">
        {[demo.mouse, demo.trackpad].map((example, index) => {
          const isTrackpad = index === 1
          return (
            <button
              aria-pressed={example === selected}
              className={clsx(
                'focus-ring flex cursor-pointer flex-col items-start gap-1 p-3 text-left transition-colors focus-visible:z-10 sm:flex-row sm:items-center sm:gap-3',
                example === selected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--accent-soft)]',
              )}
              key={example.device}
              onClick={() => setSnap(isTrackpad)}
              type="button"
            >
              <Device trackpad={isTrackpad} />
              <span>
                <span className="block text-sm font-semibold leading-tight text-ink sm:text-base">{example.device}</span>
                <span className="mt-1 block text-[13px] leading-tight text-slate sm:text-sm">{example.description}</span>
              </span>
            </button>
          )
        })}
      </div>
    </figure>
  )
}
