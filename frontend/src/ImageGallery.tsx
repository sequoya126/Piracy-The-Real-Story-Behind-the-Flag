import { useId } from 'react'

export type GalleryImage = {
  src: string
  alt: string
  caption?: string
}

type ImageGalleryProps = {
  images: GalleryImage[]
  title?: string
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      style={{ width: '100%', maxWidth: '48rem' }}
    >
      {title && (
        <h2 id={headingId} style={{ margin: '0 0 0.75rem' }}>
          {title}
        </h2>
      )}
      <div className="image-gallery">
        {images.map((image) => (
          <figure key={image.src} className="image-gallery__item">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="image-gallery__image"
            />
            {image.caption && (
              <figcaption className="image-gallery__caption">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}
