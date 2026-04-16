"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { Mail, Code, MessageCircle, Layers, Maximize, Target, Fingerprint, Command, Cpu, Sparkles } from "lucide-react";
import Link from 'next/link';
import clsx from "clsx";

const springConfig = { stiffness: 100, damping: 30 };

const GlassCard = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ ...springConfig, delay }}
    whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2, transition: { duration: 0.4, type: "spring", stiffness: 400, damping: 30 } }}
    className={clsx(
      "relative p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl overflow-hidden",
      className
    )}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
    {children}
  </motion.div>
);

const FeatureCard = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...springConfig, delay }}
      whileHover={{ scale: 1.02, z: 10, transition: { type: "spring", stiffness: 400, damping: 25 } }}
      onMouseMove={handleMouseMove}
      className={clsx(
        "text-left p-12 lg:p-16 h-full flex flex-col justify-between group relative overflow-hidden rounded-[2rem]",
        "bg-[rgba(255,255,255,0.02)] backdrop-blur-[40px] shadow-[0_0_30px_rgba(255,255,255,0.02)]",
        "border border-white/[0.05]",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.1), transparent 40%)`
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(99,102,241,0.05), transparent 40%)`
        }}
      />
      <div className="relative z-10 flex flex-col justify-between h-full">
        {children}
      </div>
    </motion.div>
  );
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    setEmail("");
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };
  
  // Mouse position tracking for cursor glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the cursor glow
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // 3D Parallax Tilt variables for the Hero Window
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 30 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Glow updates
      mouseX.set(e.clientX - 200); // offset by half glow width
      mouseY.set(e.clientY - 200);

      // Hero Window Tilt calculations (normalized to -20 to 20 degrees)
      const xPercent = (e.clientX / window.innerWidth) - 0.5;
      const yPercent = (e.clientY / window.innerHeight) - 0.5;
      tiltX.set(yPercent * -20); // Invert for natural tilt
      tiltY.set(xPercent * 20);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, tiltX, tiltY]);
  
  // Depth Scroll variables
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.3]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);
  
  const bentoY = useTransform(scrollYProgress, [0.1, 0.4], [150, 0]);
  
  // Navigation blur
  const navBlur = useTransform(scrollYProgress, [0, 0.1], ["blur(10px)", "blur(40px)"]);
  const navBg = useTransform(scrollYProgress, [0, 0.1], ["rgba(0,0,0,0)", "rgba(0,0,0,0.4)"]);

  return (
    <main className="min-h-screen selection:bg-indigo-500/30 overflow-hidden relative bg-[#000000]">
      {/* Dynamic Cursor Blur Tracker */}
      <motion.div 
        className="pointer-events-none fixed top-0 left-0 z-0 opacity-40 mix-blend-screen"
        style={{ x: springX, y: springY }}
      >
        <div className="w-[400px] h-[400px] rounded-full bg-indigo-600/30 blur-[120px]" />
      </motion.div>

      {/* Navigation */}
      <motion.nav 
        style={{ backdropFilter: navBlur, backgroundColor: navBg }}
        className="fixed top-0 w-full z-50 border-b border-white/5 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ rotateZ: 90 }} 
              transition={{ ...springConfig }}
            >
              <Layers className="w-7 h-7 text-indigo-400" />
            </motion.div>
            <span className="font-heading font-bold text-xl tracking-tighter shadow-white/10 drop-shadow-sm">Lumina OS</span>
          </div>
          <button 
            onClick={() => document.getElementById('join-waitlist')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary text-sm px-6 py-2.5 hidden sm:block hover:bg-white/10 transition-colors rounded-full border border-white/20 bg-white/5 backdrop-blur-md font-medium text-white"
          >
            Get Early Access
          </button>
        </div>
      </motion.nav>

      {/* 1. Hero Section: "The Entrance" */}
      <motion.section 
        style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
        className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center pt-32 pb-48 px-6 perspective-[1000px] z-10"
      >
        <div className="flex flex-col items-center text-center w-full max-w-4xl mx-auto z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide text-neutral-200 uppercase">Lumina OS 2.0 is here</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.2 }}
            className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-8 leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-neutral-600 drop-shadow-sm"
          >
            Spatial context <br/> for the web.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.3 }}
            className="text-lg md:text-2xl text-neutral-300 max-w-2xl mb-14 font-light leading-relaxed drop-shadow-sm"
          >
            Experience the internet with true depth. A high-fidelity, Apple-grade environment where your workflow feels physical, seamless, and completely yours.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto px-6 sm:px-0"
          >
            <button 
              onClick={() => document.getElementById('join-waitlist')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative inline-flex items-center justify-center px-8 py-3.5 text-lg font-medium text-white transition-all duration-300 bg-indigo-500/90 backdrop-blur-md rounded-full hover:bg-indigo-400 group shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.3)] border border-indigo-400/30"
            >
              Start Building 
              <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </button>
            <Link href="/docs" className="relative inline-flex items-center justify-center px-8 py-3.5 text-lg font-medium text-white transition-all duration-300 bg-white/5 border border-white/20 rounded-full hover:bg-white/15 hover:border-white/30 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              View Docs
            </Link>
          </motion.div>

          {/* Interactive Spatial Window Replica */}
          <div className="relative mt-24 w-full max-w-5xl mx-auto perspective-[2000px]">
            {/* The Ambient Glow Behind the Window to create extreme contrast and volumetric lighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-indigo-600/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-purple-500/20 blur-[100px] rounded-full pointer-events-none" />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateX: 20 }} 
              animate={{ opacity: 1, scale: 1, rotateX: 0 }} 
              transition={{ ...springConfig, delay: 0.6, duration: 1.2 }}
              style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
              className="relative w-full aspect-[16/10] rounded-3xl border border-white/20 bg-black/40 backdrop-blur-2xl p-2 shadow-[0_30px_60px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.3)] group hover:border-indigo-400/50 transition-colors duration-500 z-10"
            >
              {/* Glass Reflection highlight on the window bounding box */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/[0.02] to-transparent opacity-100 rounded-3xl pointer-events-none" />
              
              <div className="h-14 w-full bg-white/10 border-b border-white/10 flex items-center px-4 gap-3 rounded-t-[20px] z-20 relative shadow-[inset_0_1px_rgba(255,255,255,0.2)]">
                <div className="flex gap-2 group-hover:opacity-100 transition-opacity ml-2">
                  <div className="w-3.5 h-3.5 rounded-full border border-red-500/50 bg-[#FF5F56] shadow-[0_0_10px_rgba(255,95,86,0.8)]" />
                  <div className="w-3.5 h-3.5 rounded-full border border-yellow-500/50 bg-[#FFBD2E] shadow-[0_0_10px_rgba(255,189,46,0.8)]" />
                  <div className="w-3.5 h-3.5 rounded-full border border-green-500/50 bg-[#27C93F] shadow-[0_0_10px_rgba(39,201,63,0.8)]" />
                </div>
                <div className="mx-auto px-4 sm:px-8 py-1.5 rounded-md bg-black/60 border border-white/10 text-[10px] sm:text-xs font-mono text-neutral-300 font-medium">
                  lumina-engine.local
                </div>
                {/* Balance flex spacer to keep title truly centered */}
                <div className="w-[60px] hidden sm:block" />
              </div>

              <div className="w-full h-[calc(100%-56px)] bg-black/50 rounded-b-[20px] p-4 sm:p-8 flex flex-col justify-center items-center relative overflow-hidden backdrop-blur-md">
                 {/* High-visibility Grid background inside */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_30%,transparent_100%)] opacity-80" />
                 
                 {/* Floating elements inside window illustrating spatial nature */}
                 <motion.div 
                   animate={{ y: [-15, 15, -15], rotateZ: [-2, 2, -2] }}
                   transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                   className="relative z-10 bg-white/10 border border-white/30 p-4 sm:p-6 rounded-2xl backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.4)] flex items-center gap-3 sm:gap-5 mb-8 scale-90 sm:scale-100"
                   style={{ translateZ: 60 }}
                 >
                   <div className="p-2 sm:p-3.5 bg-indigo-500/20 border border-indigo-400/40 rounded-xl">
                     <Command className="w-8 h-8 text-indigo-300 drop-shadow-[0_0_10px_rgba(165,180,252,0.8)]" />
                   </div>
                   <div>
                     <div className="h-2.5 w-32 bg-white/40 rounded-full mb-3 shadow-[inset_0_1px_1px_rgba(0,0,0,0.3)]" />
                     <div className="h-2 w-20 bg-indigo-400/80 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.8)]" />
                   </div>
                 </motion.div>

                 <motion.div 
                   animate={{ y: [15, -15, 15], rotateZ: [2, -2, 2] }}
                   transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                   className="relative z-10 bg-white/5 border border-white/20 p-5 rounded-xl backdrop-blur-xl hidden sm:flex items-center gap-4 sm:ml-24 md:ml-48 shadow-[0_15px_40px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                   style={{ translateZ: 100 }}
                 >
                   <Fingerprint className="w-6 h-6 text-neutral-200" />
                   <div className="h-2 w-24 bg-white/30 rounded-full" />
                 </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 2. The "Spatial Gallery" (Bento Grid) */}
      <motion.section 
        style={{ y: bentoY }}
        className="relative py-32 px-6 max-w-7xl mx-auto z-20"
      >
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...springConfig }}
        >
          <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter mb-6">Built for physical <span className="text-transparent bg-clip-text bg-[linear-gradient(to_right,#818CF8,#C084FC)]">depth.</span></h2>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto font-light">Not just flat pixels on a screen. Every component acts like physical glass, catching light, responding to touch, and casting true shadows.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">
          {/* Card A (Large) - Refined Apple-grade layout */}
          <GlassCard delay={0.1} className="md:col-span-2 md:row-span-2 flex flex-col group overflow-hidden bg-[rgba(255,255,255,0.02)] backdrop-blur-[40px] shadow-[0_24px_48px_rgba(0,0,0,0.6)] border-transparent border-t-white/10 border-l-white/10 border-b-white/[0.02] border-r-white/[0.02] hover:bg-white/[0.03] transition-colors duration-500 p-0 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.1),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="p-8 md:p-10 relative z-20 w-full">
              <h3 className="font-heading text-3xl md:text-4xl font-bold mb-3 tracking-tight text-white drop-shadow-sm">Infinite Canvas</h3>
              <p className="text-neutral-400 text-base max-w-md font-light leading-relaxed">Organize windows in a true 3D plane. Drag, drop, and let the 120fps physics engine take over completely without constraint.</p>
            </div>
            
            {/* Visual representation - Clean, aligned, spatial UI window */}
            <div className="relative flex-1 w-full min-h-[300px] flex items-center justify-center p-8 mt-auto overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(circle_at_center,#000_10%,transparent_70%)]" />
              
              <motion.div 
                animate={{ y: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                className="relative w-full max-w-[480px] h-[260px] bg-[#0a0a0a]/80 border border-white/10 rounded-[20px] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col group-hover:scale-105 sm:group-hover:scale-105 hover:border-white/20 transition-all duration-700 z-10 scale-[0.8] origin-center sm:scale-100"
              >
                {/* Mock Mac Window Header */}
                <div className="h-12 w-full bg-white/[0.02] border-b border-white-[0.05] flex items-center px-5 gap-2.5 rounded-t-[20px] shadow-sm">
                   <div className="w-3 h-3 rounded-full bg-white/20 border border-white/10" />
                   <div className="w-3 h-3 rounded-full bg-white/20 border border-white/10" />
                   <div className="w-3 h-3 rounded-full bg-white/20 border border-white/10" />
                </div>
                {/* Mock UI Body */}
                <div className="flex-1 p-5 flex gap-5">
                  <div className="w-1/3 h-full rounded-xl bg-white/[0.02] border border-white/[0.05] shadow-inner flex flex-col gap-3 p-3">
                    <div className="h-2 w-full bg-white/10 rounded-full" />
                    <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                    <div className="h-2 w-5/6 bg-white/10 rounded-full" />
                  </div>
                  <div className="w-2/3 h-full rounded-xl bg-indigo-500/10 border border-indigo-500/20 shadow-[inset_0_0_20px_rgba(99,102,241,0.05)] relative overflow-hidden flex items-center justify-center">
                    <Layers className="w-10 h-10 text-indigo-400/50" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rotate-45 scale-150 translate-x-[-100%] group-hover:translate-x-[100%]" />
                  </div>
                </div>
              </motion.div>
              
              <div className="absolute bottom-8 right-8 p-3 rounded-full bg-black/40 border border-white/10 backdrop-blur-md shadow-xl group-hover:bg-white/10 transition-colors duration-500 z-20">
                <Maximize className="w-5 h-5 text-neutral-400 group-hover:text-white" />
              </div>
            </div>
          </GlassCard>

          {/* Card B (Medium) */}
          <GlassCard delay={0.2} className="flex flex-col justify-between group p-8 md:p-10 h-full transition-colors bg-[rgba(255,255,255,0.02)] backdrop-blur-[40px] shadow-[0_24px_48px_rgba(0,0,0,0.6)] border-transparent border-t-white/10 border-l-white/10 border-b-white/[0.02] border-r-white/[0.02]">
            <div className="relative z-20">
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-white">Semantic Flow</h3>
              <p className="text-neutral-400 text-sm font-light leading-relaxed">Instantly access deep OS layer features with a centralized, frosted glass command overlay.</p>
            </div>
            
            <div className="relative mt-8 group-hover:-translate-y-2 transition-transform duration-500 w-full">
               {/* Sleek Centered Search Bar Mockup */}
               <div className="w-full max-w-[280px] mx-auto h-14 bg-white/5 border border-white/10 border-t-white/20 border-l-white/20 border-b-white/[0.02] border-r-white/[0.02] rounded-2xl backdrop-blur-2xl flex items-center px-4 shadow-[0_15px_30px_rgba(0,0,0,0.6)] group-hover:border-indigo-500/40 group-hover:shadow-[0_15px_30px_rgba(99,102,241,0.15)] transition-all duration-500">
                 <Command className="w-4 h-4 text-neutral-500 mr-3 group-hover:text-indigo-400 transition-colors" />
                 <span className="text-[13px] text-neutral-400 font-mono">Run command...</span>
                 <div className="ml-auto flex items-center gap-1.5">
                   <kbd className="w-6 h-6 flex items-center justify-center rounded-md bg-white/5 text-[10px] text-neutral-300 border border-white/10 font-mono shadow-sm">⌘</kbd>
                   <kbd className="w-6 h-6 flex items-center justify-center rounded-md bg-white/5 text-[10px] text-neutral-300 border border-white/10 font-mono shadow-sm">K</kbd>
                 </div>
               </div>
            </div>
          </GlassCard>

          {/* Card C (Small) */}
          <GlassCard delay={0.3} className="flex flex-col justify-end overflow-hidden group p-0 relative h-full transition-colors bg-[rgba(255,255,255,0.02)] backdrop-blur-[40px] shadow-[0_24px_48px_rgba(0,0,0,0.6)] border-transparent border-t-white/10 border-l-white/10 border-b-white/[0.02] border-r-white/[0.02]">
            {/* High-fidelity CSS mesh gradient instead of external image for cleaner aesthetic */}
            <div className="absolute inset-0 transition-transform duration-[1500ms] group-hover:scale-110 opacity-80">
              <div className="absolute inset-0 bg-[#050505]" />
              <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-indigo-600/30 rounded-full blur-[80px]" />
              <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[80px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:12px_12px] opacity-20" />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            <div className="relative z-10 p-8 md:p-10 pt-32 w-full">
              <div className="inline-flex items-center justify-center p-2.5 bg-black/40 rounded-xl border border-white/10 mb-4 backdrop-blur-md shadow-xl group-hover:border-indigo-500/30 transition-colors">
                <Target className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-2 text-white">Foundree Core</h3>
              <p className="text-neutral-400 text-sm font-light leading-relaxed">High-speed edge visualization utilizing native GPU acceleration components.</p>
            </div>
          </GlassCard>
        </div>
      </motion.section>

      {/* 2.5 Depth Capabilities */}
      <section className="relative z-20 py-40 px-6 max-w-[1400px] mx-auto text-center space-y-24">
        {/* Background Blob for Blur Test */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_50%)] blur-[60px] -z-10 animate-pulse pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springConfig}
          className="relative max-w-4xl mx-auto flex flex-col items-center"
        >
          <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter mb-8 text-transparent bg-clip-text bg-[linear-gradient(180deg,#FFFFFF_0%,#A1A1AA_100%)]">
            Uncompromised precision.
          </h2>
          <p className="text-xl md:text-2xl text-neutral-400 font-light leading-relaxed max-w-2xl">
            Every pixel is calculated. We leverage deep hardware acceleration to render real-time depth and fluid motion that feels inherently physical.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-[1000px]">
          <FeatureCard delay={0}>
            <div className="w-16 h-16 bg-black border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-2xl flex items-center justify-center mb-16 ring-1 ring-black/50 group-hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] transition-shadow duration-500">
              <div className="w-6 h-6 rounded-full bg-[#111] border border-white/10" />
            </div>
            <div>
              <h4 className="font-heading font-medium tracking-tight text-3xl mb-4 text-neutral-100">True Black Substrate</h4>
              <p className="text-neutral-400 text-lg leading-relaxed font-light">Pure <code className="text-neutral-300 font-mono text-sm bg-neutral-800/50 border border-neutral-700/50 px-1.5 py-0.5 rounded-md">#000000</code> canvas to ensure infinite contrast and maximum depth of field across modern OLED panels.</p>
            </div>
          </FeatureCard>

          <FeatureCard delay={0.1}>
            <div className="w-16 h-16 bg-neutral-900 border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-2xl flex items-center justify-center mb-16 ring-1 ring-black/50 group-hover:bg-neutral-800 transition-colors duration-500">
              <Target className="w-6 h-6 text-neutral-400 group-hover:text-neutral-200 transition-colors duration-500" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-heading font-medium tracking-tight text-3xl mb-4 text-neutral-100">Rim Lighting</h4>
              <p className="text-neutral-400 text-lg leading-relaxed font-light">Responsive precision borders map strictly to cursor coordinates, simulating hardware specular highlights naturally.</p>
            </div>
          </FeatureCard>

          <FeatureCard delay={0.2}>
            <div className="w-16 h-16 bg-neutral-900 border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-2xl flex items-center justify-center mb-16 ring-1 ring-black/50 group-hover:bg-neutral-800 transition-colors duration-500">
              <Layers className="w-6 h-6 text-neutral-400 group-hover:text-neutral-200 transition-colors duration-500" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-heading font-medium tracking-tight text-3xl mb-4 text-neutral-100">Absolute Blur</h4>
              <p className="text-neutral-400 text-lg leading-relaxed font-light">Layered occlusion contexts create expansive spatial depth planes as the user navigates through the interface.</p>
            </div>
          </FeatureCard>

          <FeatureCard delay={0.3}>
            <div className="w-16 h-16 bg-neutral-900 border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-2xl flex items-center justify-center mb-16 ring-1 ring-black/50 group-hover:bg-neutral-800 transition-colors duration-500">
              <Command className="w-6 h-6 text-neutral-400 group-hover:text-neutral-200 transition-colors duration-500" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-heading font-medium tracking-tight text-3xl mb-4 text-neutral-100">Motion Synthesis</h4>
              <p className="text-neutral-400 text-lg leading-relaxed font-light">No trivial transitions. Transforms map 1:1 with device display rates at an engineered sub-millisecond curve.</p>
            </div>
          </FeatureCard>
        </div>
      </section>

            {/* 3. The Engine/Stack (Technical flex for developers) */}
      <section className="relative z-20 py-40 px-6 max-w-[1400px] mx-auto mt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={springConfig}
            className="flex-1 space-y-10 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-[#111] backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <Cpu className="w-4 h-4 text-neutral-400" />
              <span className="text-xs font-semibold tracking-widest text-neutral-300 uppercase">Architecture</span>
            </div>
            
            <h2 className="font-heading text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] text-white">
              Engineered <br />for <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 via-purple-400 to-indigo-500">120fps.</span>
            </h2>
            
            <p className="text-neutral-400 max-w-xl text-xl md:text-2xl font-light mx-auto lg:mx-0 leading-relaxed">
              Every interaction is driven by precision spring physics. We abandoned flat mathematical easing curves for visceral, hardware-accelerated momentum.
            </p>
            
            <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start pt-4">
               {["React 19", "Next.js App Router", "Framer Motion", "WebGL & Canvas", "Tailwind CSS v4"].map((tech) => (
                 <motion.div
                   key={tech}
                   whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                   className="px-5 py-3 rounded-full text-sm font-medium font-mono border border-white/[0.05] bg-[#111] text-neutral-300 transition-colors cursor-default shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] flex items-center gap-3"
                 >
                   <div className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                   {tech}
                 </motion.div>
               ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={springConfig}
            className="flex-1 w-full h-[500px] lg:h-[600px] relative perspective-[2000px] group"
          >
            {/* Outer Hardware Casing */}
            <div className="absolute inset-0 bg-[#0a0a0a] border border-white/[0.08] lg:rounded-[3rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.8)] flex items-center justify-center group-hover:border-white/[0.15] transition-colors duration-700">
               
               {/* Internal glowing substrate */}
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] opacity-30 group-hover:opacity-100 transition-opacity duration-1000" />
               <div className="absolute top-1/2 left-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] bg-indigo-500/10 blur-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" />

               {/* The 120fps Gyroscope simulation */}
               <div className="relative w-[280px] h-[280px] sm:w-[400px] sm:h-[400px]">
                 {/* Outer Ring */}
                 <motion.div
                   animate={{ rotateZ: 360, rotateX: 20, rotateY: 10 }}
                   transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                   className="absolute inset-0 border border-white/[0.08] rounded-full flex items-center justify-center border-dashed"
                   style={{ transformStyle: "preserve-3d" }}
                 >
                   {/* Mid Ring */}
                   <motion.div
                     animate={{ rotateX: 360, rotateY: 180 }}
                     transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                     className="absolute w-[70%] h-[70%] border border-white/10 text-white rounded-full shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]"
                     style={{ transformStyle: "preserve-3d" }}
                   >
                      <div className="absolute top-0 left-1/2 w-4 h-4 -mt-2 -ml-2 rounded-full bg-white shadow-[0_0_20px_#fff]" />
                   </motion.div>
                   {/* Inner Ring */}
                   <motion.div
                     animate={{ rotateX: -360, rotateY: -180 }}
                     transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                     className="absolute w-[40%] h-[40%] border-2 border-indigo-500/30 rounded-full"
                     style={{ transformStyle: "preserve-3d" }}
                   >
                      <div className="absolute bottom-0 left-1/2 w-2 h-2 -mb-1 -ml-1 rounded-full bg-indigo-400 shadow-[0_0_15px_#818cf8]" />
                   </motion.div>
                 </motion.div>
               </div>

               {/* UI Overlay Labels */}
               <div className="absolute top-8 left-8 sm:top-12 sm:left-12 flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_15px_#10b981] animate-pulse" />
                 <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Perf Matrix</span>
               </div>
               <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl">
                 <span className="text-[10px] font-mono text-white uppercase tracking-widest">Physics Core Active</span>
               </div>
               
               {/* Decorative Hardware Notches */}
               <div className="absolute top-1/2 left-4 w-1 h-8 bg-white/10 rounded-full -translate-y-1/2" />
               <div className="absolute top-1/2 right-4 w-1 h-8 bg-white/10 rounded-full -translate-y-1/2" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer: "The Foundree Signature" */}
      <footer id="join-waitlist" className="relative border-t border-white/5 mt-32 overflow-hidden py-32 z-20">
        {/* Immersive Footer Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,rgba(99,102,241,0.15),transparent_60%)] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springConfig}
          className="max-w-4xl mx-auto px-6 text-center z-10 relative"
        >
          <div className="w-16 h-16 mx-auto bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
            <Layers className="w-8 h-8 text-indigo-400" />
          </div>

          <h2 className="font-heading text-5xl md:text-6xl font-bold mb-8 leading-tight">Ready to go <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-white pr-2 py-2">spatial?</span></h2>

          <form onSubmit={handleJoinWaitlist} className="flex flex-col sm:flex-row w-full max-w-lg mx-auto mb-20 gap-4 px-6 sm:px-0">
            <input 
              type="email" 
              required
              disabled={isSubmitting || isSuccess}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..." 
              className="input flex-1 h-14 px-5 rounded-xl bg-black/40 backdrop-blur-xl border border-white/20 focus:border-indigo-500 shadow-2xl text-white placeholder:text-neutral-500 outline-none transition-colors disabled:opacity-50" 
            />
            <button 
              type="submit"
              disabled={isSubmitting || isSuccess}
              className="btn-primary relative flex items-center justify-center bg-indigo-500 text-white rounded-xl h-14 px-8 text-lg font-semibold shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:bg-indigo-400 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed min-w-[160px]"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : isSuccess ? (
                "Joined!"
              ) : (
                "Join Waitlist"
              )}
            </button>
          </form>

          <div className="flex justify-center mb-10 gap-6">
            <motion.div whileHover={{ y: -3 }} className="p-3 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"><Mail className="w-5 h-5 text-neutral-400 hover:text-white" /></motion.div>
            <motion.div whileHover={{ y: -3 }} className="p-3 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"><Code className="w-5 h-5 text-neutral-400 hover:text-white" /></motion.div>
            <motion.div whileHover={{ y: -3 }} className="p-3 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"><MessageCircle className="w-5 h-5 text-neutral-400 hover:text-white" /></motion.div>
          </div>

          <div className="flex items-center justify-center gap-3 text-sm text-neutral-500 bg-white/5 w-fit mx-auto px-6 py-3 rounded-full border border-white/10 backdrop-blur-md">
            <Layers className="w-5 h-5 text-indigo-500" />
            <span>Built by <a href="https://foundree.dev" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-indigo-400 transition-colors cursor-pointer relative z-10">Foundree</a></span>
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse ml-2 shadow-[0_0_10px_#6366f1]" />
          </div>
        </motion.div>
      </footer>
    </main>
  );
}
