import { useMemo, useState } from 'react'

type SourceType = 'SILO' | 'DRYER' | 'COMPOUND'

type Choice = {
  id: string
  label: string
}

function Section({
  title,
  items,
  selectedId,
  onSelect,
}: {
  title: string
  items: Choice[]
  selectedId?: string
  onSelect: (id: string) => void
}) {
  return (
    <div className="bg-white/60 backdrop-blur rounded-xl shadow-card p-6 w-full">
      <div className="font-semibold text-gray-800 text-lg mb-3">{title}</div>
      <div className="flex flex-col gap-3">
        {items.map((it) => {
          const isActive = selectedId === it.id
          return (
            <button
              key={it.id}
              onClick={() => onSelect(it.id)}
              className={`w-full h-10 rounded-lg border text-sm font-medium tracking-wide transition-colors
                ${isActive ? 'bg-teal-700 text-white border-teal-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
            >
              {it.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function App() {
  const letters: Choice[] = useMemo(
    () => ['A', 'B', 'C', 'D'].map((l) => ({ id: l, label: l })),
    []
  )
  const compound: Choice[] = useMemo(
    () => ['A', 'B'].map((l) => ({ id: l, label: l })),
    []
  )

  const [sourceType, setSourceType] = useState<SourceType>('SILO')
  const [silo, setSilo] = useState<string>()
  const [dryer, setDryer] = useState<string>()
  const [compoundChoice, setCompoundChoice] = useState<string>()
  const [tag, setTag] = useState<'Unextracted' | 'Lactam' | undefined>()

  function handleNext() {
    window.print()
  }

  return (
    <div className="min-h-screen bg-mint-100">
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <div className="flex items-center gap-3 mb-3">
          <button className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white shadow-card border border-gray-200">
            EXCEL
          </button>
          <h1 className="text-2xl font-extrabold tracking-wide text-gray-800">
            CHOOSE SOURCE :
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Section title="SILO / BULK:" items={letters} selectedId={silo} onSelect={setSilo} />
          <Section title="DRYER:" items={letters} selectedId={dryer} onSelect={setDryer} />
          <Section title="COMPOUND:" items={compound} selectedId={compoundChoice} onSelect={setCompoundChoice} />
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-6">
          <button className="px-3 py-2 text-sm rounded-md bg-white border border-gray-200 shadow-card">
            Reprint
          </button>
          <div className="flex-1" />
          <button
            onClick={() => setTag('Unextracted')}
            className={`px-3 py-2 text-sm rounded-md border shadow-card ${
              tag === 'Unextracted' ? 'bg-teal-700 text-white border-teal-700' : 'bg-white border-gray-200'
            }`}
          >
            Unextracted
          </button>
          <button
            onClick={() => setTag('Lactam')}
            className={`px-3 py-2 text-sm rounded-md border shadow-card ${
              tag === 'Lactam' ? 'bg-teal-700 text-white border-teal-700' : 'bg-white border-gray-200'
            }`}
          >
            Lactam
          </button>
          <button
            onClick={handleNext}
            className="px-4 py-2 text-sm rounded-md bg-teal-700 text-white shadow-card"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

