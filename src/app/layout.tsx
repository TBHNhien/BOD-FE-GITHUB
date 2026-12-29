import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { ENV } from "@/shared/config/env";
import { APP_METADATA } from "@/shared/config/app-metadata";
import { AppProviders } from "./_providers/AppProviders";
import "./globals.css";
import { registerMessages, tm, type MessageSource } from "@/shared/utils/message.utils";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  registerMessages(locale, (await getMessages()) as MessageSource);
  const description = tm(APP_METADATA.description, locale);

  return {
    metadataBase: new URL(ENV.APP_URL),
    applicationName: APP_METADATA.name,
    title: {
      default: APP_METADATA.name,
      template: `%s | ${APP_METADATA.name}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: APP_METADATA.name,
      title: APP_METADATA.name,
      description,
    },
    twitter: {
      card: "summary",
      title: APP_METADATA.name,
      description,
    },
    appleWebApp: {
      title: APP_METADATA.name,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      data-hide-mock={ENV.IS_LOCAL ? undefined : ""}
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground min-h-dvh font-sans antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AppProviders>{children}</AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
