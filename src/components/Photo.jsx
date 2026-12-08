
// Moldura de foto. Sem src, mostra "FOTO PENDENTE" com o caminho onde a imagem entra.

export default function Photo({
  slot,
  src,
  alt = '',
  ratio,
  mask = 'up',
  parallax = true,
  priority = false,
  className = ''
}) {
  return (
    <div
      className={`photo ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-mask={mask || undefined}
    >
      <div
        className="photo__inner"
        data-parallax={parallax ? '' : undefined}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <div
            className="placeholder"
            role="img"
            aria-label={`Foto pendente: ${slot}`}
          >
            <span className="placeholder__tag">
              FOTO PENDENTE
            </span>

            <span className="placeholder__slot">
              public/images/{slot}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
