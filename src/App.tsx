import React, { useState, useEffect } from "react";
import { Scene } from "./types";
import { INITIAL_SCENES } from "./data";

// Custom Modular Components
import StoryBook from "./components/StoryBook";

// Framer motion for beautiful transitions
import { motion } from "motion/react";

// Lucide Icons
import { Plane } from "lucide-react";

export default function App() {
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  // Load persistent scenes and state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("rovsen_custom_scenes");
    if (saved) {
      try {
        setScenes(JSON.parse(saved));
      } catch (e) {
        setScenes(INITIAL_SCENES);
      }
    } else {
      setScenes(INITIAL_SCENES);
    }
  }, []);

  const handleResetApplicationData = () => {
    if (confirm("Diqqət! Kitab nizamlamaları sıfırlanacaq. Yenidən başlamaq istəyirsiniz?")) {
      localStorage.removeItem("rovsen_custom_scenes");
      localStorage.removeItem("rovsen_legend_stamped");
      setScenes(INITIAL_SCENES);
      setActiveSceneIdx(0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col justify-between overflow-x-hidden relative">
      
      {/* Dynamic Animated Jet flying in the sky background */}
      <div className="absolute top-12 left-[-100px] w-full h-[150px] overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ x: "calc(100vw + 200px)" }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-1 opacity-15"
        >
          <Plane className="w-8 h-8 text-amber-500 rotate-90" />
          <div className="w-24 h-[1.5px] bg-gradient-to-l from-amber-400 to-transparent" />
        </motion.div>
      </div>

      {/* Header section with brand info */}
      <header className="border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 md:px-0 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-600 to-red-600 flex items-center justify-center shadow-lg shadow-amber-950/40 relative">
              <Plane className="w-6 h-6 text-slate-950 transform -rotate-12" />
              {/* Little status indicator dot */}
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-900 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl font-bold text-white tracking-tight uppercase">Səmanın Qoruyucusu</h1>
                <span className="text-[10px] uppercase bg-amber-500/10 text-amber-400 font-mono py-0.5 px-2 rounded-full border border-amber-500/25 font-bold">R.H. 50+</span>
              </div>
              <p className="text-xs text-slate-400">Rövşən Həşimovun Həyat Dastanı & Karikatura Kitabı</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Anniversary flag */}
            <div className="flex flex-col text-right">
              <div className="text-[10px] text-slate-500 font-mono uppercase">DOĞUM GÜNÜ</div>
              <div className="text-xs font-bold text-amber-400 font-mono">21 İYUN 2026</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Area filled with dynamic slides */}
      <main className="flex-1 py-8 pb-12">
        {scenes.length > 0 && (
          <StoryBook
            scenes={scenes}
            activeIdx={activeSceneIdx}
            setActiveIdx={setActiveSceneIdx}
          />
        )}
      </main>

      {/* Footer information bar */}
      <footer className="border-t border-slate-850 bg-slate-950/80 py-8 text-center text-xs text-slate-400 space-y-4">
        
        {/* Decorative divider badge of standard */}
        <div className="flex items-center justify-center gap-2 max-w-lg mx-auto px-4 text-[10px] text-slate-500 font-mono">
          <div className="flex-1 h-[1px] bg-slate-800" />
          <span>DOĞUM GÜNÜN MÜBARƏK RÖVŞƏN HƏŞİMOV!</span>
          <div className="flex-1 h-[1px] bg-slate-800" />
        </div>

        <p className="max-w-2xl mx-auto px-4 text-[11px] text-slate-400/80 leading-relaxed font-sans">
          Bu tətbiq, dövlətimizin səmasını polad qanadlarla qoruyan, təyyarələrə can verən sevimli atamız və mehriban babamız 
          <strong>Rövşən Həşimova</strong> ithaf olunur. Hər zaman var ol, uca göylərin qoruyucusu!
        </p>

        {/* Action helper bar */}
        <div className="flex justify-center items-center gap-6 text-[10px] font-mono text-slate-500">
          <span>© 2026 Səmanın Qoruyucusu CO.</span>
          <button
            onClick={handleResetApplicationData}
            className="text-amber-500 hover:underline hover:text-amber-400 bg-transparent border-0 cursor-pointer"
          >
            Sıfırla & Yenidən Başla
          </button>
        </div>

      </footer>

    </div>
  );
}
