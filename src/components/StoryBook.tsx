import React, { useState, useEffect, useRef } from "react";
import { Scene } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Volume2, Sparkles, VolumeX, Download, Heart } from "lucide-react";

interface FamilyWish {
  id: string;
  sender: string;
  relation: string;
  avatar: string;
  text: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

const FAMILY_WISHES: FamilyWish[] = [
  {
    id: "sabina",
    sender: "Səbinə",
    relation: "Atamın Həyat Yoldaşı (Ana) 💍",
    avatar: "❤️",
    text: "Ömrümün ən böyük qəhrəmanı, ad günün mübarək! Səninlə bu gözəl ömrü paylaşmaq, mehriban ailəmizin təməlini qoymaq mənim həyatımın ən böyük xoşbəxtliyidir. Polad qanadlarınla bizi hər zaman qorudun. Həmişə başımızın tacı ol, səni çox sevirəm! ❤️",
    bgColor: "bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]",
    borderColor: "border-[#fca5a5]",
    textColor: "text-[#7f1d1d]"
  },
  {
    id: "rizvan",
    sender: "Rizvan",
    relation: "Mən (Oğul) ✍️",
    avatar: "✈️",
    text: "Canım atam, doğum günün mübarək! Sən hər zaman səmaları titrədən polad qartallarla bərabər, bizim də həyatımızda möhtəşəm bir qəhrəmanlıq dastanı yaratdın. Bizə qazandırdığın hər bir insani keyfiyyət üçün sənə minnətdaram. Sənin izinlə fəxrlə addımlayırıq! 🌟🖋️",
    bgColor: "bg-[#ccfbf1] text-[#0f766e] hover:bg-[#99f6e4]",
    borderColor: "border-[#5eead4]",
    textColor: "text-[#115e59]"
  },
  {
    id: "sara",
    sender: "Sara",
    relation: "Gəlin (Ruslanın Yoldaşı) 🎀",
    avatar: "🌸",
    text: "Gözəl atamız, ad gününüz mübarək! Sizin bu ailəyə bəxş etdiyiniz mehribanlıq, hər zaman isti və qayğıkeş qucaq bizim ən böyük sərvətimizdir. Allah sizə uzun ömür, tükənməz cansağlığı versin! Yaxşı ki varsınız! 🎀✨",
    bgColor: "bg-[#fce7f3] text-[#9d174d] hover:bg-[#fbcfe8]",
    borderColor: "border-[#f9a8d4]",
    textColor: "text-[#831843]"
  },
  {
    id: "selin",
    sender: "Selin",
    relation: "Böyük Nəvə (Ruslanın Qızı) 👧",
    avatar: "🍭",
    text: "Canım dədəm! Ad günün mübarək! Sənin bizə gətirdiyin şirniyyatlar, o şirin söhbətlərin dünyadakı ən sevdiyim şeydir. Səni dünyalar qədər çox sevirəm, sən çox yaraşıqlı dədəsən! 🍭💖",
    bgColor: "bg-[#e0f2fe] text-[#075985] hover:bg-[#bae6fd]",
    borderColor: "border-[#7dd3fc]",
    textColor: "text-[#0c4a6e]"
  },
  {
    id: "sabina_neve",
    sender: "Sabina",
    relation: "Ən Kiçik Nəvə (Ruslanın Qızı) 👶",
    avatar: "🎈",
    text: "Mənim uca, ucadan da uca boylu dədəm! Ad günün mübarək olsun! Sənin saqqalını sığallamaq, sənin qucağında oynamaq ən böyük xoşbəxtliyimdir. Səni çoxlu-çoxlu öpürəm! 🎈🍼🧸",
    bgColor: "bg-[#ede9fe] text-[#5b21b6] hover:bg-[#ddd6fe]",
    borderColor: "border-[#c4b5fd]",
    textColor: "text-[#4c1d95]"
  },
  {
    id: "ruslan",
    sender: "Ruslan",
    relation: "Qardaşım (Oğul) ⚙️",
    avatar: "🛠️",
    text: "Mənim mühəndis, qəhrəman atam! Sən hər addımda bizə imkansızın sadəcə bir söz olduğunu isbat elədin. Bizi dürüst, əzmkar rəhbər kimi böyütdün. Sənin uca adını və sənət yolunu daşımaq mənim üçün ən böyük fəxrdir. Ad günün mübarək, canım atam! ⚙️✈️",
    bgColor: "bg-[#fef3c7] text-[#92400e] hover:bg-[#fde68a]",
    borderColor: "border-[#fcd34d]",
    textColor: "text-[#78350f]"
  },
  {
    id: "celale",
    sender: "Cəlalə",
    relation: "Yoldaşım (Gəlin) 🌸",
    avatar: "💻",
    text: "Həyatı layihə-layihə ilhamla quran, hər detala zərgər dəqiqliyilə yanaşan dəyərli atamız! Sizin fədakarlığınız və bitib-tükənməyən iş eşqiniz hər birimiz üçün ən böyük motivasiyadır. Doğum gününüz mübarək, yaradıcı gücünüz və sağlamlığınız hər zaman zirvədə olsun! 💻📐✨",
    bgColor: "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]",
    borderColor: "border-[#86efac]",
    textColor: "text-[#14532d]"
  },
  {
    id: "ursan",
    sender: "Urşan",
    relation: "Oğlum (Ortancıl Nəvə) 🧒",
    avatar: "🧸",
    text: "Mənim sevimli şahanə dədəm! Ad günün mübarək! Sənin qatarlar, təyyarələr haqqında hekayələrinə qulaq asmaq mənim ən böyük əyləncəmdir. Tezliklə mən də sənin kimi güclü mühəndis olub fəzalarda uçacam! Səni çox sevirəm! 🧸🚀",
    bgColor: "bg-[#ffedd5] text-[#9a3412] hover:bg-[#fed7aa]",
    borderColor: "border-[#fdba74]",
    textColor: "text-[#7c2d12]"
  }
];

interface StoryBookProps {
  scenes: Scene[];
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
}

export default function StoryBook({ scenes, activeIdx, setActiveIdx }: StoryBookProps) {
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [activeAltIdx, setActiveAltIdx] = useState<number>(0);
  const [selectedWishId, setSelectedWishId] = useState<string>("sabina");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingAudioUrl, setPlayingAudioUrl] = useState<string | null>(null);

