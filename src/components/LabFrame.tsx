import type { ReactNode } from 'react'

interface LabFrameProps {
  title: string
  children: ReactNode
}

export default function LabFrame({ title, children }: LabFrameProps) {
  return (
    <section className="lab-shell">
      <div className="flex items-center gap-3 border-b-2 border-grape-100 bg-white/70 px-5 py-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-grape-100 text-xl">
          🧪
        </span>
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
            Interactive lab
          </p>
          <h3 className="text-lg font-semibold leading-tight">{title}</h3>
        </div>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  )
}
