'use client';

import ReduxProvider from "../providers";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Desktop_Header from "@/components/layout/Desktop_Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReduxProvider>
    <div id="body" className="grid grid-cols-1 md:grid-cols-[72px_1fr] lg:grid-cols-[248px_1fr] relative ">
      <Sidebar />
      <div className="lg:p-1 min-w-0">
        <div className="lg:rounded-2xl lg:border lg:border-[var(--color-Border-border-primary)] overflow-hidden">
          <Header />
          <Desktop_Header />

            <main>{children}</main>
          
        </div>
      </div>
      
    </div>
    <div id="portal-root" className="relative z-50 h-auto"></div>
    </ReduxProvider>
  );
}
