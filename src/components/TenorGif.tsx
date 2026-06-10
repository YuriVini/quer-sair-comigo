import { memo } from 'react'

const POST_ID = '4215849773729832194'

/**
 * Embed do Tenor (gato scuba) renderizado como iframe direto.
 *
 * O snippet oficial do Tenor usa um `<script>` (embed.js) que varre o DOM e
 * troca a `<div class="tenor-gif-embed">` por este mesmo iframe. Em React,
 * injetar/remover esse script fora do ciclo do componente é frágil (StrictMode,
 * remounts) — então renderizamos diretamente o iframe que ele geraria. Mesmo
 * resultado visual, sem manipular o DOM por fora do React.
 */
export const TenorGif = memo(function TenorGif({
  className = '',
}: {
  className?: string
}) {
  return (
    <div className={`mx-auto overflow-hidden rounded-2xl ${className}`}>
      {/* padding-top:100% mantém o quadro quadrado (aspect-ratio 1:1) */}
      <div style={{ position: 'relative', paddingTop: '100%' }}>
        <iframe
          src={`https://tenor.com/embed/${POST_ID}`}
          title="Kucing Scuba Scuba Cat Sticker"
          allowFullScreen
          scrolling="no"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            border: 0,
          }}
        />
      </div>
    </div>
  )
})
