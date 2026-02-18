import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocation } from "react-router";

gsap.registerPlugin(ScrollTrigger);

export function useGSAPReveal() {
    const { pathname } = useLocation();

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Refresh ScrollTrigger on route change
            ScrollTrigger.refresh();

            // 0. Global Scroll Progress Bar
            const progBar = document.querySelector(".scroll-progress");
            if (progBar) {
                gsap.to(progBar, {
                    width: "100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: document.body,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 0.3,
                    },
                });
            }

            // 1. Enhanced Scroll Reveal (.reveal-up)
            const revealElements = document.querySelectorAll(".reveal-up");
            revealElements.forEach((el) => {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    },
                    y: 60,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    clearProps: "all"
                });
            });

            // 2. Staggered Children Animations (.stagger-reveal)
            const staggerSections = document.querySelectorAll(".stagger-reveal");
            staggerSections.forEach((section) => {
                const children = section.querySelectorAll(".stagger-item");
                if (children.length > 0) {
                    gsap.from(children, {
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        },
                        y: 40,
                        opacity: 0,
                        duration: 1,
                        stagger: 0.15,
                        ease: "power3.out",
                        clearProps: "all"
                    });
                }
            });

            // 3. Text Reveal Animation (.text-animate) - Simulate SplitText
            const textElements = document.querySelectorAll(".text-animate");
            textElements.forEach((el) => {
                const text = el.textContent || "";
                const words = text.split(" ");
                el.innerHTML = words
                    .map(word => `<span class="word-wrapper"><span class="word-inner" style="display:inline-block">${word}</span></span>`)
                    .join(" ");

                const wordInners = el.querySelectorAll(".word-inner");
                gsap.from(wordInners, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    },
                    y: "100%",
                    opacity: 0,
                    duration: 1,
                    stagger: 0.05,
                    ease: "power4.out",
                });
            });

            // 4. Image Reveal Animation (.image-reveal)
            const imageElements = document.querySelectorAll(".image-reveal");
            imageElements.forEach((el) => {
                gsap.to(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 80%",
                        onEnter: () => el.classList.add("revealed"),
                    },
                    opacity: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: "power2.out",
                });
            });

            // 5. Magnetic Button Effect (.magnetic)
            const magneticButtons = document.querySelectorAll(".magnetic");
            magneticButtons.forEach((btn) => {
                btn.addEventListener("mousemove", (e: any) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    gsap.to(btn, {
                        x: x * 0.3,
                        y: y * 0.3,
                        duration: 0.5,
                        ease: "power2.out",
                    });
                });

                btn.addEventListener("mouseleave", () => {
                    gsap.to(btn, {
                        x: 0,
                        y: 0,
                        duration: 0.5,
                        ease: "elastic.out(1, 0.3)",
                    });
                });
            });

            // 6. Parallax Effects (.parallax)
            const parallaxElements = document.querySelectorAll(".parallax");
            parallaxElements.forEach((el) => {
                const speed = parseFloat(el.getAttribute("data-parallax-speed") || "0.2");
                const dir = el.getAttribute("data-parallax-dir") || "y";

                gsap.to(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                    [dir]: (i: number, target: any) => {
                        return window.innerHeight * speed;
                    },
                    ease: "none",
                });
            });

            // 7. Footer Reveal
            const footer = document.querySelector("footer");
            if (footer) {
                gsap.from(footer, {
                    scrollTrigger: {
                        trigger: footer,
                        start: "top bottom",
                        toggleActions: "play none none none",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power2.out",
                });
            }

            // 8. Pricing Counter Animations (.pricing-stat)
            const pricingStats = document.querySelectorAll(".pricing-stat");
            pricingStats.forEach((stat) => {
                const target = parseInt(stat.getAttribute("data-target") || "0");
                const obj = { val: 0 };
                gsap.to(obj, {
                    scrollTrigger: {
                        trigger: stat,
                        start: "top 90%",
                    },
                    val: target,
                    duration: 2.5,
                    ease: "power2.out",
                    onUpdate: () => {
                        stat.textContent = Math.floor(obj.val) + "%";
                    }
                });
            });
        });

        return () => {
            ctx.revert();
        };
    }, [pathname]);
}

