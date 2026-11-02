import { useRef } from 'react'

/*
 * Moldura CSS de smartphone para estudos de caso mobile-first.
 * Espelha a ideia do LaptopMockup: chrome mínimo, display 9:19.5.
 * Aceita imagem ou vídeo (.mp4/.webm, sempre mudo). Clique abre em tela cheia.
 */
const isVideo = (src) => /\.(mp4|webm)$/i.test(src)

function Media({ src, alt, className, autoPlay = true }) {
  return isVideo(src) ? (
    <video
      src={src}
      aria-label={alt}
      autoPlay={autoPlay}
      muted
      loop
      playsInline
      preload={autoPlay ? 'metadata' : 'none'}
      className={className}
    />
  ) : (
    <img src={src} alt={alt} loading="lazy" draggable={false} className={className} />
  )
}

export default function PhoneMockup({ src, alt, className = '' }) {
  const dialog = useRef(null)

  return (
    <div className={`mx-auto w-full max-w-[280px] select-none md:max-w-[320px] ${className}`}>
      <button
        type="button"
        onClick={() => {
          dialog.current.showModal()
          dialog.current.querySelector('video')?.play()
        }}
        aria-label={`Ampliar: ${alt}`}
        className="relative block w-full cursor-zoom-in rounded-[2.2rem] border border-[#3a3a3c] bg-[#0b0b0c] p-[3%] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
      >
        {/* Dynamic Island */}
        <span className="absolute left-1/2 top-[1.1%] z-10 h-[18px] w-[28%] -translate-x-1/2 rounded-full bg-[#0b0b0c]" />
        {/* Display */}
        <span className="block overflow-hidden rounded-[1.7rem] bg-black">
          <Media src={src} alt={alt} className="aspect-[9/19.5] w-full object-cover object-top" />
        </span>
      </button>

      {/* tela cheia: clique em qualquer lugar ou Esc fecha */}
      <dialog
        ref={dialog}
        onClick={() => {
          dialog.current.close()
          dialog.current.querySelector('video')?.pause()
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {/* cópia em tela cheia só carrega e toca quando abre */}
        <Media
          src={src}
          alt={alt}
          autoPlay={false}
          className="max-h-[94vh] max-w-[94vw] cursor-zoom-out rounded-xl"
        />
      </dialog>
    </div>
  )
}
