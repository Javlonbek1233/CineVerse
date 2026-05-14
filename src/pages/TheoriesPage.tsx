import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, addDoc, query, onSnapshot, orderBy, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '@/src/lib/firebase';
import { MessageSquare, ThumbsUp, Send } from 'lucide-react';

export default function TheoriesPage() {
  const [theories, setTheories] = useState<any[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'theories'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTheories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'theories'), {
        title: newTitle,
        content: newContent,
        userId: auth.currentUser?.uid || 'anonymous',
        upvotes: 0,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setNewTitle('');
      setNewContent('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
      {/* Theories List */}
      <div className="col-span-8 overflow-y-auto px-10 py-12 scrollbar-hide border-r border-white/10">
        <header className="mb-12">
          <span className="cine-label">Research Lab</span>
          <h2 className="text-6xl editorial-heading uppercase mt-2">FAN_THEORIES</h2>
        </header>

        <div className="space-y-12">
          <AnimatePresence>
            {theories.map((theory, i) => (
              <motion.article 
                key={theory.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group space-y-4 pb-12 border-b border-white/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">TH_ID: {theory.id.slice(0,8).toUpperCase()}</span>
                    <span className="px-2 py-0.5 border border-white/10 text-[9px] uppercase text-white/40">{theory.status}</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/40">
                    <button className="flex items-center gap-1.5 hover:text-cine-red transition-colors">
                      <ThumbsUp size={14} />
                      <span className="text-xs font-mono">{theory.upvotes || 0}</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                      <MessageSquare size={14} />
                      <span className="text-xs font-mono">12</span>
                    </button>
                  </div>
                </div>
                <h3 className="text-3xl font-serif italic font-black group-hover:text-cine-red transition-colors leading-tight">
                  {theory.title}
                </h3>
                <p className="text-white/60 font-light text-sm leading-relaxed max-w-2xl">
                  {theory.content}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Submission Panel */}
      <aside className="col-span-4 p-10 bg-cine-dark/30 flex flex-col">
        <div className="flex-1">
          <h3 className="text-xs font-bold uppercase tracking-widest text-cine-red mb-8">Establish Connection</h3>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Theory Subject</label>
              <input 
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                placeholder="The Void Paradox..."
                className="w-full bg-transparent border-b border-white/20 pb-2 focus:border-cine-red outline-none transition-colors font-serif italic text-xl text-white placeholder:text-white/10"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Neural Analysis</label>
              <textarea 
                value={newContent}
                onChange={e => setNewContent(e.target.value)}
                placeholder="I believe that the character Elias is actually..."
                rows={6}
                className="w-full bg-white/5 border border-white/10 p-4 focus:border-cine-red outline-none transition-colors text-sm text-white/80 placeholder:text-white/10 resize-none font-light leading-relaxed"
              />
            </div>
            <button 
              disabled={isSubmitting}
              type="submit"
              className="w-full flex items-center justify-center gap-2 cine-btn-primary disabled:opacity-50"
            >
              {isSubmitting ? "Syncing..." : <>Submit Analysis <Send size={14} /></>}
            </button>
          </form>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30">Protocol Guidelines</h4>
          <ul className="space-y-2 text-[10px] text-white/40 font-mono list-disc pl-4">
            <li>Verify all coordinates before submission.</li>
            <li>Neural links must be stable.</li>
            <li>Misinformation will be purged by the Syndicate.</li>
          </ul>
        </div>
      </aside>
    </main>
  );
}
