'use client'

import { Navbar } from "@/components/navbar";
import { TitleSection } from "@/components/title-section";
import { ServicesSection } from "@/components/services-section";
import { About } from "@/components/about";
import { WorksSection } from "@/components/works/works-section";
import { FaqSection } from "@/components/faq-section";
import { CertSection } from "@/components/certs/cert-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer"

import { TranslatorProvider, type Language } from "@/hooks/use-translator";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export const Home = ({ language }: { language: Language }) => {
  useEffect(() => {
    AOS.init({
      duration: 500,
    })
  }, [])
  return (
    <TranslatorProvider language={language}>
      <main className="w-full h-auto overflow-x-hidden">
        <div className="h-screen flex flex-col" id="home">
          <Navbar />
          <TitleSection />
        </div>
        <ServicesSection />
        <About />
        <WorksSection />
        <FaqSection />
        <CertSection />
        <ContactSection />
        <Footer />
      </main>
    </TranslatorProvider>
  );
}
