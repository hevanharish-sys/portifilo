import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import svgPaths from "./svg-m5ouyi9fld";
import imgImage15 from "@/assets/79116ad55e57ddf661e9f7f8d6c3d52e31ed07f4.png";
import imgImage16 from "@/assets/244e06ee0cef0ec7aa195bffc794fb48b74de694.png";
import imgImage1154 from "@/assets/6fc68acaa52b59c581e3c5bf6505e4dec725175d.png";
import { imgImage14 } from "./svg-xw30w";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import Hyperspeed, { hyperspeedPresets } from "../pages/Hyperspeed";
import TypingText from "../pages/TypingText";

const DESIGN_WIDTH = 1600;
const DESIGN_HEIGHT = 960;

function useViewportScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => {
      const s = Math.min(1, window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT);
      setScale(s);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

function MaskGroup() {
  return (
    <div className="absolute contents left-0 top-0" data-name="Mask group">
      <div className="absolute flex h-[774px] items-center justify-center left-0 top-[-32px] w-[1444px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "1924" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-[1444px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_32px] mask-size-[1444px_657px] relative w-[774px]" data-name="image 14" style={{ maskImage: `url('${imgImage14}')` }}>
            <ImageWithFallback alt="" className="absolute inset-0 max-w-none object-cover object-center pointer-events-none size-full blur-[10px] scale-105" src={imgImage15} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute h-[217.197px] left-[465.71px] top-[225.35px] w-[239.286px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 239.286 217.197">
        <g id="Group 34119">
          <path d={svgPaths.p16deca00} id="Ellipse 2" stroke="var(--stroke-0, black)" strokeWidth="2" />
          <path d={svgPaths.p19d18700} fill="var(--fill-0, black)" id="Star 1" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div
      className="absolute left-[44px] top-[151px] h-[657px] w-[1444px] overflow-clip rounded-[62px] shadow-[0_25px_80px_-20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.06)]"
      style={{ ["--fill-0" as string]: "#FFFFFF" }}
    >
      <div className="absolute left-0 top-0 h-[657px] w-[1444px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1444 657">
          <path d={svgPaths.p4de7f60} fill="var(--fill-0, #FFFFFF)" id="Rectangle 1766" />
        </svg>
      </div>
      <MaskGroup />
      <div className="absolute left-[242px] size-[596px] top-[-267px]">
        <div className="absolute inset-[-53.86%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1238 1238">
            <g filter="url(#filter0_f_1_55)" id="Ellipse 15">
              <circle cx="619" cy="619" fill="var(--fill-0, #06b6d4)" r="298" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1238" id="filter0_f_1_55" width="1238" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_55" stdDeviation="160.5" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[1126px] size-[596px] top-[301px]">
        <div className="absolute inset-[-53.86%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1238 1238">
            <g filter="url(#filter0_f_1_56)" id="Ellipse 16">
              <circle cx="619" cy="619" fill="var(--fill-0, #06b6d4)" r="298" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1238" id="filter0_f_1_56" width="1238" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_1_55_b" stdDeviation="160.5" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <p className="absolute font-['Roboto',sans-serif] font-normal left-[130px] text-[19px] text-black top-[71px] tracking-[0.1em] leading-[1.171875em]">{`DESIGN   /   APP   /   WEB  /   AI`}</p>
      <div className="absolute font-['Roboto',sans-serif] font-normal left-[130px] text-[36px] text-black top-[168px] whitespace-nowrap leading-[1.171875em]">
        <p className="mb-0">2025-2026</p>
        <p>&nbsp;</p>
      </div>
      <Group />
      <div className="absolute font-['Albert_Sans',sans-serif] font-thin italic left-[70px] text-[96px] text-black top-[210px] w-[600px] whitespace-pre-wrap leading-[1.2]">
        <TypingText text="HEVAN" speed={150} delay={500} cursor={true} />
        <br />
        <TypingText text="  HARISH" speed={150} delay={1500} cursor={true} />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[77px] top-[755px]">
      <div className="absolute flex h-[52.816px] items-center justify-center left-[77px] top-[755px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[189.61px] top-[755px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[133.31px] top-[755px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[105.15px] top-[755px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[217.77px] top-[755px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[161.46px] top-[755px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[1304px] top-[151px]">
      <div className="absolute flex h-[52.816px] items-center justify-center left-[1304px] top-[151px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[1416.61px] top-[151px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[1360.31px] top-[151px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[1332.15px] top-[151px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[1444.77px] top-[151px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
      <div className="absolute flex h-[52.816px] items-center justify-center left-[1388.46px] top-[151px] w-[23.118px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-15">
          <div className="h-[52px] w-[10px] rounded-[5px] bg-white/20" />
        </div>
      </div>
    </div>
  );
}

export default function Component() {
  const scale = useViewportScale();
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center overflow-hidden relative"
      style={{
        background: "#050505",
      }}
    >
      <Group1 />
      <Group2 />
      {isMoving && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-[100] pointer-events-none"
        >
          <Hyperspeed effectOptions={hyperspeedPresets.one} isMoving={isMoving} />
        </motion.div>
      )}
      <motion.div
        className="relative shrink-0 z-10"
        data-name="封面3"
        initial={{ opacity: 0 }}
        animate={{ opacity: fadeOut ? 0 : 1, scale: fadeOut ? 1.5 : 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transformOrigin: "center center",
          background: "radial-gradient(ellipse 80% 50% at 20% 50%, rgba(6, 182, 212, 0.12) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 85% 20%, rgba(6, 182, 212, 0.06) 0%, transparent 50%), #050505",
        }}
      >
        <div className="absolute left-[-210px] size-[1010px] top-[398px] opacity-60">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1010 1010">
            <circle cx="505" cy="505" fill="url(#paint0_linear_1_63)" id="Ellipse 13" r="504.5" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="1" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_63" x1="917.388" x2="185.225" y1="277.255" y2="736.822">
                <stop stopColor="#083344" offset="0.09" />
                <stop stopColor="#050505" offset="0.59" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute flex items-center justify-center left-[833px] size-[965px] top-[-306px] opacity-60">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[965px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 965 965">
                <circle cx="482.5" cy="482.5" fill="url(#paint0_linear_1_61)" id="Ellipse 14" r="482" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="1" />
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_61" x1="876.514" x2="176.972" y1="264.902" y2="703.994">
                    <stop stopColor="#083344" offset="0.09" />
                    <stop stopColor="#050505" offset="0.59" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 pointer-events-none"
        >
          <Frame />
        </motion.div>
        <motion.div
          className="absolute left-[938px] top-[284px] z-10 flex h-[595px] w-[662px] origin-center items-center justify-center overflow-visible scale-x-[-1]"
          data-name="image 15"
          initial={{ opacity: 0, y: 50, scale: 0.92 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 12,
          }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.35)",
          }}
        >
          <motion.div
            className="h-full w-full"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ImageWithFallback
              alt="Boy with laptop"
              className="h-full w-full object-contain object-bottom"
              src={imgImage16}
              style={{ objectPosition: "50% 100%" }}
            />
          </motion.div>
        </motion.div>
        <motion.div
          className="absolute left-[864px] top-[204px] z-10 size-[243px]"
          data-name="image 1154 orb"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-0 size-full"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          >
            <ImageWithFallback
              alt="Orb"
              className="size-full object-contain object-center"
              src={imgImage1154}
            />
          </motion.div>
        </motion.div>
        <p className="absolute font-['PingFang_SC',sans-serif] font-medium left-[150px] text-[32px] text-white top-[614px] tracking-[1.99em] leading-[1.4]">PORTFOLIO</p>
        <button
          onClick={() => {
            setIsMoving(true);
            setTimeout(() => {
              setFadeOut(true);
            }, 800);
            setTimeout(() => {
              navigate("/home");
            }, 2500);
          }}
          className="absolute left-[150px] top-[680px] px-8 py-3 bg-cyan-500 text-black rounded-full font-medium tracking-wide hover:scale-105 hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 z-50 cursor-target"
        >
          Enter Portfolio →
        </button>
      </motion.div>
    </div>
  );
}