import Image, { StaticImageData } from 'next/image'

interface EmptyProps {
  image: StaticImageData
  title: string
  description?: string
}

const Empty = ({
  image,
  title,
  description,
}: EmptyProps) => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 py-4">
      <Image 
        src={image} 
        alt={title} 
        className="h-[124px] w-[124px] object-contain md:h-[120px] md:w-[120px]"
      />
      <div className="flex flex-col items-center justify-center text-center">
        <p className="text-base leading-6">
          {title}
        </p>
        {description && (
          <p className="whitespace-pre-line text-sm leading-5 text-[#737373]">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

export default Empty
