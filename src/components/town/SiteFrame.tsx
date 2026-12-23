"use client";
import { usePathname } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const town = usePathname() === "/";
  return (
    <>
      {!town && <Header />}
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {!town && <Footer />}
    </>
  );
}
