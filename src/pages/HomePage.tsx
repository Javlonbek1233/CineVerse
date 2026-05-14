import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { fetchTrendingMovies, getImageUrl, type Movie } from '@/src/services/tmdbService';
import { getMovieRecommendations } from '@/src/services/geminiService';
import { collection, query, limit, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '@/src/lib/firebase';

export default function HomePage() {
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);
  const [aiRecs, setAiRecs] = useState<any[]>([]);
  const [theories, setTheories] = useState<any[]>([]);

  useEffect(() => {
    fetchTrendingMovies().then(movies => {
      if (movies.length > 0) setHeroMovie(movies[0]);
    });

    getMovieRecommendations(['sci-fi', 'mystery', 'cinematic']).then(recs => {
      setAiRecs(recs);
    });

    const q = query(collection(db, 'theories'), orderBy('upvotes', 'desc'), limit(3));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTheories(docs);
    });

    return () => unsubscribe();
  }, []);

  // Use a placeholder backdrop if tmdb poster is missing
  const backdrop = heroMovie?.backdrop_path 
    ? getImageUrl(heroMovie.backdrop_path)
    : "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1024";

  return (
    <main className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
      {/* Left Feature Section */}
      <div className="col-span-8 relative flex flex-col justify-end p-12 overflow-hidden border-r border-white/10">
        <div className="absolute inset-0 bg-gradient-to-t from-cine-black via-transparent to-transparent z-10" />
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url(${backdrop})` }}
        />
        
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative z-20 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="cine-label">Premiere</span>
            <span className="text-xs font-medium text-white/50 tracking-widest uppercase">
              {heroMovie?.release_date?.split('-')[0] || '2099'} Discovery
            </span>
          </div>
          <h1 className="text-[112px] editorial-heading uppercase">
            {heroMovie?.title.split(' ')[0]}<br/>
            {heroMovie?.title.split(' ').slice(1).join(' ')}
          </h1>
          <p className="max-w-md text-sm text-white/70 leading-relaxed font-light">
            {heroMovie?.overview || "In the year 2099, memory is a currency. Explore the fractured timeline of the Neon Syndicate in this interactive cinematic experience."}
          </p>
          <div className="flex gap-4 pt-6">
            <button className="cine-btn-primary">Watch Trailer</button>
            <button className="cine-btn-outline">Explore Universe</button>
          </div>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="col-span-4 flex flex-col bg-cine-black/50 backdrop-blur-md">
        {/* Top: Fan Theories */}
        <div className="flex-1 p-8 border-b border-white/10 overflow-y-auto scrollbar-hide">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-cine-red font-sans">Fan Theories</h3>
            <span className="text-[10px] text-white/30 uppercase">Active Threads</span>
          </div>
          <div className="space-y-6">
            {theories.length === 0 ? (
              <div className="space-y-4">
                {[1,2,3].map(i => (
                  <div key={i} className="group cursor-pointer">
                    <p className="text-[10px] text-white/40 uppercase mb-1">Theory #{400+i} • Trending</p>
                    <h4 className="text-lg font-serif italic leading-tight group-hover:text-cine-red transition-colors">
                      {i === 1 ? "The Crimson Paradox: Is Elias actually his own grandfather?" : i === 2 ? "Hidden coordinates in the Episode 4 star-map." : "Why the 'Void' isn't a place, but a person."}
                    </h4>
                  </div>
                ))}
              </div>
            ) : (
              theories.map((theory) => (
                <div key={theory.id} className="group cursor-pointer">
                   <p className="text-[10px] text-white/40 uppercase mb-1">Theory • {theory.status}</p>
                   <h4 className="text-lg font-serif italic leading-tight group-hover:text-cine-red transition-colors">{theory.title}</h4>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bottom: AI Recommendations */}
        <div className="h-1/3 p-8 bg-cine-dark">
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-6">AI Predicted Interest</h3>
          <div className="space-y-4">
            {aiRecs.map((rec, i) => (
              <motion.div 
                key={i}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-16 bg-white/5 border border-white/10 shrink-0 flex items-center justify-center text-[10px] text-white/20 italic">
                  PIC
                </div>
                <div className="flex-1">
                  <h5 className="text-xs font-bold uppercase tracking-tight">{rec.name}</h5>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-full h-1 bg-white/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${rec.prediction}%` }}
                        transition={{ duration: 1, delay: 1.2 }}
                        className="bg-cine-red h-full" 
                      />
                    </div>
                    <span className="text-[10px] text-cine-red">{rec.prediction}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
