import React, { useState, useEffect } from "react";
import { Award, Mail, Calendar, Sparkles, Send, Trash2, ShieldAlert, BadgeCheck } from "lucide-react";

interface Wish {
  id: string;
  sender: string;
  role: string;
  text: string;
  date: string;
  color: string;
}

const DEFAULT_WISHES: Wish[] = [
  {
    id: "wish_1",
    sender: "Ruslan",
    role: "Oğlu",
    text: "Canım atam, doğum günün mübarək! Sən bizim səmada parlayan ən böyük ulduzumuzsan, hər zaman səndən ilham alırıq və səni səmimi qəlbdən çox sevirik! Polad qanadların heç vaxt yorulmasın!",
    date: "2026-06-21",
    color: "from-amber-500/10 to-amber-600/15 border-amber-500/30"
  },
  {
    id: "wish_2",
    sender: "Rizvan",
    role: "Oğlu",
    text: "Əziz atam, sən bizə imkansız sözünü lüğətdən silməyi öyrətdin. Həyatımızın hər anında göstərdiyin dözüm və sarsılmaz sevgi üçün çox sağ ol. Nəvələrinlə birgə uzun, sağlam ömür diləyirik!",
    date: "2026-06-21",
    color: "from-blue-500/10 to-indigo-600/15 border-indigo-500/30"
  },
  {
    id: "wish_3",
    sender: "Selin",
    role: "Nəvəsi",
    text: "Canım dədəmiz! Dünyanın ən möhtəşəm helikopter bələdçisi! Sənin nağılların bizim ən sevimli sığınağımızdır. Səni qucaqlayıb öpürük! Ad günün mübarək!",
    date: "2026-06-21",
    color: "from-pink-500/10 to-rose-600/15 border-pink-500/30"
  }
];

