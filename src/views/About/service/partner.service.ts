import { PartnerFormValues } from '../types'

export const submitPartnerForm = async (
  values: PartnerFormValues
) => {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SHEET_SCRIPT_URL
  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })
}
