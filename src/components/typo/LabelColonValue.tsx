export default function LabelColonValue({
  label,
  value,
  hasBorder = false,
}: {
  label: string
  value: string
  hasBorder?: boolean
}) {
  return (
    <div
      className={`mb-2 flex gap-1 text-black-2a ${hasBorder ? 'border-b border-gray-ed/80 pb-2' : ''}`}
    >
      <p className={`font-semibold ${hasBorder ? 'pl-6' : ''}`}>{label}:</p>
      <p className="">{value}</p>
    </div>
  )
}
