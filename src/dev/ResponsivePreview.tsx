import { useEffect, useRef, useState } from 'react'
import { Smartphone, Monitor } from 'lucide-react'

type PreviewMode = 'desktop' | 'mobile'

const PREVIEW_VIEWPORTS: Record<
  PreviewMode,
  { width: number; height: number; label: string }
> = {
  desktop: { width: 1440, height: 900, label: 'Desktop · 1440px' },
  mobile: { width: 390, height: 844, label: 'Mobile · 390px' },
}

export function ResponsivePreview() {
  const [mode, setMode] = useState<PreviewMode>('desktop')
  const [availableWidth, setAvailableWidth] = useState(0)
  const previewAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previewArea = previewAreaRef.current
    if (!previewArea) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) setAvailableWidth(entry.contentRect.width)
    })
    observer.observe(previewArea)

    return () => observer.disconnect()
  }, [])

  const viewport = PREVIEW_VIEWPORTS[mode]
  const frameWidth = viewport.width + 16
  const scale = Math.min(
    1,
    Math.max(0.1, (availableWidth - 16) / frameWidth),
  )
  const frameHeight = viewport.height + 48
  const route = `${window.location.pathname}${window.location.search}${window.location.hash}`

  return (
    <div className="min-h-screen bg-warm-linen/60 text-primary">
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 shadow-soft backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-dusty-rose">
              Developer-only preview
            </p>
            <h1 className="mt-1 font-serif text-xl text-primary">
              The Borrow Club responsive viewport
            </h1>
          </div>
          <div
            role="group"
            aria-label="Choose preview viewport"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={mode === 'desktop'}
              onClick={() => setMode('desktop')}
              className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                mode === 'desktop'
                  ? 'border-primary bg-primary text-background'
                  : 'border-border bg-surface text-primary hover:border-primary/40'
              }`}
            >
              <Monitor aria-hidden="true" className="size-4" />
              Desktop · 1440px
            </button>
            <button
              type="button"
              aria-pressed={mode === 'mobile'}
              onClick={() => setMode('mobile')}
              className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                mode === 'mobile'
                  ? 'border-primary bg-primary text-background'
                  : 'border-border bg-surface text-primary hover:border-primary/40'
              }`}
            >
              <Smartphone aria-hidden="true" className="size-4" />
              Mobile · 390px
            </button>
          </div>
        </div>
        <p aria-live="polite" className="sr-only">
          Preview mode: {viewport.label}
        </p>
      </header>

      <main className="mx-auto max-w-[1600px] px-2 py-6 sm:px-6">
        <div
          ref={previewAreaRef}
          className="flex min-h-[calc(100vh-7rem)] justify-center overflow-hidden"
        >
          <div
            style={{
              width: frameWidth * scale,
              height: frameHeight * scale,
            }}
          >
            <div
              className={`overflow-hidden border-8 border-graphite bg-background shadow-[0_24px_70px_rgba(32,44,70,0.2)] ${
                mode === 'mobile' ? 'rounded-[2rem]' : 'rounded-2xl'
              }`}
              style={{
                width: frameWidth,
                height: frameHeight,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <div className="flex h-8 items-center justify-center bg-graphite text-xs font-semibold tracking-wide text-background">
                {viewport.label}
              </div>
              <iframe
                title={`${viewport.label} application preview`}
                src={route}
                className="block border-0 bg-background"
                style={{
                  width: viewport.width,
                  height: viewport.height,
                }}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
