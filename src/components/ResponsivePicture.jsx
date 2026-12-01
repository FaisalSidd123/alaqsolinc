export function ResponsivePicture({
  base,
  alt,
  className = '',
  eager = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  width,
  height
}) {
  return (
    <picture className={className}>
      <source
        type="image/webp"
        srcSet={`${base}-sm.webp 768w, ${base}.webp 1440w`}
        sizes={sizes}
      />
      <img
        src={`${base}.jpg`}
        srcSet={`${base}-sm.jpg 768w, ${base}.jpg 1440w`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : undefined}
      />
    </picture>
  );
}
