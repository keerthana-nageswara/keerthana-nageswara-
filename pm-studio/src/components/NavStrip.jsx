import { useEffect, useState } from 'react'

export default function NavStrip({ sections }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )
    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <div className="sticky top-16 z-30 bg-canvas/85 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-8 h-12 flex items-center gap-1 overflow-x-auto text-sm">
        {sections.map(s => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              active === s.id ? 'bg-ink text-white' : 'text-ink2 hover:bg-ink/5'
            }`}
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  )
}
