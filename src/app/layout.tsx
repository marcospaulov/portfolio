import {
  LocaleProvider,
  SiteFooter,
  SiteHeader,
  THEME_INIT_SCRIPT,
  ThemeProvider,
} from "@components/layout";
import type { Metadata } from "next";
import { Sofia_Sans } from "next/font/google";
import "./globals.css";

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marcos Paulo Vimieiro | Desenvolvedor Full Stack",
  description:
    "Portfólio de Marcos Paulo Vimieiro, Desenvolvedor Full Stack em Minas Gerais com foco em Node.js, Java, React, Next.js e aplicações com IA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${sofiaSans.variable} h-full antialiased`}
    >
      <head>
        <script>{THEME_INIT_SCRIPT}</script>
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <LocaleProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
