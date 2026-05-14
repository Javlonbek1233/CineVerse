import { motion } from 'motion/react';

const TIMELINE_DATA = [
  { era: "ERA_01", title: "THE AWAKENING", date: "2024 - 2045", description: "The dawn of neural integration and the first digital consciousness.", status: "Archived" },
  { era: "ERA_02", title: "NEON SYNDICATE", date: "2045 - 2070", description: "Corporations override national borders. The memory black market emerges.", status: "Verified" },
  { era: "ERA_03", title: "THE GREAT BREACH", date: "2070 - 2090", description: "A catastrophic failure in the global network. Reality fragmentation begins.", status: "Critical" },
  { era: "ERA_04", title: "POST-BREACH", date: "2090 - PRESENT", description: "Current timeline. Survivors navigate fractured memories and ghost-cities.", status: "Active" },
];

export default function TimelinePage() {
  return (
    <main className="flex-1 overflow-y-auto px-10 py-12 scrollbar-hide">
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="space-y-2">
          <span className="cine-label">Historical Record</span>
          <h2 className="text-6xl editorial-heading">CHRONO-LINKS</h2>
          <p className="text-white/40 max-w-xl font-light font-sans text-sm tracking-wide">
            CineVerse tracks the convergence of all cinematic realities across four primary eras.
          </p>
        </header>

        <div className="relative border-l border-white/10 ml-4 pl-12 space-y-16 py-8">
          {TIMELINE_DATA.map((item, i) => (
            <motion.div 
              key={item.era}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className="absolute -left-[53px] top-2 w-2 h-2 rounded-full bg-cine-red shadow-[0_0_10px_#E50914]" />
              <div className="space-y-1">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-white/30">{item.era} // {item.date}</span>
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 border ${
                    item.status === 'Active' ? 'border-cine-red text-cine-red' : 'border-white/20 text-white/40'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="text-3xl font-serif italic font-bold tracking-tight group-hover:text-cine-red transition-colors cursor-default">
                  {item.title}
                </h3>
                <p className="max-w-lg text-white/60 text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
