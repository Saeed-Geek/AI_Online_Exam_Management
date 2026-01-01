

import { Host_Grotesk } from "next/font/google";
import "../globals.css";

import ClientLayout from "./ClientLayout";

const HostGro = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
     <html lang="en" suppressHydrationWarning>
      <head>
        {/* 🔥 Runs BEFORE hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  const theme = localStorage.getItem('theme') || 'light';
                  document.documentElement.classList.add(theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${HostGro.variable} antialiased bg-[var(--color-Background-bg-primary)] relative min-h-full`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
 

}
