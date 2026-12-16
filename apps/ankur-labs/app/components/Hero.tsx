"use client";

import { useEffect, useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Images for the rotating hero image
const heroImages = [
  "/hero-images/hero-1.webp",
  "/hero-images/hero-2.webp",
  "/hero-images/hero-3.webp",
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [randomImage, setRandomImage] = useState(heroImages[0]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * heroImages.length);
    setRandomImage(heroImages[randomIndex]);
  }, []);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      tl.to(hero.querySelector(".hero-bg"), { scale: 1.1, duration: 1 }, 0);

      const titleLines = titleRef.current?.querySelectorAll(".title-line");
      if (titleLines) {
        titleLines.forEach((line) => {
          const letters = line.querySelectorAll(".letter");
          gsap.fromTo(
            letters,
            { y: 112, opacity: 1 },
            {
              y: 0,
              duration: 0.8,
              stagger: 0.03,
              ease: "power3.out",
              delay: 0.5,
            },
          );
        });
      }
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, [randomImage]);

  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span
        key={i}
        className="letter inline-block"
        style={{ display: "inline-block" }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-[calc(100dvh-24px)] overflow-hidden rounded-3xl mt-3"
    >
      <div className="hero-bg absolute inset-0 z-0 transition transform">
        <div
          className="w-full h-full bg-cover bg-center blur-sm"
          style={{ backgroundImage: `url('${randomImage}')` }}
        />
        <div className="absolute inset-0 bg-gray-900/40"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 pt-24 pb-8 lg:px-8 lg:pt-28 lg:pb-12">
        <div className="mb-6">
          <p className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.18em] font-medium text-white/90 text-center">
            AI-First Systems Engineering &amp; Growth Studio
          </p>
        </div>

        <div ref={titleRef} className="mb-2 text-center">
          <h1 className="font-heading text-white text-[20px] sm:text-2xl md:text-4xl lg:text-[50px] xl:text-[60px] font-normal tracking-tight leading-[1.3] sm:leading-[1.2] text-center">
            <span className="sr-only">
              We bridge software engineering and Digital Marketing
            </span>
            <span aria-hidden="true" className="title-line block overflow-hidden pb-1">
              {splitText("We bridge software")}
            </span>
            <span aria-hidden="true" className="title-line block overflow-hidden pb-1">
              {splitText("engineering and")}
            </span>
            <span aria-hidden="true" className="title-line block overflow-hidden pb-2">
              {splitText("Digital Marketing")}
            </span>
          </h1>
        </div>

        <p className="font-display text-white/90 text-lg md:text-2xl lg:text-[30px] mt-4 max-w-2xl mx-auto font-medium text-center">
          best of both worlds
        </p>
      </div>
    </section>
  );
}
