"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { FaPlay, FaArrowRight, FaStar } from "react-icons/fa";
import WaitlistPopup from "@/components/WaitlistPopup";
import { useEffect, useMemo, useState } from "react";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-orange-50/80 via-pink-50/70 to-sky-50/80 py-16 sm:py-20 overflow-hidden">
      {/* Decorative gradient blobs inspired by Log my Care */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#f8845b]/30 via-[#f4b75a]/30 to-[#9f6b99]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-tr from-[#9f6b99]/25 via-[#c5d4c1]/25 to-sky-300/25 blur-3xl" />
      <div className="max-w-[1440px] mx-auto px-4 ">
        <div className="flex flex-col gap-12 lg:gap-20 xl:gap-24 items-center">
          <motion.div
            className="
            flex flex-col md:flex-row gap-12 lg:gap-20  justify-center items-start md:items-center
             "
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col w-full md:max-w-1/2 gap-12   items-start">
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-100 via-pink-100 to-sky-100 text-amber-700 px-6 py-3 rounded-full text-sm lg:text-base font-medium shadow-sm ring-1 ring-amber-200/40"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <FaStar className="w-4 h-4 lg:w-5 lg:h-5" />
                Trusted by 1000+ families
              </motion.div>

              <motion.h1
                className="text-4xl font-bold text-[#2a2d34] leading-tight lg:leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Care, community, and{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f8845b] via-[#f4b75a] to-[#9f6b99]">
                  trusted support
                </span>{" "}
                for families of children of all abilities and personalities
              </motion.h1>

              <motion.p
                className="text-xl sm:text-2xl    text-[#2a2d34]/80 leading-relaxed max-w-3xl lg:max-w-4xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Empowering children&apos;s homes, foster carers, and caregivers
                with the tools to provide trauma-informed, insight-driven care.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Button
                  size="lg"
                  onClick={() => {
                    window.location.href = "/contact";
                  }}
                  className="bg-gradient-to-r from-[#f8845b] via-[#f4b75a] to-[#9f6b99] text-white hover:from-[#f8845b]/90 hover:via-[#f4b75a]/90 hover:to-[#9f6b99]/90 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto text-lg lg:text-xl px-8 py-6 lg:px-12 lg:py-8 ring-2 ring-transparent hover:ring-white/20"
                >
                  <FaPlay className="w-5 h-5 lg:w-6 lg:h-6 mr-2 lg:mr-3" />
                  Book a Demo
                </Button>
                <WaitlistPopup>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#2a2d34] text-[#2a2d34] hover:bg-gradient-to-r hover:from-sky-500 hover:via-pink-500 hover:to-fuchsia-500 hover:text-white w-full sm:w-auto text-lg lg:text-xl px-8 py-6 lg:px-12 lg:py-8 transition-all duration-200 hover:shadow-lg"
                  >
                    Join Waitlist
                    <FaArrowRight className="w-5 h-5 lg:w-6 lg:h-6 ml-2 lg:ml-3" />
                  </Button>
                </WaitlistPopup>
              </motion.div>
            </div>
            <motion.div
              className="relative hero-visual order-first lg:order-last"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <CarouselWithPeek />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

// Local carousel component to keep Hero clean
const CarouselWithPeek = () => {
  const images = useMemo(
    () => [
      "/images/pro-3.png",
      "/images/pro-2.png",
      "/images/pro-1.png",
      "/images/pro-4.png",
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(intervalId);
  }, [images.length]);

  const prevIndex = (index - 1 + images.length) % images.length;
  const nextIndex = (index + 1) % images.length;

  return (
    <div className="relative w-[320px] sm:w-[380px] lg:w-[420px] h-[520px] sm:h-[560px] lg:h-[600px] overflow-visible">
      {/* Previous peek */}
      <motion.div
        key={`prev-${prevIndex}`}
        initial={{ x: -60, opacity: 0.3, scale: 0.92 }}
        animate={{ x: -60, opacity: 0.45, scale: 0.94 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 z-10"
        aria-hidden
      >
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/3 w-[70%] h-[75%] rounded-2xl overflow-hidden shadow-md">
          <Image
            src={images[prevIndex]}
            alt="Previous"
            fill
            sizes="(max-width: 768px) 70vw, 420px"
            className="object-contain bg-white/60 backdrop-blur-sm"
            priority
          />
        </div>
      </motion.div>

      {/* Next peek */}
      <motion.div
        key={`next-${nextIndex}`}
        initial={{ x: 60, opacity: 0.3, scale: 0.92 }}
        animate={{ x: 60, opacity: 0.45, scale: 0.94 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 z-10"
        aria-hidden
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-[70%] h-[75%] rounded-2xl overflow-hidden shadow-md">
          <Image
            src={images[nextIndex]}
            alt="Next"
            fill
            sizes="(max-width: 768px) 70vw, 420px"
            className="object-contain bg-white/60 backdrop-blur-sm"
            priority
          />
        </div>
      </motion.div>

      {/* Current image with smoother cross-fade/slide */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`current-${index}`}
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -6 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-transparent z-20"
        >
          <Image
            src={images[index]}
            alt="Hero visual"
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-contain rounded-3xl"
            priority
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
