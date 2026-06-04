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
      <div
        className="html-content"
        dangerouslySetInnerHTML={{
          __html: content,
        }}
      />
    </div>
  )
}