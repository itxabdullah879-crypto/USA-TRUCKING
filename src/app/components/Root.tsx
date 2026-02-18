import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingCTA } from "./FloatingCTA";
import { ScrollToTop } from "./ScrollToTop";
import { AnimatedTruck } from "./AnimatedTruck";
import { useGSAPReveal } from "../hooks/useGSAPReveal";
import { SmoothScroll } from "./SmoothScroll";

export function Root() {
  useGSAPReveal();

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <div className="scroll-progress" />
      <Header />
      <SmoothScroll>
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </SmoothScroll>
      <FloatingCTA />
      <AnimatedTruck />
    </div>
  );
}