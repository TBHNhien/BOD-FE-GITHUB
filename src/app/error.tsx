'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <section className="min-h-screen flex-cen justify-center bg-calendar-bg bg-cover bg-no-repeat">
          <div className="text-black flex flex-col items-center justify-center rounded-3xl bg-white px-12 pb-12 pt-8 text-center shadow-xl">
            <h3 className="mt-8 text-4xl md:text-5xl">Something went wrong!</h3>
            <div className="flex-cen gap-4">
              {/* trying reload */}
              <span className="mt-2 text-xl">
                Trying to reload the page in a few seconds...
              </span>
              <span className="relative flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-4 w-4 rounded-full bg-green-84"></span>
              </span>
            </div>
          </div>
        </section>
      </body>
    </html>
  )
}
