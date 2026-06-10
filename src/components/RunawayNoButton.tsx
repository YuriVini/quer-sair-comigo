import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'

/** Frases que o botão exibe conforme vai fugindo (clampa na última). */
const FRASES = [
  'não...',
  'tem certeza? 🥺',
  'pensa bem...',
  'última chance!',
  'para! 😤',
  'kkkk não',
  'desiste 💀',
  'nunca 😎',
]

/** Distância (px) do cursor ao centro do botão para ele já fugir. */
const PROXIMIDADE = 120

/** Folga mínima das bordas da tela. */
const MARGIN = 12

type Pos = { top: number; left: number }
type Size = { w: number; h: number }

/**
 * Botão "não" que foge do mouse: reposiciona quando o cursor chega perto,
 * quando o usuário tenta clicar e também ao toque (mobile). Enquanto não fugiu
 * fica no fluxo normal ao lado do "SIM"; depois vira `position: fixed`.
 *
 * Ele nunca sai da tela nem some: além de sortear a posição dentro da viewport,
 * o `clamp()` de CSS (com `100vw`/`100svh`) limita o `left`/`top` às bordas e é
 * recalculado pelo próprio navegador a cada mudança de viewport (resize,
 * rotação, troca de frase que alarga o botão) — sem depender de eventos JS.
 */
export function RunawayNoButton({
  fugas,
  onEscape,
}: {
  fugas: number
  onEscape: () => void
}) {
  const btnRef = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState<Pos | null>(null)
  const [size, setSize] = useState<Size>({ w: 120, h: 52 })

  // Mantém sempre a versão mais recente de `fugir` para o listener global.
  const fugirRef = useRef<() => void>(() => {})
  const fugir = () => {
    const btn = btnRef.current
    const w = btn?.offsetWidth ?? 120
    const h = btn?.offsetHeight ?? 52
    const maxLeft = Math.max(MARGIN, window.innerWidth - w - MARGIN)
    const maxTop = Math.max(MARGIN, window.innerHeight - h - MARGIN)
    setPos({
      left: MARGIN + Math.random() * (maxLeft - MARGIN),
      top: MARGIN + Math.random() * (maxTop - MARGIN),
    })
    onEscape()
  }
  fugirRef.current = fugir

  // Mede o tamanho atual do botão (muda quando a frase muda) para alimentar o
  // limite do clamp. Roda antes do paint, então a correção não pisca.
  useLayoutEffect(() => {
    const btn = btnRef.current
    if (!btn) return
    const w = btn.offsetWidth
    const h = btn.offsetHeight
    setSize((s) => (s.w === w && s.h === h ? s : { w, h }))
  }, [fugas, pos])

  // Foge ANTES de o mouse encostar (desktop).
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const btn = btnRef.current
      if (!btn) return
      const r = btn.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      if (Math.hypot(e.clientX - cx, e.clientY - cy) < PROXIMIDADE) {
        fugirRef.current()
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const frase = FRASES[Math.min(fugas, FRASES.length - 1)]

  const style: CSSProperties =
    pos === null
      ? {}
      : {
          position: 'fixed',
          left: `clamp(${MARGIN}px, ${pos.left}px, calc(100vw - ${
            size.w + MARGIN
          }px))`,
          top: `clamp(${MARGIN}px, ${pos.top}px, calc(100svh - ${
            size.h + MARGIN
          }px))`,
          margin: 0,
          transition: 'top 0.15s ease, left 0.15s ease',
          zIndex: 50,
        }

  return (
    <button
      ref={btnRef}
      type="button"
      style={style}
      onMouseEnter={() => fugir()}
      onPointerDown={(e) => {
        e.preventDefault()
        fugir()
      }}
      onClick={(e) => {
        e.preventDefault()
        fugir()
      }}
      onTouchStart={(e) => {
        e.preventDefault()
        fugir()
      }}
      className="cursor-pointer rounded-full bg-white px-6 py-3 text-lg font-bold text-pink-400 shadow-sm ring-2 ring-pink-200 transition-colors hover:bg-pink-50"
    >
      {frase}
    </button>
  )
}
