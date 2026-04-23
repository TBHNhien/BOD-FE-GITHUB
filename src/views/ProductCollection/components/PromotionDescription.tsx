'use client'
interface Props{
  content?: string
}

/**
 * 
 * @alias helper
 * @description format data description promotion 
 */
const isHeadingLine = (line: string) => {
  const headingTexts = [
    'Ưu đãi đang áp dụng:',
    'Quý khách có thể đặt mua nhanh qua:',
    'Lưu ý:',
  ]

  return headingTexts.some((item) => line.startsWith(item))
}

const isBulletLine = (line: string) => {
  const trimmed = line.trim()
  return trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*')
}

const normalizeBulletText = (line: string) => {
  return line.replace(/^[•*\-]\s*/, '').trim()
}

const parseWebsiteLine = (line: string) => {
  const match = line.match(/^Website:\s*\[(https?:\/\/[^\]]+)\]$/i)
  if (!match) return null

  return {
    label: 'Website:',
    url: match[1],
  }
}

export default function PromotionDescription(props: Props) {
  const { content = '' } = props;
  const lines = content.split('\n').map((line) => line.trim()).filter((line) => line !== '')

  const elements: React.ReactNode[] = []
  let bulletBuffer: string[] = []
  let key = 0

  const flushBullets = () => {
    if (!bulletBuffer.length) return

    elements.push(
      <ul
        key={`ul-${key++}`}
        className="list-disc space-y-2 pl-5 text-sm text-[#737373]"
      >
        {bulletBuffer.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    )

    bulletBuffer = []
  }

  for (const line of lines) {
    if (isBulletLine(line)) {
      bulletBuffer.push(normalizeBulletText(line))
      continue
    }

    flushBullets()

    const website = parseWebsiteLine(line)
    if (website) {
      elements.push(
        <p key={`p-${key++}`} className="text-sm text-[#737373]">
          <span className="font-semibold text-[#404040]">{website.label} </span>
          <a
            href={'https://mebifarm.vn/product-list'}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-[#2563EB] underline"
          >
            {website.url}
          </a>
        </p>
      )
      continue
    }

    if (line.startsWith('Hotline:')) {
      elements.push(
        <p key={`p-${key++}`} className="text-sm text-[#737373]">
          <span className="font-semibold text-[#404040]">Hotline: </span>
          {line.replace(/^Hotline:\s*/i, '')}
        </p>
      )
      continue
    }

    if (line.startsWith('Lưu ý:')) {
      elements.push(
        <div key={`note-${key++}`} className="text-sm text-[#737373]">
          <span className="font-semibold text-[#404040]">Lưu ý: </span>
          <span>{line.replace(/^Lưu ý:\s*/i, '')}</span>
        </div>
      )
      continue
    }

    if (isHeadingLine(line)) {
      elements.push(
        <h4
          key={`h-${key++}`}
          className="pt-2 text-sm font-bold text-[#404040]"
        >
          {line}
        </h4>
      )
      continue
    }

    if (line.startsWith('#')) {
      elements.push(
        <p
          key={`hash-${key++}`}
          className="pt-1 text-sm text-[#737373]"
        >
          {line}
        </p>
      )
      continue
    }

    elements.push(
      <p key={`p-${key++}`} className="text-sm text-[#737373]">
        {line}
      </p>
    )
  }
  flushBullets()
  return <div className="flex flex-col gap-2">
    {elements}
  </div>
}