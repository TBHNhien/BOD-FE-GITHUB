'use client'
interface Props {
  content?: string
}

export default function PromotionDescription(props: Props) {
  const {
    content,
  } = props;
  if (!content) 
    return null
  return (
    <div className="bg-white p-4 rounded-[8px]">
      <h2 className="md:text-lg md:leading-7 text-base leading-6 font-bold mb-2">Chi tiết chương trình khuyến mãi</h2>
      <div
        className="rich-text text-sm"
        dangerouslySetInnerHTML={{
          __html: content,
        }}
      />
    </div>
  )
}