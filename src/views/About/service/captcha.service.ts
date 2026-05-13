export const captchaService = {
  execute: async (action: string): Promise<string | null> => {
    return new Promise((resolve) => {
      const grecaptcha = (window as any).grecaptcha

      if (!grecaptcha) {
        resolve(null)
        return
      }

      grecaptcha.ready(async () => {
        try {
          const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
          const token = await grecaptcha.execute(siteKey, { action })
          resolve(token)
        } catch (error) {
          console.error('ReCAPTCHA execution error:', error)
          resolve(null)
        }
      })
    })
  },
}