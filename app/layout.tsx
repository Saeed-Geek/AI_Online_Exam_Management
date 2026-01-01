import "./globals.css";
import ReduxProvider from "./providers";
import { ThemeScript } from "./theme-script";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning >
      
      <body className="antialiased bg-[var(--color-Background-bg-primary)]">
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
