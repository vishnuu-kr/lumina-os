const fs = require("fs");

const content = `
"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Mail, Code, MessageCircle, Layers, Maximize, Target, Fingerprint, Command, Cpu } from "lucide-react";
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

export default function Home() {
  const { scrollYProgress } = useScroll();
  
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
    <main className="min-h-screen selection:bg-indigo-500/30 overflow-hidden relative">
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
          <button className="btn-secondary text-sm px-6 py-2.5 hidden sm:block">Get Early Access</button>
        </div>
      </motion.nav>

      {/* 1. Hero Section: "The Entrance" */}
      <section className="relative min-h-[130vh] flex flex-col items-center justify-start pt-48 px-6 z-10 w-full perspective-[1000px]">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="flex flex-col items-center text-center w-full max-w-4xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-xl shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide text-indigo-300 uppercase">Lumina OS 2.0 is here</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.2 }}
            className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-8 leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-neutral-600 drop-shadow-sm"
          >
            Spatial context <br/> for the web.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.3 }}
            className="text-lg md:text-2xl text-neutral-400 max-w-2xl mb-12 font-light leading-relaxed"
          >
            Experience the internet with true depth. A high-fidelity, Apple-grade environment where your workflow feels physical, seamless, and completely yours.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig, delay: 0.4 }}
            className="flex items-center gap-6"
          >
            <button className="btn-primary group text-lg px-8 py-3.5 shadow-[0_0_40px_rgba(99,102,241,0.3)]">
              Start Building 
              <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </button>
            <button className="btn-secondary text-lg px-8 py-3.5 hover:bg-white/10">
              View Docs
            </button>
          </motion.div>

          {/* Interactive Spatial Window Replica */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateX: 20 }} 
            animate={{ opacity: 1, scale: 1, rotateX: 0 }} 
            transition={{ ...springConfig, delay: 0.6, duration: 1.2 }}
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
            className="relative mt-24 w-full max-w-5xl aspect-[16/10] bento-card rounded-3xl border border-white/20 p-2 shadow-[0_50px_100px_rgba(99,102,241,0.2)] group"
          >
            {/* The Glass Window Content */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-white/5 opacity-50 pointer-events-none" />
            
            <div className="h-12 w-full bg-white/10 border-b border-white/10 flex items-center px-4 gap-3 backdrop-blur-2xl rounded-t-[22px] z-20 relative shadow-[inset_0_1px_rgba(255,255,255,0.2)]">
              <div className="flex gap-2 group-hover:opacity-100 transition-opacity">
                <div className="w-3.5 h-3.5 rounded-full border border-red-500/50 bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                <div className="w-3.5 h-3.5 rounded-full border border-yellow-500/50 bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                <div className="w-3.5 h-3.5 rounded-full border border-green-500/50 bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
              </div>
              <div className="mx-auto px-12 py-1.5 rounded-md bg-black/40 border border-white/5 text-[11px] font-mono text-neutral-400">
                lumina-engine.local
              </div>
            </div>

            <div className="w-full h-[calc(100%-48px)] bg-black/60 rounded-b-[22px] backdrop-blur-3xl border-t border-white/5 p-8 flex flex-col justify-center items-center relative overflow-hidden">
               {/* Grid background inside */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
               
               {/* Floating elements inside window illustrating spatial nature */}
               <motion.div 
                 animate={{ y: [-10, 10, -10], rotateZ: [0, 2, 0] }}
                 transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                 className="relative z-10 bg-white/5 border border-white/20 p-6 rounded-2xl backdrop-blur-xl shadow-2xl flex items-center gap-4 mb-8"
                 style={{ translateZ: 50 }}
               >
                 <Command className="w-8 h-8 text-indigo-400" />
                 <div>
                   <div className="h-2 w-24 bg-white/20 rounded-full mb-2" />
                   <div className="h-2 w-16 bg-indigo-500/50 rounded-full" />
                 </div>
               </motion.div>

               <motion.div 
                 animate={{ y: [10, -10, 10], rotateZ: [-1, 1, -1] }}
                 transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                 className="relative z-10 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-lg flex items-center gap-3 ml-32"
                 style={{ translateZ: 100 }}
               >
                 <Fingerprint className="w-5 h-5 text-neutral-300" />
                 <div className="h-1.5 w-16 bg-white/10 rounded-full" />
               </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. The "Spatial Gallery" (Bento Grid) */}
      <motion.section 
        style={{ y: bentoY }}
        className="relative z-20 py-32 px-6 max-w-7xl mx-auto"
      >
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...springConfig }}
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight mb-6">Built for physical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">depth.</span></h2>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto font-light">Not just flat pixels on a screen. Every component acts like physical glass, catching light, responding to touch, and casting true shadows.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
          {/* Card A (Large) */}
          <GlassCard delay={0.1} className="md:col-span-2 md:row-span-2 flex flex-col justify-end group">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
            <motion.div 
              className="absolute top-12 right-12 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:translate-z-10"
            >
               <Maximize className="w-16 h-16 text-indigo-400/50" />
            </motion.div>
            <div className="relative z-10">
              <h3 className="font-heading text-4xl font-bold mb-4 tracking-tight">Infinite Canvas</h3>
              <p className="text-neutral-400 text-lg max-w-sm">Organize windows in a true 3D plane. Drag, drop, and let the 120fps physics engine take over completely.</p>
            </div>
          </GlassCard>

          {/* Card B (Medium) */}
          <GlassCard delay={0.2} className="flex flex-col justify-end relative overflow-hidden group">
            <div className="absolute inset-x-6 top-8 h-16 bg-white/5 border border-white/10 rounded-xl backdrop-blur-xl flex items-center px-4 shadow-xl transition-all duration-500 group-hover:bg-white/10 group-hover:border-indigo-500/30">
              <Command className="w-5 h-5 text-neutral-500 mr-3" />
              <div className="text-sm font-mono text-neutral-400">Search global...</div>
              <div className="ml-auto text-xs px-2 py-1 bg-white/10 rounded border border-white/5 text-neutral-400">?K</div>
            </div>
            <div className="relative z-10">
              <h3 className="font-heading text-2xl font-bold mb-2">Semantic Flow</h3>
              <p className="text-neutral-400 text-sm">Find anything instantly with our frosted glass command bar overlay.</p>
            </div>
          </GlassCard>

          {/* Card C (Small) */}
          <GlassCard delay={0.3} className="flex flex-col justify-end bg-gradient-to-br from-indigo-900/30 to-black/80 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[50px] transition-all group-hover:bg-indigo-400/40" />
            <div className="absolute top-8 left-8 text-indigo-400 font-mono text-xs flex flex-col gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
              <span>{`import { motion } from 'framer'`}</span>
              <span>{`<Glass.Window />`}</span>
            </div>
            <div className="relative z-10 mt-12">
              <h3 className="font-heading text-2xl font-bold mb-2 text-white">Foundree Core</h3>
              <p className="text-neutral-400 text-sm">High-speed edge visualization utilizing native GPU acceleration layers.</p>
            </div>
          </GlassCard>
        </div>
      </motion.section>

      {/* 2.5 Depth Capabilities */}
      <section className="relative z-20 py-40 px-6 max-w-5xl mx-auto text-center space-y-16">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springConfig}
          className="font-heading text-4xl md:text-5xl font-bold tracking-tighter mb-16"
        >
          Uncompromised precision.
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <GlassCard delay={0} className="text-left p-10 h-full flex flex-col justify-between">
            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
              <div className="w-6 h-6 rounded-full bg-black border border-white/20 shadow-[0_0_20px_rgba(0,0,0,1)]" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-2xl mb-3 text-white">True Black Substrate</h4>
              <p className="text-neutral-400 text-base leading-relaxed">Pure <code className="text-indigo-300 font-mono text-sm bg-indigo-500/10 px-1 py-0.5 rounded">#000000</code> canvas to ensure infinite contrast and maximum depth of field across OLED panels.</p>
            </div>
          </GlassCard>
          
          <GlassCard delay={0.1} className="text-left p-10 h-full flex flex-col justify-between">
            <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center justify-center mb-8 shadow-[inset_0_1px_rgba(255,255,255,0.2)]">
              <Target className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-2xl mb-3 text-white">Rim Lighting</h4>
              <p className="text-neutral-400 text-base leading-relaxed">Responsive 1px borders that map to structural hardware lighting simulating real-world glass reflections.</p>
            </div>
          </GlassCard>
          
          <GlassCard delay={0.2} className="text-left p-10 h-full flex flex-col justify-between group">
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 blur-[1px] group-hover:blur-none transition-all duration-500 border border-white/20">
              <MessageCircle className="w-6 h-6 text-white/60" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-2xl mb-3 text-white">40px Backdrop Blur</h4>
              <p className="text-neutral-400 text-base leading-relaxed">Translucent stacking context for the navigation layers creating spatial context as you scroll deep into the interface.</p>
            </div>
          </GlassCard>
          
          <GlassCard delay={0.3} className="text-left p-10 h-full flex flex-col justify-between">
            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8">
              <Code className="w-6 h-6 text-neutral-300" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-2xl mb-3 text-white">Motion Synthesis</h4>
              <p className="text-neutral-400 text-base leading-relaxed">No flat transitions. Layout transforms map strictly 1:1 with hardware capabilities at a sub-millisecond curve.</p>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 3. The Engine/Stack (Technical flex for developers) */}
      <section className="relative z-20 py-40 px-6 max-w-7xl mx-auto mt-20 border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_60%)] pointer-events-none" />
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 pt-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={springConfig}
            className="flex-1 space-y-8 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md mb-2 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span className="text-[11px] font-bold tracking-widest text-indigo-300 font-mono">ARCHITECTURE</span>
            </div>
            <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter leading-tight drop-shadow-xl text-white">
              Engineered <br/>for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">120fps.</span>
            </h2>
            <p className="text-neutral-400 max-w-lg text-xl md:text-2xl font-light mx-auto lg:mx-0 leading-relaxed">
              Every spatial interaction is driven by precision spring physics. We abandoned traditional flat easing curves to give you a visceral, Apple-grade flow.
            </p>
            <div className="flex flex-wrap gap-3 items-center justify-center lg:justify-start">
               {["React 19", "Next.js App Router", "Framer Motion", "WebGL & Canvas", "Tailwind CSS v4"].map((tech, i) => (
                 <motion.div 
                   key={tech}
                   initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ ...springConfig, delay: 0.2 + (i * 0.1) }}
                   className={clsx(
                     "px-5 py-2.5 rounded-full text-sm font-mono backdrop-blur-md shadow-[inset_0_1px_3px_rgba(255,255,255,0.1)] border",
                     i === 3 ? "text-indigo-200 bg-indigo-500/20 border-indigo-500/40 font-semibold" : "text-neutral-300 bg-white/5 border-white/10"
                   )}
                 >
                   {tech}
                 </motion.div>
               ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={springConfig}
            className="flex-1 w-full h-[500px] relative mt-16 lg:mt-0 p-8 perspective-[1200px]"
          >
            <div className="absolute inset-0 bento-card border border-white/10 rounded-[3rem] flex items-center justify-center overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
               {/* Ambient Abstract Glow inside card */}
               <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                 transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                 className="absolute w-[400px] h-[400px] rounded-full blur-[120px] bg-indigo-600/30" 
               />
               
               {/* The 120fps Gyroscope simulation */}
               <motion.div 
                 animate={{ rotateZ: 360, rotateX: 20 }}
                 transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                 className="relative w-80 h-80 border border-white/10 rounded-full flex items-center justify-center opacity-80"
                 style={{ transformStyle: "preserve-3d" }}
               >
                 <motion.div 
                   animate={{ rotateX: 360, rotateY: 180 }}
                   transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                   className="absolute w-56 h-56 border border-indigo-400/40 rounded-full shadow-[0_0_40px_rgba(99,102,241,0.3)] shadow-indigo-500/20"
                   style={{ transformStyle: "preserve-3d" }}
                 >
                    {/* Core particle */}
                    <div className="absolute top-1/2 left-0 w-3 h-3 -mt-1.5 -ml-1.5 rounded-full bg-white shadow-[0_0_15px_#fff]" />
                 </motion.div>
                 <motion.div 
                   animate={{ rotateX: -360, rotateY: -180 }}
                   transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                   className="absolute w-32 h-32 border-2 border-white/30 rounded-full backdrop-blur-sm"
                   style={{ transformStyle: "preserve-3d" }}
                 >
                    {/* Secondary particle */}
                    <div className="absolute bottom-0 left-1/2 w-2 h-2 -mb-1 -ml-1 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
                 </motion.div>
                 
               </motion.div>
               <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Physics Core Active</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer: "The Foundree Signature" */}
      <footer className="relative border-t border-white/5 mt-32 overflow-hidden py-32 z-20">
        {/* Immersive Footer Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,rgba(99,102,241,0.15),transparent_60%)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springConfig}
          className="max-w-4xl mx-auto px-6 text-center z-10 relative"
        >
          <div className="w-16 h-16 mx-auto bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
            <Layers className="w-8 h-8 text-indigo-400" />
          </div>
          
          <h2 className="font-heading text-5xl md:text-6xl font-bold mb-8">Ready to go <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-white">spatial?</span></h2>
          
          <div className="flex flex-col sm:flex-row max-w-lg mx-auto mb-20 gap-4">
            <input type="email" placeholder="Enter your email address..." className="input flex-1 h-14 bg-black/40 backdrop-blur-xl border-white/20 focus:border-indigo-500 shadow-2xl" />
            <button className="btn-primary h-14 px-8 text-lg font-semibold shadow-[0_0_40px_rgba(99,102,241,0.2)]">Join Waitlist</button>
          </div>
          
          <div className="flex items-center justify-center gap-3 text-sm text-neutral-500 bg-white/5 w-fit mx-auto px-6 py-3 rounded-full border border-white/10 backdrop-blur-md">
            <Layers className="w-5 h-5 text-indigo-500" />
            <span>Built in Kerala by <span className="text-white font-medium hover:text-indigo-400 transition-colors cursor-pointer">Foundree</span></span>
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse ml-2 shadow-[0_0_10px_#6366f1]" />
          </div>
        </motion.div>
      </footer>
    </main>
  );
}
`

fs.writeFileSync("src/app/page.tsx", content);
console.log("Updated page.tsx successfully.");
