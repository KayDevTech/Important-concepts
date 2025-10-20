'use client'

import React,  { useRef } from "react"

import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(SplitText, ScrollTrigger);

interface copyProps {
    children?: React.ReactElement<any>
    animateOnScroll?: boolean
    delay?: number
}



export default function Copy({ children, animateOnScroll = true, delay = 0 }: copyProps){
      const containerRef = useRef<HTMLDivElement | null>(null);
        const elementRef = useRef<HTMLElement[]>([]);
        const splitRef = useRef<any[]>([]);
        const lines = useRef<any[]>([]);

    useGSAP(() => {
        if (!containerRef.current) return;

        splitRef.current = [];
        elementRef.current = [];
        lines.current = [];

        let elements: HTMLElement[] = [];
        if (containerRef.current?.hasAttribute("data-copy-wrapper")) {
            elements =Array.from(containerRef.current.children) as HTMLElement[]
        } else {
            elements = [containerRef.current];
        }

        elements.forEach((element) => {
            elementRef.current.push(element);

            const split = SplitText.create(element, {
                type: "lines",
                mask: "lines",
                linesClass: "line++"

            })

            splitRef.current.push(split);

            const computedStyle = window.getComputedStyle(element);
            const textIndent = computedStyle.textIndent;

            // if (textIndent && textIndent === '0px') {
            //     if (split.lines.length > 0) {
            //         const firstLine = split.lines[0] as HTMLElement;
            //         firstLine.style.paddingLeft = textIndent;
            //     }

            //     element.style.textIndent = "0";
            // }

            if (textIndent && textIndent !== '0px') {
            const firstLine = split.lines[0] as HTMLElement;
            firstLine.style.paddingLeft = textIndent;
            element.style.textIndent = "0";
            }


            lines.current.push(...split.lines)
        });


         gsap.set(lines.current, { y: "100%" })

         const animationProps = {
            y: "0%",
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            delay: delay
         }

         if (animateOnScroll){
            gsap.to(lines.current, {
                ...animationProps,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                    once: true,
                }
            });
         } else {
            gsap.to(lines.current, animationProps)
         }

         return () => {
            splitRef.current.forEach((split) => {
                if (split) {
                    split.revert();
                }
            });
         }


    }, {
        scope: containerRef,
        dependencies: [animateOnScroll, delay]
    });

    if (React.Children.count(children) === 1) {
    // ✅ safely cast children so cloneElement accepts the ref
    return React.cloneElement(children as React.ReactElement<any>, {
      ref: containerRef,
    })
  }


    return (
        <div ref={containerRef} data-copy-wrapper="true">
            {children}
        </div>
    )
}