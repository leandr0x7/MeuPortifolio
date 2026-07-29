/*
 * LaptopMockup — moldura de notebook desenhada em CSS puro.
 * Envolve qualquer screenshot em uma tela de MacBook estilizada:
 * bezel escuro com câmera, tela 16:10 e base (deck) com entalhe.
 */
export default function LaptopMockup({ src, alt, className = '' }) {
  return (
    <div className={`select-none ${className}`}>
      {/* Tela */}
      <div className="relative mx-auto w-[92%] rounded-t-[10px] border border-b-0 border-[#3a3a3c] bg-[#0b0b0c] p-[3%] pb-[2%] shadow-[0_-2px_18px_rgba(0,0,0,0.55)]">
        {/* Câmera */}
        <div className="absolute left-1/2 top-[1.4%] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#1f1f22] ring-1 ring-[#333]" />
        {/* Display */}
        <div className="overflow-hidden rounded-[4px] bg-black">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            draggable={false}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Base / deck do teclado */}
      <div className="relative mx-auto h-[10px] w-full rounded-b-[8px] rounded-t-[2px] bg-gradient-to-b from-[#2c2c2e] via-[#232325] to-[#161618] shadow-[0_6px_16px_rgba(0,0,0,0.5)]">
        {/* Entalhe de abertura */}
        <div className="absolute left-1/2 top-0 h-[4px] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[#0e0e0f]" />
        {/* Reflexo sutil na borda */}
        <div className="absolute inset-x-[6%] top-0 h-px bg-white/10" />
      </div>
    </div>
  )
}
