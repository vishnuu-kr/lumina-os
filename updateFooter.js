const fs = require('fs');

const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const start = content.indexOf('{/* Footer:');

const newStr = `      {/* Footer: "The Foundree Signature" */}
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
            <button className="btn-primary h-14 px-8 text-lg font-semibold shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:scale-105 transition-transform duration-300">Join Waitlist</button>
          </div>

          <div className="flex justify-center mb-10 gap-6">
            <motion.div whileHover={{ y: -3 }} className="p-3 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"><Mail className="w-5 h-5 text-neutral-400 hover:text-white" /></motion.div>
            <motion.div whileHover={{ y: -3 }} className="p-3 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"><Code className="w-5 h-5 text-neutral-400 hover:text-white" /></motion.div>
            <motion.div whileHover={{ y: -3 }} className="p-3 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"><MessageCircle className="w-5 h-5 text-neutral-400 hover:text-white" /></motion.div>
          </div>

          <div className="flex items-center justify-center gap-3 text-sm text-neutral-500 bg-white/5 w-fit mx-auto px-6 py-3 rounded-full border border-white/10 backdrop-blur-md">
            <Layers className="w-5 h-5 text-indigo-500" />
            <span>Built by <span className="text-white font-medium hover:text-indigo-400 transition-colors cursor-pointer">Foundree</span></span>     
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse ml-2 shadow-[0_0_10px_#6366f1]" />
          </div>
        </motion.div>
      </footer>
    </main>
  );
}
`;

fs.writeFileSync('src/app/page.tsx', content.substring(0, start) + newStr);
