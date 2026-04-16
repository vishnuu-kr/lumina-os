const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const start = content.indexOf('{/* 3. The Engine/Stack (Technical flex for developers) */}');
const end = content.indexOf('{/* Footer: "The Foundree Signature" */}');

const newString = `      {/* 3. The Engine/Stack (Technical flex for developers) */}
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
               <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-indigo-500/10 blur-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" />

               {/* The 120fps Gyroscope simulation */}
               <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px]">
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

`;

fs.writeFileSync('src/app/page.tsx', content.substring(0, start) + newString + content.substring(end));
