import { useState } from 'react'
import { Image } from 'antd'

interface ImageGridItem {
  src: string
  alt: string
}

interface ImageGridProps {
  images: ImageGridItem[]
}

const IMAGE_WIDTH = 148
const IMAGE_HEIGHT = 99
const MAX_STACK_LAYERS = 4
const STACK_PADDING = 14
// Góc xoay và độ lệch của từng lớp, lớp đầu nằm thẳng ở trên cùng
const STACK_POSES = [
  { rotate: 0, x: 0, y: 0 },
  { rotate: -7, x: -6, y: 2 },
  { rotate: 6, x: 6, y: -2 },
  { rotate: -13, x: -10, y: 4 },
]

// Các ảnh của một tin xếp chồng như một xấp ảnh hơi xoay lệch, ảnh đầu nằm thẳng trên cùng, bấm vào để xem lớn và lướt qua tất cả ảnh
export function ImageGrid({ images }: ImageGridProps) {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)

  const layers = images.slice(0, MAX_STACK_LAYERS)
  const hiddenCount = images.length - layers.length
  const padding = layers.length > 1 ? STACK_PADDING : 0

  return (
    <>
      <div className="relative" style={{ width: IMAGE_WIDTH + padding * 2, height: IMAGE_HEIGHT + padding * 2 }}>
        {layers.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setPreviewIndex(index)}
            className="absolute cursor-pointer overflow-hidden rounded-md border-2 border-white p-0 shadow-md dark:border-neutral-800"
            style={{
              width: IMAGE_WIDTH,
              height: IMAGE_HEIGHT,
              left: padding + STACK_POSES[index].x,
              top: padding + STACK_POSES[index].y,
              transform: `rotate(${STACK_POSES[index].rotate}deg)`,
              zIndex: layers.length - index,
            }}
          >
            <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
            {index === 0 && hiddenCount > 0 && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-lg font-semibold text-white">
                +{hiddenCount}
              </span>
            )}
          </button>
        ))}
      </div>
      <Image.PreviewGroup
        items={images.map((image) => image.src)}
        preview={{
          open: previewIndex !== null,
          current: previewIndex ?? 0,
          onOpenChange: (open) => {
            if (!open) setPreviewIndex(null)
          },
          onChange: (current) => setPreviewIndex(current),
        }}
      />
    </>
  )
}
