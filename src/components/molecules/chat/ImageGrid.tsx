interface ImageGridItem {
  src: string
  alt: string
}

interface ImageGridProps {
  images: ImageGridItem[]
}

// Lưới ảnh nhỏ của tin nhắn nhiều ảnh
export function ImageGrid({ images }: ImageGridProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {images.map((image) => (
        <img key={image.src} src={image.src} alt={image.alt} className="h-[99px] w-[148px] rounded-sm object-cover" />
      ))}
    </div>
  )
}
