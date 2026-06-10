import { useState } from 'react'
import confetti from 'canvas-confetti'
import { TenorGif } from './components/TenorGif'
import { RunawayNoButton } from './components/RunawayNoButton'

// Pétalas do fundo: posições e tempos aleatórios, geradas uma única vez.
const EMOJIS_PETALA = ['🌸', '🌸', '🌷', '💮', '🌸']
const PETALAS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 12,
  duration: 9 + Math.random() * 9,
  size: 16 + Math.random() * 22,
  emoji: EMOJIS_PETALA[Math.floor(Math.random() * EMOJIS_PETALA.length)],
}))

/** Explosão de corações + confete rosa. */
function comemorar() {
  const heart = confetti.shapeFromText({ text: '💖', scalar: 2.4 })
  confetti({
    particleCount: 36,
    spread: 360,
    startVelocity: 32,
    scalar: 2.2,
    ticks: 110,
    gravity: 0.7,
    decay: 0.93,
    shapes: [heart],
    origin: { x: 0.5, y: 0.42 },
  })
  confetti({
    particleCount: 140,
    spread: 90,
    startVelocity: 38,
    origin: { y: 0.62 },
    colors: ['#ff6b9d', '#ffc1d9', '#ff85b3', '#ffffff', '#ffd6e7'],
  })
  setTimeout(() => {
    confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0 }, colors: ['#ff6b9d', '#ffc1d9', '#fff'] })
    confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1 }, colors: ['#ff6b9d', '#ffc1d9', '#fff'] })
  }, 250)
}

function App() {
  const [aceitou, setAceitou] = useState(false)
  const [fugas, setFugas] = useState(0)

  const aceitar = () => {
    setAceitou(true)
    comemorar()
  }

  // O "SIM" cresce um pouco a cada fuga do "não" (até um limite).
  const simScale = 1 + Math.min(fugas, 8) * 0.07

  return (
    <div className="relative min-h-svh overflow-hidden bg-gradient-to-b from-rose-100 via-pink-50 to-rose-100">
      {/* Pétalas caindo */}
      {PETALAS.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}vw`,
            fontSize: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}

      {/* Cartão central */}
      <main className="relative z-10 flex min-h-svh items-center justify-center p-4">
        <div className="w-full max-w-md rounded-[2rem] bg-white/95 p-8 text-center shadow-2xl shadow-pink-200/60 ring-1 ring-pink-100 sm:p-10">
          <TenorGif className="w-full max-w-[240px]" />

          {!aceitou ? (
            <>
              <h1 className="mt-6 text-3xl font-extrabold leading-snug text-pink-500 sm:text-4xl">
                🌸 Quer sair comigo? 🌸
              </h1>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={aceitar}
                  style={{ transform: `scale(${simScale})` }}
                  className="cursor-pointer rounded-full bg-pink-500 px-8 py-3 text-lg font-extrabold text-white shadow-lg shadow-pink-300/60 transition-transform duration-300 hover:bg-pink-600"
                >
                  SIM 💕
                </button>
                <RunawayNoButton fugas={fugas} onEscape={() => setFugas((f) => f + 1)} />
              </div>

              {fugas > 0 && (
                <p className="mt-6 text-sm font-semibold text-pink-300">
                  vai, clica no SIM 🥹 (o "não" não tá colaborando)
                </p>
              )}
            </>
          ) : (
            <div className="mt-6">
              <h1 className="text-3xl font-extrabold text-pink-500 sm:text-4xl">
                Eba! Eu sabia! 💕
              </h1>
              <p className="mt-3 text-lg font-semibold text-pink-400">
                Mal posso esperar pelo nosso date 🥰
              </p>
              <p className="mt-4 text-3xl">🎉💖🌸💌🐱</p>
              <button
                type="button"
                onClick={comemorar}
                className="mt-7 cursor-pointer rounded-full bg-pink-100 px-6 py-2.5 text-base font-bold text-pink-500 transition-colors hover:bg-pink-200"
              >
                mais confete! 🎊
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
