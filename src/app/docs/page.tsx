"use client";

import { motion } from "framer-motion";
import { Layers, Terminal, Book, ChevronRight, FileCode2, Package, Sparkles } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

const springConfig = { stiffness: 100, damping: 30 };

const DocSection = ({ title, children, delay = 0, id }: { title: string, children: React.ReactNode, delay?: number, id?: string }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ ...springConfig, delay }}
    className="mb-16 scroll-mt-24"
  >
    <h2 className="text-3xl font-heading font-bold tracking-tight text-neutral-100 mb-6 pb-4 border-b border-white/5">{title}</h2>
    <div className="prose prose-invert prose-neutral max-w-none prose-headings:font-heading prose-a:text-indigo-400">
      {children}
    </div>
  </motion.div>
);

const CodeBlock = ({ code, language = "bash" }: { code: string, language?: string }) => (
  <div className="relative group rounded-xl overflow-hidden my-6 border border-white/10 bg-[#0a0a0a] shadow-2xl">
    <div className="absolute top-0 px-4 py-1.5 text-xs font-mono text-neutral-500 border-b border-r border-white/10 rounded-br-lg bg-black/60 backdrop-blur-md">
      {language}
    </div>
    <pre className="p-6 pt-10 overflow-x-auto text-sm font-mono text-neutral-300">
      <code>{code}</code>
    </pre>
  </div>
);

export default function Docs() {
  return (
    <main className="min-h-screen selection:bg-indigo-500/30 bg-[#000] text-neutral-300">
      
      {/* Dynamic Cursor Blur Tracker */}
      <div className="pointer-events-none fixed top-0 left-0 w-full h-[50vh] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.1),transparent_70%)] z-0 opacity-40 mix-blend-screen" />

      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 border-b border-white/5 bg-[#000]/60 backdrop-blur-xl mb-12 shadow-sm transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Layers className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
            <span className="font-heading font-bold text-lg tracking-tighter text-white">Lumina OS</span>
          </Link>
          <div className="flex items-center space-x-6 text-sm font-medium">
            <span className="text-white">Documentation</span>
            <Link href="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 flex items-start gap-12 relative pb-32">
        {/* Sidebar (Desktop only) */}
        <aside className="w-64 hidden lg:block sticky top-24 shrink-0 h-[calc(100vh-8rem)] overflow-y-auto">
          <div className="space-y-8 pr-6 border-r border-white/5 h-full">
            <div>
              <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-4">Getting Started</h4>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a href="#introduction" className="text-indigo-400 flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Introduction</a></li>
                <li><a href="#quickstart" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Quickstart</a></li>
                <li><a href="#architecture" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Architecture</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-4">Core Concepts</h4>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a href="#spatial-context" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Spatial Context</a></li>
                <li><a href="#hardware-acceleration" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Hardware Acceleration</a></li>
                <li><a href="#glass-materials" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Glass Materials</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-4">API Reference</h4>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a href="#components" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Components</a></li>
                <li><a href="#hooks" className="text-neutral-400 hover:text-neutral-200 transition-colors drop-shadow-sm flex items-center gap-2">Hooks</a></li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Main Content Content */}
        <div className="flex-1 max-w-4xl pt-8 z-10 relative">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...springConfig }}
            className="mb-16 border-b border-white/5 pb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-semibold tracking-wide text-indigo-300">
              <Book className="w-3.5 h-3.5" />
              Lumina OS Documentation
            </div>
            <h1 className="text-5xl md:text-6xl font-heading font-extrabold tracking-tighter text-white mb-6 leading-tight">
              Spatial context for <br/> the modern web.
            </h1>
            <p className="text-xl text-neutral-400 font-light leading-relaxed max-w-2xl">
              Learn how to implement high-fidelity, physically accurate spatial interfaces in your Next.js applications using Lumina's hardware-accelerated core.
            </p>
          </motion.div>

          <DocSection id="introduction" title="Introduction" delay={0.1}>
            <p>
              Lumina OS replaces flat math-based web animations with true physics. It operates on the principle that the web should no longer consist of planar layers stacked on top of one another, but rather a volumetric, spatial environment. 
            </p>
            <p>
              By leveraging native GPU acceleration features embedded directly into the browser, Lumina allows standard DOM elements to catch light, cast shadows, and interact with realistic inertia without requiring heavy WebGL canvases.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 not-prose">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
                <Terminal className="text-indigo-400 w-6 h-6" />
                <h4 className="text-white font-semibold font-heading">Sub-millisecond latency</h4>
                <p className="text-sm text-neutral-400">Interactions are tied directly to hardware refresh rates (120fps).</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
                <Sparkles className="text-purple-400 w-6 h-6" />
                <h4 className="text-white font-semibold font-heading">Real material properties</h4>
                <p className="text-sm text-neutral-400">Glass, metallic sheen, and matte textures built directly into CSS limits.</p>
              </div>
            </div>
          </DocSection>

          <DocSection id="quickstart" title="Quickstart" delay={0.2}>
            <p>
              Integrating Lumina OS into your React or Next.js project takes less than a minute.
            </p>
            
            <h3 className="text-lg font-bold text-white mt-8 mb-4">1. Install the Core Engine</h3>
            <p>First, install the primary Lumina OS package along with its framer-motion dependency.</p>
            
            <CodeBlock 
              language="bash"
              code="npm install @lumina-os/core framer-motion" 
            />

            <h3 className="text-lg font-bold text-white mt-8 mb-4">2. Wrap your application</h3>
            <p>Wrap your root layout or application component in the <code>LuminaProvider</code>. This initializes the physics engine globally and hooks into window scroll telemetry.</p>

            <CodeBlock 
              language="tsx"
              code={`import { LuminaProvider } from '@lumina-os/core';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <LuminaProvider config={{ precision: 'high', framerate: 120 }}>
      <Component {...pageProps} />
    </LuminaProvider>
  );
}`} 
            />
          </DocSection>

          <DocSection id="spatial-context" title="Spatial Context">
             <p>
               In a spatial environment, no item exists flatly. We enforce the Z-axis by injecting variables automatically mapped to scroll and cursor telemetry.
             </p>

             <blockquote className="border-l-2 border-indigo-500 pl-4 py-1 bg-white/[0.02] text-neutral-300 italic my-6">
                "Objects on screen do not vanish; they shift in depth, obscuring perfectly with absolute blur values."
             </blockquote>

             <p>
               To use spatial cards, simply import the <code>GlassNode</code> component. This component automatically reacts to the cursor, adjusting its rim lighting and scaling physically.
             </p>

             <CodeBlock 
              language="tsx"
              code={`import { GlassNode } from '@lumina-os/core/ui';

export function Dashboard() {
  return (
    <div className="grid">
      <GlassNode elevation={10} material="frosted">
        <h3>Metrics Overview</h3>
      </GlassNode>
    </div>
  );
}`} 
            />
          </DocSection>

          {/* Docs Footer */}
          <div className="mt-24 pt-8 border-t border-white/10 flex justify-between items-center text-sm">
             <span className="text-neutral-500">© 2026 Lumina OS</span>
             <div className="flex gap-4">
               <a href="#" className="text-neutral-400 hover:text-white transition-colors">GitHub</a>
               <a href="#" className="text-neutral-400 hover:text-white transition-colors">Discord</a>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}