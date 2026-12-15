import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import LogoTicker from "@/sections/LogoTicker";
import Features from "@/sections/Features";
import Collaboration from "@/sections/Collaboration";
import Introduction from "@/sections/Introduction";
import Workflow from "@/sections/Workflow";
import Manifesto from "@/sections/Manifesto";
import Roles from "@/sections/Roles";
import Handoff from "@/sections/Handoff";
import Capabilities from "@/sections/Capabilities";
import Integrations from "@/sections/Integrations";
import Faqs from "@/sections/Faqs";
import CallToAction from "@/sections/CallToAction";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime-400 focus:px-4 focus:py-2 focus:font-medium focus:text-neutral-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <LogoTicker />
        <Features />
        <Collaboration />
        <Introduction />
        <Workflow />
        <Manifesto />
        <Roles />
        <Handoff />
        <Capabilities />
        <Integrations />
        <Faqs />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
