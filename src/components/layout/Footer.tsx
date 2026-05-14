export default function Footer() {
  return (
    <footer className="h-16 flex items-center justify-between px-10 border-t border-white/10 bg-cine-black shrink-0">
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <span className="text-[9px] text-white/40 uppercase font-bold tracking-widest">Current Timeline</span>
          <span className="text-xs font-mono">ERA_04 // POST-BREACH</span>
        </div>
        <div className="h-6 w-px bg-white/10"></div>
        <div className="flex flex-col">
          <span className="text-[9px] text-white/40 uppercase font-bold tracking-widest">Universe Sync</span>
          <span className="text-xs font-mono text-cine-red">ACTIVE</span>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full bg-white/10 border border-cine-black"></div>
          <div className="w-6 h-6 rounded-full bg-white/20 border border-cine-black"></div>
          <div className="w-6 h-6 rounded-full bg-white/30 border border-cine-black"></div>
        </div>
        <span className="text-[10px] font-bold text-white/50 flex items-center">+1.2k Community Members Online</span>
      </div>
    </footer>
  );
}
