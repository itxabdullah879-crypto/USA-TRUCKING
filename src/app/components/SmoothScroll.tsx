import { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import { useLocation } from "react-router";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const locomotiveScrollRef = useRef<LocomotiveScroll | null>(null);
    const { pathname } = useLocation();

    useEffect(() => {
        // Initialize Locomotive Scroll V5
        // V5 is much simpler and uses Lenis under the hood
        locomotiveScrollRef.current = new LocomotiveScroll({
            lenisOptions: {
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
            }
        });

        return () => {
            if (locomotiveScrollRef.current) {
                locomotiveScrollRef.current.destroy();
            }
        };
    }, []);

    useEffect(() => {
        // Scroll to top on route change
        if (locomotiveScrollRef.current) {
            locomotiveScrollRef.current.scrollTo(0, { immediate: true });
        }
    }, [pathname]);

    return (
        <div data-scroll-container ref={scrollRef}>
            {children}
        </div>
    );
}
