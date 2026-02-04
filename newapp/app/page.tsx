"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  // Ref for Infinite section
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll progress based on section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Center text animation
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  // Image parallax
  const leftImageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const rightImageY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div className="bg-black">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/bgimage.jpg"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
            Infinite Platforms <br /> for Logistics
          </h1>

          <p className="text-xl text-gray-200 mb-12 max-w-4xl mx-auto">
            A joint venture between SPL and RAI Digital – on a mission to disrupt
            digital logistics globally.
          </p>

          <div className="flex justify-center">
            <Image
              src="/images/Infinity Loading.gif"
              alt="Infinite animation"
              width={260}
              height={140}
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* INFINITE POSSIBILITIES SECTION */}
      <section
        ref={sectionRef}
        className="relative py-32 px-6 bg-[#f6f5f2] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative h-[700px]">

          {/* LEFT IMAGES */}
          <div className="hidden lg:block">
            <motion.div
              style={{ y: leftImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute left-0 top-0 w-80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image1.jpeg" alt="" width={400} height={300} />
            </motion.div>

            <motion.div
              style={{ y: leftImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute left-16 bottom-0 w-80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image3.jpeg" alt="" width={400} height={300} />
            </motion.div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="hidden lg:block">
            <motion.div
              style={{ y: rightImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute right-0 top-0 w-72 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image2.jpg" alt="" width={400} height={300} />
            </motion.div>

            <motion.div
              style={{ y: rightImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute right-16 bottom-0 w-80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image4.jfif" alt="" width={400} height={300} />
            </motion.div>
          </div>

          {/* CENTER CONTENT */}
          <div className="relative z-10 flex items-center justify-center h-full">
            <motion.div
              style={{ y: textY, scale: textScale, opacity: textOpacity }}
              className="max-w-3xl text-center px-6"
            >
              <h2 className="text-6xl font-bold mb-8">
                <span className="text-orange-500">Infinite</span>{" "}
                <span className="text-black">Possibilities</span>
              </h2>

              <p className="text-xl text-gray-600 leading-relaxed mb-12">
                We work with leaders that wish to respond to market opportunities
                by delivering digitally enabled solutions and grow them into
                unicorn businesses.
              </p>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-orange-500 text-white
                           hover:bg-black px-10 py-4 rounded-full
                           font-medium transition-colors duration-300"
              >
                READ MORE →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
    
       <section className="relative w-full h-[700px] overflow-hidden">
  {/* Background Video */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute top-0 left-0 w-full h-full object-cover"
    src="/images/bgvideo.mp4"
  />
  
<div className="absolute inset-0 bg-gradient-to-b from-red-200/40 via-red-100/20 to-transparent" />
<div className="absolute inset-0 bg-black/30" />

</section>

<section className="w-full py-16 px-12 bg-gray-50 text-black">
  <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-24 gap-y-12 items-center">
    {/* Item 1 */}
    <div className="flex items-center gap-6">
      <img
        src="/images/1gif.gif"
        alt="Team Icon"
        className="w-20 h-20 flex-shrink-0"
      />
      <div>
        <h3 className="text-3xl font-extrabold mb-2">50+</h3>
        <p>Exceptional team members focused on making an impact</p>
      </div>
    </div>

    {/* Item 2 */}
    <div className="flex items-center gap-6">
      <img
        src="/images/2gif.gif"
        alt="Countries Icon"
        className="w-20 h-20 flex-shrink-0"
      />
      <div>
        <h3 className="text-3xl font-extrabold mb-2">14+</h3>
        <p>Countries. Our multinational team with international and regional expertise for unparalleled results</p>
      </div>
    </div>

    {/* Item 3 */}
    <div className="flex items-center gap-6">
      <img
        src="/images/3gif.gif"
        alt="Gender Ratio Icon"
        className="w-20 h-20 flex-shrink-0"
      />
      <div>
        <h3 className="text-3xl font-extrabold mb-2">50:50</h3>
        <p>Female-to-male ratio within our delivery teams</p>
      </div>
    </div>
  </div>
</section>

{/* SERVICES SECTION */}
<section className="w-full py-32 bg-[#f6f5f2]">
  <div className="max-w-6xl mx-auto px-6 text-center">
    {/* Title */}
    <h2 className="text-6xl font-bold text-black mb-6">
      Services
    </h2>

    {/* Infinity Icon */}
    <div className="flex justify-center mb-8">
      <Image
        src="/images/bottomlogo.webp" // replace with your infinity image
        alt="Infinity Icon"
        width={80}
        height={40}
      />
    </div>

    {/* Description */}
    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
      Discover the enhanced services and abilities of Infinite PI that enable
      you to shape your future vision and transform it into reality.
    </p>
  </div>
</section>



    </div>
  );
}
