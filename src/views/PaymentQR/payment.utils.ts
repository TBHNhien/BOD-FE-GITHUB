export interface PaymentParams {
  qr: string
  code: string
  amount: number
  token: string
}

export interface TokenPayload {
  OrderCode: string
  Amount: number
  Exp: number
}

export type ValidationResult =
  | { status: 'missing_params' }
  | { status: 'invalid_amount' }
  | { status: 'invalid_token' }
  | { status: 'token_mismatch'; params: PaymentParams; tokenPayload: TokenPayload }
  | { status: 'token_expired'; params: PaymentParams; tokenPayload: TokenPayload }
  | { status: 'valid'; params: PaymentParams; tokenPayload: TokenPayload }

export function decodeTokenPayload(token: string): TokenPayload | null {
  try {
    const [payloadB64] = token.split('.')
    if (!payloadB64) return null

    const decoded = JSON.parse(atob(payloadB64))

    if (
      typeof decoded.OrderCode !== 'string' ||
      typeof decoded.Amount !== 'number' ||
      typeof decoded.Exp !== 'number'
    ) {
      return null
    }

    return decoded as TokenPayload
  } catch {
    return null
  }
}

export function parseAndValidatePaymentParams(
  searchParams: Pick<URLSearchParams, 'get'>
): ValidationResult {
  const qr = searchParams.get('qr')
  const code = searchParams.get('code')
  const amountStr = searchParams.get('amount')
  const token = searchParams.get('token')

  if (!qr || !code || !amountStr || !token) {
    return { status: 'missing_params' }
  }

  const amount = Number(amountStr)
  if (!Number.isFinite(amount) || amount <= 0) {
    return { status: 'invalid_amount' }
  }

  const tokenPayload = decodeTokenPayload(token)
  if (!tokenPayload) {
    return { status: 'invalid_token' }
  }

  const params: PaymentParams = { qr, code, amount, token }

  if (tokenPayload.OrderCode !== code || tokenPayload.Amount !== amount) {
    return { status: 'token_mismatch', params, tokenPayload }
  }

  const nowInSeconds = Math.floor(Date.now() / 1000)
  if (nowInSeconds > tokenPayload.Exp) {
    return { status: 'token_expired', params, tokenPayload }
  }

  return { status: 'valid', params, tokenPayload }
}