  const activeScene = scenes[activeIdx];
  const selectedWish = FAMILY_WISHES.find(w => w.id === selectedWishId);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlayingSpeech(false);
    setPlayingAudioUrl(null);
  };

  const playVoice = (type: 'scene' | 'wish', id: number | string, altIdx: number = 0) => {
    let url = "";
    if (type === 'scene') {
      if (id === 1) url = "/audio/scene_0.mp3";
      else if (id === 2) {
        url = altIdx === 0 ? "/audio/scene_2.mp3" : "/audio/scene_1.mp3";
      } else if (id === 3) {
        url = altIdx === 0 ? "/audio/scene_4.mp3" : "/audio/scene_3.mp3";
      } else if (id === 4) url = "/audio/scene_5.mp3";
      else if (id === 5) {
        url = altIdx === 0 ? "/audio/scene_6.mp3" : "/audio/scene_7.mp3";
      } else if (id === 6) url = "/audio/scene_8.mp3";
    } else if (type === 'wish') {
      const wishMap: Record<string, string> = {
        sabina: "/audio/wish_0.mp3",
        rizvan: "/audio/wish_1.mp3",
        celale: "/audio/wish_2.mp3",
        ursan: "/audio/wish_3.mp3",
        ruslan: "/audio/wish_4.mp3",
        sara: "/audio/wish_5.mp3",
        selin: "/audio/wish_6.mp3",
        sabina_neve: "/audio/wish_7.mp3",
      };
      url = wishMap[id as string] || "";
    }

    if (!url) return;

    if (isPlayingSpeech && playingAudioUrl === url) {
      stopAudio();
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }

    const audio = new Audio(url);
    audioRef.current = audio;
    audio.onended = () => {
      setIsPlayingSpeech(false);
      setPlayingAudioUrl(null);
      audioRef.current = null;
    };
    audio.onerror = () => {
      setIsPlayingSpeech(false);
      setPlayingAudioUrl(null);
      audioRef.current = null;
    };

    setPlayingAudioUrl(url);
    setIsPlayingSpeech(true);
    audio.play().catch(e => {
      console.error("Audio play failed:", e);
      setIsPlayingSpeech(false);
      setPlayingAudioUrl(null);
      audioRef.current = null;
    });
  };

  useEffect(() => {
    setActiveAltIdx(0);
    stopAudio();
  }, [activeIdx]);

  const activeImage = activeScene.customImage 
    ? activeScene.customImage 
    : (activeScene.alternativeImages && activeScene.alternativeImages[activeAltIdx]) 
      ? activeScene.alternativeImages[activeAltIdx] 
      : activeScene.defaultImage;

  const handleNext = () => {
    stopAudio();
    if (activeIdx < scenes.length - 1) {
      setActiveIdx(activeIdx + 1);
    }
  };

  const handlePrev = () => {
    stopAudio();
    if (activeIdx > 0) {
      setActiveIdx(activeIdx - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIdx]);

  // Audio cleanup on component unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Safe download of the active caricature
  const downloadImage = (imgSrc: string, title: string) => {
    const a = document.createElement("a");
    a.href = imgSrc;
    a.download = `Rovsen_Hesimov_${title.replace(/\s+/g, "_")}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div id="story-book-workspace" className="w-full max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Progress timeline */}
      <div className="flex justify-between items-center mb-6 max-w-lg mx-auto sm:px-4">
        {scenes.map((scene, idx) => (
          <button
            key={scene.id}
            onClick={() => { stopAudio(); setActiveIdx(idx); }}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs transition-all relative ${
              idx === activeIdx
                ? "bg-gradient-to-r from-amber-500 to-red-600 text-white shadow-lg scale-110 ring-2 ring-amber-300"
                : idx < activeIdx
                ? "bg-slate-700 text-emerald-400 border border-emerald-500/50"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700/80 border border-slate-700"
            }`}
            title={scene.title}
          >
            {scene.id}
            {idx < scenes.length - 1 && (
              <div
                className={`absolute left-10 w-[calc(100vw/8)] max-w-[50px] h-[2px] -z-10 hidden sm:block ${
                  idx < activeIdx ? "bg-emerald-500" : "bg-slate-700"
                }`}
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Story Container with Paper Book layout */}
      <div className="bg-slate-850 rounded-2xl border-2 border-slate-700/60 overflow-hidden shadow-2xl backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        
        {/* LEFT COLUMN: The Caricature view */}
        <div className="lg:col-span-5 bg-slate-900 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-700/60 relative p-4 group">
          
          <div className="absolute top-3 left-3 bg-slate-800/85 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1.5 text-xs text-amber-400 font-mono font-medium z-10 transition-trans">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            İnteraktiv Karikatura #{activeScene.id}
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-2 mt-4 w-full">
            {activeScene.alternativeImages && activeScene.alternativeImages.length > 1 && !activeScene.customImage ? (
              <div className="flex flex-col gap-5 w-full">
                {activeScene.alternativeImages.map((imgUrl, idx) => {
                  const altAudioUrl = activeScene.id === 2 
                    ? (idx === 0 ? "/audio/scene_2.mp3" : "/audio/scene_1.mp3")
                    : activeScene.id === 3 
                    ? (idx === 0 ? "/audio/scene_4.mp3" : "/audio/scene_3.mp3")
                    : activeScene.id === 5 
                    ? (idx === 0 ? "/audio/scene_6.mp3" : "/audio/scene_7.mp3")
                    : "";
                  const isThisPlaying = isPlayingSpeech && playingAudioUrl === altAudioUrl;

                  return (
                    <div key={idx} className="relative rounded-xl overflow-hidden shadow-lg border border-slate-700/60 w-full aspect-[4/3] bg-slate-950 flex flex-col justify-end group/img">
                      <img
                        src={imgUrl}
                        alt={`${activeScene.title} - ${activeScene.alternativeLabels?.[idx] || idx}`}
                        className="w-full h-full object-cover group-hover/img:scale-102 transition-transform duration-500 absolute inset-0"
                        referrerPolicy="no-referrer"
                      />
                      {/* Dark gradient overlay for label readability */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-3 pt-8 flex items-center justify-between z-10 pointer-events-auto gap-2">
                        <span className="text-xs sm:text-sm font-bold tracking-wide text-amber-400 drop-shadow truncate mr-auto">
                          {activeScene.alternativeLabels?.[idx] || `Variant ${idx + 1}`}
                        </span>

                        {altAudioUrl && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveAltIdx(idx);
                              playVoice('scene', activeScene.id, idx);
                            }}
                            className={`p-1 px-2 text-[10px] sm:text-xs font-bold rounded-lg transition-all flex items-center gap-1 shadow-md cursor-pointer ${
                              isThisPlaying
                                ? "bg-red-600 hover:bg-red-700 text-white"
                                : "bg-amber-500 hover:bg-amber-600 text-slate-950"
                            }`}
                            title="Bu variantın hekayəsini dinlə"
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isThisPlaying ? "animate-pulse" : ""}`} />
                            <span>{isThisPlaying ? "Durdur" : "Dinlə"}</span>
                          </button>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadImage(imgUrl, `${activeScene.title}_${activeScene.alternativeLabels?.[idx] || idx}`);
                          }}
                          className="p-1 px-2 text-[10px] sm:text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-200 border border-slate-700 transition-all flex items-center gap-1 shadow-md cursor-pointer"
                          title="Bu şəkli yüklə"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Yadda Saxla</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeScene.id}-image-${activeAltIdx}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="relative rounded-xl overflow-hidden shadow-lg border border-slate-700/60 w-full aspect-[4/3] bg-slate-950 flex items-center justify-center p-0"
                >
                  <img
                    src={activeImage}
                    alt={activeScene.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Action buttons under image */}
          <div className="flex justify-between items-center gap-2 mt-3 text-xs">
            <button
              onClick={() => downloadImage(activeImage, activeScene.title)}
              className="w-full bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 py-2.5 px-3 rounded-lg border border-slate-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              title="Şəkli Yadda Saxla"
            >
              <Download className="w-4 h-4" />
              <span>Şəkli Yadda Saxla</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: The Storyteller text */}
        <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 bg-slate-800 relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-800 to-slate-900">
          
          <div>
            {/* Header / Chapter */}
            <div className="mb-4">
              <span className="text-xs uppercase tracking-widest text-amber-500 font-mono font-bold block mb-1">
                Fəsil {activeScene.id}
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight leading-tight">
                {activeScene.title}
              </h2>
              {activeScene.subtitle && (
                <p className="text-sm text-slate-400 italic font-medium mt-1">
                  {activeScene.subtitle}
                </p>
              )}
              <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-red-600 rounded-full mt-3" />
            </div>

            {/* Narrator bar */}
            <div className="flex items-center justify-between bg-slate-900/50 rounded-xl p-3 mb-6 border border-slate-700/50">
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-lg ${isPlayingSpeech ? "bg-red-500/15 text-red-400" : "bg-amber-500/15 text-amber-400"}`}>
                  <Volume2 className={`w-4 h-4 ${isPlayingSpeech ? "animate-bounce" : ""}`} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-slate-200">Səsli Nağılçı</p>
                  <p className="text-[10px] text-slate-400">Azərbaycan dilində xoş hekayə sədası</p>
                </div>
              </div>
              
              <button
                onClick={() => playVoice('scene', activeScene.id, activeAltIdx)}
                className={`py-1.5 px-4 rounded-lg font-bold text-xs transition-all flex items-center gap-1 cursor-pointer ${
                  isPlayingSpeech
                    ? "bg-red-600 hover:bg-red-700 text-white shadow"
                    : "bg-amber-500 hover:bg-amber-600 text-slate-950"
                }`}
              >
                {isPlayingSpeech ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" /> Stop
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" /> Oxu
                  </>
                )}
              </button>
            </div>

            {/* Azerbaijani Story Text Area */}
            <div className="prose prose-invert max-w-none text-slate-300 text-base md:text-lg leading-relaxed space-y-4 font-normal tracking-wide text-justify">
              {activeScene.text.split("\n\n").map((para, pIdx) => (
                <p key={pIdx} className="relative">
                  {/* Styled first letter drop cap on the very first scene paragraph */}
                  {pIdx === 0 && activeIdx === 0 ? (
                    <>
                      <span className="float-left text-5xl font-sans font-black text-amber-500 mr-2.5 mt-1 leading-4">
                        {para[0]}
                      </span>
                      {para.slice(1)}
                    </>
                  ) : (
                    para
                  )}
                </p>
              ))}
            </div>

            {/* Interactive Family wishes board for Scene 6 */}
            {activeScene.id === 6 && (
              <div className="mt-10 border-t border-slate-700/60 pt-8 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-full bg-amber-500/10 text-amber-500">
                    <Heart className="w-5 h-5 fill-amber-500 animate-pulse" />
                  </div>
                  <h3 className="text-lg font-sans font-extrabold text-white">
                    Ailəmizdən Səmimi Təbrik Lövhəsi (Stikerlər) 📌
                  </h3>
                </div>
                
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Sevimli atamız Rövşən Həşimov üçün hər bir ailə üzvünün özəl rəngli təbrik stikeri var. 
                  Stikerlərin üzərinə klikləyərək onların ürək sözlərini və səsləndirilməsini dinləyin:
                </p>

                {/* Simulated Cork Bulletin board with stickers */}
                <div className="bg-slate-950/80 border-2 border-slate-800 rounded-2xl p-5 md:p-6 shadow-inner relative overflow-hidden bg-[radial-gradient(#334155_1.5px,transparent_1.5px)] [background-size:24px_24px] min-h-[300px]">
                  {/* Decorative background grain/wood borders */}
                  <div className="absolute inset-0 border border-amber-600/10 pointer-events-none rounded-xl"></div>
                  
                  {/* Display 8 stickers on the board */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-2">
                    {FAMILY_WISHES.map((wish, idx) => {
                      const isSelected = selectedWishId === wish.id;
                      // Tilted rotate effect based on index to look organic
                      const rotateDeg = (idx % 2 === 0 ? 1.5 : -1.5) * (idx % 3 === 0 ? 0.8 : 1.2);
                      
                      return (
                        <button
                          key={wish.id}
                          onClick={() => {
                            setSelectedWishId(wish.id);
                          }}
                          style={{
                            transform: isSelected
                              ? "scale(1.05) rotate(0deg)"
                              : `scale(1) rotate(${rotateDeg}deg)`
                          }}
                          className={`p-3 pt-5 pb-3 rounded-lg transition-all relative select-none shadow-md flex flex-col justify-center items-center border ${
                            isSelected
                              ? `${wish.bgColor} ${wish.borderColor} ring-2 ring-amber-500/80 z-20 shadow-xl`
                              : `${wish.bgColor} ${wish.borderColor} opacity-85 hover:opacity-100 hover:scale-[1.03] z-10`
                          }`}
                        >
                          {/* Cute 3D Pushpin */}
                          <div className={`absolute -top-1 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.5)] border z-25 transition-all flex items-center justify-center ${
                            isSelected 
                              ? "bg-red-500 border-red-600 scale-110" 
                              : "bg-amber-500 border-amber-600"
                          }`}>
                            <div className="w-1 h-1 bg-white/70 rounded-full absolute top-0.5 left-0.5"></div>
                          </div>

                          {/* Member info header */}
                          <div className="flex flex-col items-center gap-1 w-full">
                            <span className="text-xl sm:text-2xl leading-none">{wish.avatar}</span>
                            <p className="text-xs sm:text-sm font-extrabold tracking-wide truncate w-full text-center">
                              {wish.sender}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Opened letter card box for the active sticker */}
                  <AnimatePresence mode="wait">
                    {selectedWish && (
                      <motion.div
                        key={selectedWish.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className={`p-5 md:p-6 rounded-xl border ${selectedWish.bgColor} ${selectedWish.borderColor} mt-6 relative overflow-hidden shadow-2xl z-30`}
                      >
                        {/* Shadow accent */}
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-amber-500 to-red-600 opacity-60"></div>
                        
                        <div className="flex items-center justify-between mb-4 border-b border-black/10 pb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="text-2xl">{selectedWish.avatar}</span>
                            <div>
                              <h4 className="text-sm md:text-base font-extrabold">
                                {selectedWish.sender}
                              </h4>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              playVoice('wish', selectedWish.id);
                            }}
                            className={`text-xs font-bold p-1.5 px-3 rounded-lg border border-black/10 transition-all flex items-center gap-1 shadow-sm shrink-0 active:scale-95 cursor-pointer ${
                              isPlayingSpeech && playingAudioUrl === (selectedWish.id === "sabina" ? "/audio/wish_0.mp3" : selectedWish.id === "rizvan" ? "/audio/wish_1.mp3" : selectedWish.id === "celale" ? "/audio/wish_2.mp3" : selectedWish.id === "ursan" ? "/audio/wish_3.mp3" : selectedWish.id === "ruslan" ? "/audio/wish_4.mp3" : selectedWish.id === "sara" ? "/audio/wish_5.mp3" : selectedWish.id === "selin" ? "/audio/wish_6.mp3" : selectedWish.id === "sabina_neve" ? "/audio/wish_7.mp3" : "")
                                ? "bg-red-600 hover:bg-red-700 text-white"
                                : "bg-white/50 hover:bg-white/80 text-[#991b1b]"
                            }`}
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isPlayingSpeech && playingAudioUrl === (selectedWish.id === "sabina" ? "/audio/wish_0.mp3" : selectedWish.id === "rizvan" ? "/audio/wish_1.mp3" : selectedWish.id === "celale" ? "/audio/wish_2.mp3" : selectedWish.id === "ursan" ? "/audio/wish_3.mp3" : selectedWish.id === "ruslan" ? "/audio/wish_4.mp3" : selectedWish.id === "sara" ? "/audio/wish_5.mp3" : selectedWish.id === "selin" ? "/audio/wish_6.mp3" : selectedWish.id === "sabina_neve" ? "/audio/wish_7.mp3" : "") ? "animate-pulse" : "animate-bounce"}`} />
                            <span className="font-bold">
                              {isPlayingSpeech && playingAudioUrl === (selectedWish.id === "sabina" ? "/audio/wish_0.mp3" : selectedWish.id === "rizvan" ? "/audio/wish_1.mp3" : selectedWish.id === "celale" ? "/audio/wish_2.mp3" : selectedWish.id === "ursan" ? "/audio/wish_3.mp3" : selectedWish.id === "ruslan" ? "/audio/wish_4.mp3" : selectedWish.id === "sara" ? "/audio/wish_5.mp3" : selectedWish.id === "selin" ? "/audio/wish_6.mp3" : selectedWish.id === "sabina_neve" ? "/audio/wish_7.mp3" : "") ? "Durdur" : "Məktubu Dinlə"}
                            </span>
                          </button>
                        </div>

                        <p className="text-slate-950 font-sans italic text-sm sm:text-base leading-relaxed pl-3 border-l-2 border-black/20 whitespace-pre-line drop-shadow-sm font-medium">
                          "{selectedWish.text}"
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* Navigation drawer inside */}
          <div className="border-t border-slate-700/60 pt-6 mt-8 flex justify-between items-center gap-4">
            <button
              onClick={handlePrev}
              disabled={activeIdx === 0}
              className={`flex items-center gap-2 py-2 px-4 rounded-xl border font-bold text-sm transition-all ${
                activeIdx === 0
                  ? "border-slate-700 text-slate-600 cursor-not-allowed"
                  : "border-slate-600 text-slate-200 hover:bg-slate-700/70 hover:text-white"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Geri
            </button>

            <span className="text-xs font-mono font-bold text-slate-400">
              Səhifə {activeScene.id} / {scenes.length}
            </span>

            <button
              onClick={handleNext}
              disabled={activeIdx === scenes.length - 1}
              className={`flex items-center gap-2 py-2 px-5 rounded-xl border bg-gradient-to-r font-bold text-sm transition-all ${
                activeIdx === scenes.length - 1
                  ? "border-slate-700 text-slate-600 cursor-not-allowed bg-transparent"
                  : "from-amber-500 to-red-600 border-transparent text-slate-950 hover:from-amber-400 hover:to-red-500 shadow-md hover:scale-[1.02]"
              }`}
            >
              Növbəti
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Slide Navigation hint */}
      <p className="text-center text-xs text-slate-500 mt-4 font-mono">
        Klaviatura oxları (<kbd className="bg-slate-800 text-slate-400 px-1 py-0.5 rounded border border-slate-700">←</kbd> və <kbd className="bg-slate-800 text-slate-400 px-1 py-0.5 rounded border border-slate-700">→</kbd>) ilə səhifələri tez çevirə bilərsiniz.
      </p>

    </div>
  );
}