export default function GuestbookWishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [senderName, setSenderName] = useState("");
  const [senderRole, setSenderRole] = useState("Oğul");
  const [wishText, setWishText] = useState("");
  const [noteColor, setNoteColor] = useState("amber");
  
  // Stamp State
  const [isStamped, setIsStamped] = useState(false);
  const [isStamping, setIsStamping] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("rovsen_birthday_wishes");
    if (saved) {
      try {
        setWishes(JSON.parse(saved));
      } catch (e) {
        setWishes(DEFAULT_WISHES);
      }
    } else {
      setWishes(DEFAULT_WISHES);
      localStorage.setItem("rovsen_birthday_wishes", JSON.stringify(DEFAULT_WISHES));
    }

    const stampState = localStorage.getItem("rovsen_legend_stamped");
    if (stampState === "true") {
      setIsStamped(true);
    }
  }, []);

  const saveWishesToStorage = (updatedList: Wish[]) => {
    setWishes(updatedList);
    localStorage.setItem("rovsen_birthday_wishes", JSON.stringify(updatedList));
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !wishText.trim()) return;

    let colorClass = "from-amber-500/10 to-amber-600/15 border-amber-500/30";
    if (noteColor === "blue") colorClass = "from-blue-500/10 to-cyan-600/15 border-blue-500/30";
    if (noteColor === "pink") colorClass = "from-pink-500/10 to-rose-600/15 border-pink-500/30";
    if (noteColor === "green") colorClass = "from-emerald-500/10 to-emerald-600/15 border-emerald-500/30";

    const newWish: Wish = {
      id: "wish_" + Date.now(),
      sender: senderName,
      role: senderRole,
      text: wishText,
      date: new Date().toISOString().split("T")[0],
      color: colorClass
    };

    const updated = [newWish, ...wishes];
    saveWishesToStorage(updated);
    
    // reset form
    setSenderName("");
    setWishText("");
  };

  const handleDeleteWish = (id: string) => {
    const updated = wishes.filter((w) => w.id !== id);
    saveWishesToStorage(updated);
  };

  const triggerStampSeal = () => {
    if (isStamping || isStamped) return;
    
    setIsStamping(true);
    
    // Play sound synth via Web Audio API for a beautiful tactile mechanical thump!
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      // Thump effect - oscillator pitch decay
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.4);
      
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } catch (e) {
      console.log("Audio API not supported in iframe sandbox style. Skipping.");
    }

    setTimeout(() => {
      setIsStamping(false);
      setIsStamped(true);
      localStorage.setItem("rovsen_legend_stamped", "true");
    }, 1200);
  };

  const handleResetStamp = () => {
    setIsStamped(false);
    localStorage.removeItem("rovsen_legend_stamped");
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-0 space-y-12">
      
      {/* 1. SECTION: ROVSEN'S LEGENDARY SEAL PARCHMENT */}
      <div id="legendary-seal-parchment" className="bg-slate-900 rounded-3xl border-2 border-amber-500/40 p-6 md:p-10 relative overflow-hidden shadow-2xl">
        
        {/* Subtle geometric lines */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono bg-amber-500/10 text-amber-400 py-1 px-3 border border-amber-500/20 rounded-full font-bold uppercase tracking-wider mb-4 inline-block">
            SƏMANI SƏSLƏYƏN RƏSMİ MÖHÜR
          </span>
          <h2 className="text-2xl sm:text-3.5xl font-sans font-bold text-white mb-3">
            Əfsanəni Təsdiq Edən Sarı-Qırmızı Qanad Möhürü
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed mb-8">
            Hekayəmizdə deyildiyi kimi, bu dastan yalnız bir möhürlə bitir — Rövşən Həşimovun sarı-qırmızı polad qanad möhürü ilə! 
            Bu ad günündə atamızın böyük zəhmini, aviasiyaya sevdalı qəlbini rəsmi təsdiq edib möhürü vuraq!
          </p>
        </div>

        {/* The interactive Certificate box */}
        <div className="max-w-xl mx-auto bg-slate-850 rounded-2xl border border-slate-700/60 p-6 relative flex flex-col items-center">
          
          {/* Certificate header */}
          <div className="w-full text-center border-b border-slate-750 pb-5 mb-6">
            <h4 className="text-sm font-mono font-bold tracking-widest text-amber-500 uppercase">AVIASİYA VƏ SƏMA FƏXRİ DEKRETI</h4>
            <p className="text-[10px] text-slate-400 mt-1 uppercase">DÖVLƏTİN POLAD QUŞLARINA SEVGİYLƏ NƏFƏS VERƏN GUARD</p>
          </div>

          <div className="text-center space-y-4 mb-8">
            <h3 className="text-2xl font-serif text-amber-200 font-extrabold italic select-none">
              Rövşən Həşimov
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-md mx-auto">
              Səmanın qanadlarına can verən böyük mühəndis, ailəsinin əbədi qəhrəmanı və öz kiçik ulduzlarını böyük təyyarə poliqonuna mindirib onlara səmanın sehrini öyrədən əvəzsiz ATA!
            </p>
            <div className="flex justify-center items-center gap-4 text-[11px] font-mono text-slate-400 pt-2">
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> 21 İyun 2026</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
              <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5" /> Status: Təqaüdsüz Əfsanə</span>
            </div>
          </div>

          {/* Interactive Stamp Position */}
          <div className="relative py-4 w-full flex flex-col items-center justify-center">
            
            {/* STAMPING IN PROGRESS */}
            {isStamping && (
              <div className="absolute z-30 animate-ping">
                <div className="w-24 h-24 rounded-full border-4 border-red-500 flex items-center justify-center bg-red-650 text-white font-mono font-black uppercase text-xs">
                  MÖHÜRLƏNİR!
                </div>
              </div>
            )}

            {/* REGISTERED STAMP EFFECT */}
            {isStamped ? (
              <div className="animate-scale-in text-center flex flex-col items-center relative z-20">
                {/* The Seal image itself styled with yellow-red stripe and steel wings */}
                <div className="w-28 h-28 rounded-full border-4 border-dashed border-red-600 flex flex-col justify-center items-center bg-red-500/10 text-red-500 p-2 relative shadow-lg transform rotate-[-4deg] select-none">
                  {/* Stripes inside */}
                  <div className="absolute inset-0 rounded-full border border-amber-400 border-opacity-45 m-1 pointer-events-none" />
                  <div className="w-20 h-1 bg-amber-400 absolute rotate-[-20deg] py-0.5" />
                  <div className="w-20 h-1 bg-red-600 absolute rotate-[-20deg] mt-4" />
                  
                  <span className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase">MÖHÜR</span>
                  <span className="text-xs font-serif font-black uppercase text-white my-1 bg-slate-900 border border-amber-500 px-1 py-0.5 rounded shadow z-10">RÖVŞƏN</span>
                  <span className="text-[9px] font-mono font-medium tracking-tight text-white/90">HƏŞİMOV</span>
                  <p className="text-[7px] text-amber-500 font-bold tracking-widest uppercase mt-1">SUPER HERO</p>
                </div>
                
                <span className="text-xs text-emerald-400 font-bold block mt-3 flex items-center gap-1">
                  <BadgeCheck className="w-4 h-4" /> Möhür vuruldu! Əbədi təsdiqləndi!
                </span>

                <button
                  onClick={handleResetStamp}
                  className="text-slate-500 hover:text-slate-400 text-[10px] font-mono underline mt-2 block"
                >
                  Möhürü təmizlə və yenidən vur
                </button>
              </div>
            ) : (
              /* BUTTON TO TRIGGER MECHANICAL STAMP */
              <button
                onClick={triggerStampSeal}
                className="group relative bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 p-6 rounded-full w-24 h-24 flex flex-col items-center justify-center text-slate-950 font-black text-xs shadow-xl filter hover:brightness-105 hover:scale-105 active:scale-95 transition-all outline-none border-2 border-slate-950/80 z-10 cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full bg-amber-450 animate-pulse opacity-15" />
                <Award className="w-7 h-7 text-slate-950 mb-1 group-hover:rotate-12 transition-transform" />
                <span>MÖHÜR</span>
                <span className="text-[9px] font-bold">VUR</span>
              </button>
            )}

          </div>

        </div>

      </div>

      {/* 2. SECTION: DIGITAL GUESTBOOK WISH CARDS */}
      <div id="wishes-guestbook" className="bg-slate-850 rounded-2xl border border-slate-700/60 p-6 md:p-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-750 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
              <Mail className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Təbrik Məktubları və Arzu lövhəsi</h3>
              <p className="text-xs text-slate-400">Ailə üzvlərindən ürək sözləri və sevincli xatirələr</p>
            </div>
          </div>
          
          <div className="text-xs font-mono text-slate-400 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-750">
            Cəmi məktub: <span className="text-amber-500 font-bold">{wishes.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form to leave a wish */}
          <form onSubmit={handleAddWish} className="lg:col-span-5 bg-slate-900 border border-slate-750 rounded-xl p-5 space-y-4 h-fit">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5 text-amber-400">
              <Sparkles className="w-4 h-4" /> Sən Də Ürək Sözlərini Yaz
            </h4>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">Şəxsi Adın (Kimliyiniz)</label>
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Məs: Qardaşın Məmməd, Gəlin Lamiyə, Balaca Ömər"
                className="w-full bg-slate-800 text-slate-200 text-xs py-2 px-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder-slate-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">Ailədəki Rolun</label>
                <select
                  value={senderRole}
                  onChange={(e) => setSenderRole(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-xs py-2 px-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
                >
                  <option value="Oğul">Böyük Oğul</option>
                  <option value="Qardaş">Kiçik Oğul (Qardaş)</option>
                  <option value="Gəlin">Ailənin Gəlini</option>
                  <option value="Həyat Yoldaşı">Ömür Gün Yoldaşı</option>
                  <option value="Nəvə">Sevgi Dolu Nəvə</option>
                  <option value="Qohum">Ailə Dostu / Səma Sevdalısı</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5 font-bold text-slate-300">Rəng Teması</label>
                <div className="flex items-center gap-2 mt-1.5">
                  {["amber", "blue", "pink", "green"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNoteColor(c)}
                      className={`w-5 h-5 rounded-full border border-slate-900 relative ${
                        c === "amber" ? "bg-amber-500" : c === "blue" ? "bg-blue-500" : c === "pink" ? "bg-pink-500" : "bg-emerald-500"
                      }`}
                    >
                      {noteColor === c && (
                        <span className="absolute inset-1.5 rounded-full bg-white scale-75" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">Arzun və Təbrik Məktubun</label>
              <textarea
                required
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Məs: 'Atacan, varlığın bizim üçün böyük şansdır. Hər zaman canın sağ, qəlbin səmalar qədər fərah olsun...'"
                rows={4}
                className="w-full bg-slate-800 text-slate-200 text-xs py-2 px-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder-slate-500 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black rounded-lg text-xs flex items-center justify-center gap-1.5 shadow transition-all hover:scale-101 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Məktubu Göndər
            </button>
          </form>

          {/* Cards Display board */}
          <div className="lg:col-span-7 space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {wishes.length === 0 ? (
              <div className="text-center p-8 text-slate-500 border border-dashed border-slate-700 rounded-xl">
                Hələ heç bir təbrik məktubu yazılmayıb. Sol tərəfdən ilk ürək sözünü sən göndər!
              </div>
            ) : (
              wishes.map((wish) => (
                <div
                  key={wish.id}
                  className={`bg-gradient-to-br rounded-xl p-5 border text-left shadow-sm relative group flex flex-col justify-between transition-transform duration-300 ${wish.color}`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <div className="text-xs">
                        <span className="font-bold text-white mr-1.5">{wish.sender}</span>
                      </div>
                      
                      {/* Delete button only shown on hover */}
                      <button
                        onClick={() => handleDeleteWish(wish.id)}
                        className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-slate-800/40"
                        title="Məktubu sil"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-wrap">
                      "{wish.text}"
                    </p>
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 mt-4 text-right">
                    Tarix: {wish.date}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
