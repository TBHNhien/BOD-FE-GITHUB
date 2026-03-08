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
    <>
      <Image src={image} alt={title} />
      <div className="flex flex-col items-center justify-center text-center">
        <p className="font-nunito text-base font-normal leading-6 text-[#0A0A0A]">
          {title}
        </p>
        {description && (
          <p className="font-nunito text-sm leading-5 text-[#737373]">
            {description}
          </p>
        )}
      </div>
    </>
  )
}

export default Empty
