const modules = import.meta.glob(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

const photos = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, url]) => {
    const file = path.split('/').pop() || 'photo'
    return { url, name: file.replace(/\.[^.]+$/, '') }
  })

export default function Moments() {
  if (!photos.length) return null

  return (
    <section className="hub-moments">
      <header className="hub-section-head">
        <p className="eyebrow">Our moments</p>
        <h2 className="hub-section-title">Us, in pictures</h2>
        <p className="hub-section-sub">A few of our favourite moments together.</p>
      </header>

      <div className="moments-grid" data-count={Math.min(photos.length, 3)}>
        {photos.map((photo, index) => (
          <figure
            className="moment-frame"
            key={photo.url}
            style={{ '--photo-delay': `${index * 0.06}s` }}
          >
            <img src={photo.url} alt={`Aditya and Komal — moment ${index + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  )
}
