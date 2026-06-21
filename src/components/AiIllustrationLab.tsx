import React, { useState, useEffect } from "react";
import { Scene } from "../types";
import { Sparkles, Wand2, RefreshCw, Eye, ArrowRight, HelpCircle, HardDrive, Cpu, AlertTriangle, Check, Layers } from "lucide-react";

interface AiIllustrationLabProps {
  scenes: Scene[];
  activeSceneId: number;
  onUpdateImage: (sceneId: number, base64Url: string) => void;
  onClose?: () => void;
}

const TEMPLATE_STYLES = [
  { id: "pixar", name: "Pixar Karikatura", promptAddition: "warm heartwarming color, soft Pixar style caricature, bright big expressive eyes, 3d render, rich texture" },
  { id: "watercolor", name: "Sulu Boya Nağıl", promptAddition: "dreamy whimsical watercolor painting storybook style, soft edges, pastel colors, vintage paper background" },
  { id: "sketch", name: "Karandaş Eskizi", promptAddition: "hand-drawn pencil sketch caricature, fine crosshatch lines, black and white artistic shading, elegant sketch lines" },
  { id: "cyber_aviation", name: "Gələcəyin Aviasiyası", promptAddition: "glowing neon lines, futuristic aviation tech, cobalt blue and gold cybernetic accents, octane render, cosmic twilight" },
];

export default function AiIllustrationLab({ scenes, activeSceneId, onUpdateImage, onClose }: AiIllustrationLabProps) {
  const [selectedSceneId, setSelectedSceneId] = useState(activeSceneId);
  const [editPrompt, setEditPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("pixar");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");
  const [successResultBlob, setSuccessResultBlob] = useState("");
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState("gemini-2.5-flash-image");

  const targetScene = scenes.find((s) => s.id === selectedSceneId) || scenes[0];

  // Auto-fill prompt suggestion based on style selection
  useEffect(() => {
    setSelectedSceneId(activeSceneId);
  }, [activeSceneId]);

  // Simulate Aerospace / Tech loading logs
  useEffect(() => {
    if (!isGenerating) return;

    const phrases = [
      "Təyyarə mühərriki qızdırılır... ✈️",
      "Hangar qapısı açılır və işıq tənzimlənir...",
      "Təsvir sxemləri Səma Mühəndisinə ötürülür...",
      "Polad qanadların rəng palitrası xüsusiləşdirilir...",
      "Rövşənin sehrbazlıq formulu emal olunur...",
      "Son detallar metal gövdəyə hopdurulur... ✨",
      "İllüstrasiya sınaq uçuşuna hazırlanır..."
    ];

    let currentStep = 0;
    setGenerationLogs([phrases[0]]);

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < phrases.length) {
        setGenerationLogs((prev) => [...prev, phrases[currentStep]]);
      }
    }, 2800);

    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!editPrompt.trim()) {
      setGenerateError("Zəhmət olmasa təyyarə mühəndisimiz üçün bir arzu və ya təsvir mətni daxil edin.");
      return;
    }

    setIsGenerating(true);
    setGenerateError("");
    setSuccessResultBlob("");

    // Build compound prompt based on style integration
    const styleObj = TEMPLATE_STYLES.find((s) => s.id === selectedStyle);
    const compoundPrompt = `${editPrompt}. ${styleObj ? styleObj.promptAddition : ""}`;

    try {
      console.log(`Sending design prompt to Express API...`, compoundPrompt);
      
      // We pass the scene's current active image (base64 or import file) so Gemini edit model can modify it!
      let base64Payload = "";
      const sourceImage = targetScene.customImage || targetScene.defaultImage;
      
      // If the image is locally imported (a string path/url), we cannot fetch it directly as base64 easily without CORS
      // but if it is already generated inside the app, or if we send it as guidance. We'll try fetching it if it starts with data:
      if (sourceImage.startsWith("data:")) {
        base64Payload = sourceImage.split(",")[1];
      }

      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: compoundPrompt,
          base64Image: base64Payload || undefined,
          mimeType: base64Payload ? "image/png" : undefined,
          model: selectedModel,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Rəsm hazırlanmasında naməlum xəta baş verdi.");
      }

      setSuccessResultBlob(data.imageUrl);
      setGenerationLogs((prev) => [...prev, "Uçuş uğurla tamamlandı! İllüstrasiya hazırdır! 🎉 ✅"]);
    } catch (err: any) {
      console.error(err);
      setGenerateError(err.message || "İllüstrasiyanı dəyişən zaman xəta. Keçid xətası ola bilər.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyToBook = () => {
    if (successResultBlob) {
      onUpdateImage(selectedSceneId, successResultBlob);
      if (onClose) onClose();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-0">
      
      <div className="bg-slate-850 rounded-2xl border-2 border-slate-700 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
        
        {/* Left config side */}
        <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-slate-700/60 flex flex-col justify-between bg-slate-900/60">
          <div>
            <div className="flex items-center gap-2 mb-6 text-amber-400">
              <div className="p-1.5 bg-amber-500/15 rounded-lg border border-amber-500/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-sans uppercase tracking-tight">AI İllüstrasiya Laboratoriyası</h3>
            </div>

            {/* Scene Selector */}
            <div className="mb-4">
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">1. Hansı Səhifəni Yeniləyirik?</label>
              <select
                value={selectedSceneId}
                onChange={(e) => {
                  setSelectedSceneId(Number(e.target.value));
                  setSuccessResultBlob("");
                  setGenerateError("");
                }}
                className="w-full bg-slate-800 text-slate-200 text-sm font-medium py-2.5 px-3 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              >
                {scenes.map((scene) => (
                  <option key={scene.id} value={scene.id}>
                    Fəsil {scene.id}: {scene.title.split(".")[1] || scene.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Textarea Prompt */}
            <div className="mb-4">
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2 flex justify-between">
                <span>2. Süni İntellekt Təsviri (Azerbaijani / English)</span>
                <span className="text-[10px] text-amber-500 lowercase">(Təyyarə, rənglər, hisslər...)</span>
              </label>
              <textarea
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="Məs: 'Ata helikopteri uşaqlara göstərərkən fəxrlə gülümsəyir, mavi asiman doludur, əlavə qırıcı təyyarələr göydə uçur'"
                rows={5}
                className="w-full bg-slate-800 text-slate-200 text-sm py-2.5 px-3 rounded-xl border border-slate-705 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all placeholder-slate-500 leading-relaxed"
              />
              {/* Prompt helper suggestions */}
              <button
                onClick={() => setEditPrompt(`Show aircraft engineer Rövşən Hashimov in his hangar with glasses, holding airplane parts, smiling with steel wings behind him, ultra highly detailed caricature style`)}
                className="text-[11px] text-amber-400 hover:underline mt-1 block font-mono"
              >
                💡 Mühəndis üçün hazır ingiliscə prompt doldur
              </button>
            </div>

            {/* Model switch */}
            <div className="mb-4">
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-1.5">Süni İntellekt Modeli</label>
              <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 gap-1">
                <button
                  type="button"
                  onClick={() => setSelectedModel("gemini-2.5-flash-image")}
                  className={`flex-1 text-center py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedModel === "gemini-2.5-flash-image"
                      ? "bg-amber-500 text-slate-950 shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Gemini 2.5 Image
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedModel("gemini-3.1-flash-image")}
                  className={`flex-1 text-center py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedModel === "gemini-3.1-flash-image"
                      ? "bg-amber-500 text-slate-950 shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  title="Requires paid quota - high resolution 1K"
                >
                  Gemini 3.1 💎
                </button>
              </div>
            </div>

            {/* Template select - Custom layout */}
            <div className="mb-4">
              <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">3. İllüstrasiya Üslub Preseti</label>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATE_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`py-2 px-3 rounded-lg border text-xs font-bold text-left transition-all flex items-center justify-between ${
                      selectedStyle === style.id
                        ? "bg-slate-700 text-amber-400 border-amber-500/50 shadow-sm"
                        : "bg-slate-800 text-slate-300 border-slate-700/60 hover:bg-slate-750"
                    }`}
                  >
                    {style.name}
                    {selectedStyle === style.id && <Check className="w-3 h-3 text-amber-400" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate Button trigger */}
          <div className="mt-6">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`w-full py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isGenerating
                  ? "bg-slate-800 text-slate-500 select-none border border-slate-705"
                  : "bg-gradient-to-r from-amber-500 via-amber-600 to-red-600 hover:from-amber-400 hover:to-red-500 text-slate-950 shadow-lg hover:translate-y-[-1px]"
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                  Mühərriklər Çalışır...
                </>
              ) : (
                <>
                  <Wand2 className="w-4.5 h-4.5" />
                  Yaradaq və Redaktə Edək
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Preview comparative side */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-slate-800 relative flex flex-col justify-between">
          
          <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
            {isGenerating ? (
              /* Beautiful themed cockpit startup loader */
              <div className="w-full max-w-sm flex flex-col items-center text-center p-4">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin flex items-center justify-center" />
                  <Cpu className="w-8 h-8 text-amber-400 absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]" />
                </div>
                
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Aviasiya Atelyesi Şifrələnir</h4>
                
                <div className="w-full bg-slate-950 rounded-xl p-4 font-mono text-[11px] text-emerald-400/90 text-left border border-slate-700/80 min-h-[120px] max-h-[160px] overflow-y-auto space-y-1">
                  {generationLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-1.5 animate-fade-in">
                      <span className="text-slate-500">▶</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  <div className="w-1.5 h-3 bg-emerald-400 animate-pulse inline-block" />
                </div>
              </div>
            ) : generateError ? (
              /* Friendly error message cardboard */
              <div className="bg-red-500/10 border-2 border-red-500/30 rounded-2xl p-6 text-center max-w-sm">
                <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-3" />
                <h4 className="text-white font-bold text-base mb-1">Xəta baş verdi</h4>
                <p className="text-xs text-slate-300 mb-4">{generateError}</p>
                <button
                  onClick={() => setGenerateError("")}
                  className="bg-slate-700 hover:bg-slate-600 text-white rounded-lg py-1.5 px-4 text-xs font-bold transition-all"
                >
                  Yenidən Sına
                </button>
              </div>
            ) : successResultBlob ? (
              /* Success comparison card with sliders and apply option */
              <div className="w-full max-w-xl text-center space-y-4">
                <div className="inline-block bg-emerald-500/10 text-emerald-300 text-xs px-3 py-1 rounded-full border border-emerald-500/30 font-medium mb-1">
                  Uçuş Uğurludur: Yeni Karikatura Hazırdır!
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Original image block */}
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-700/50">
                    <p className="text-[10px] font-mono text-slate-400 mb-1.5 uppercase tracking-wide">Əvvəlki Görünüş</p>
                    <div className="aspect-[4/3] rounded-lg overflow-hidden border border-slate-800">
                      <img src={targetScene.customImage || targetScene.defaultImage} alt="Original" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  {/* AI updated image block */}
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-amber-500/30">
                    <p className="text-[10px] font-mono text-amber-400 mb-1.5 uppercase tracking-wide">Yenilənmiş Görünüş</p>
                    <div className="aspect-[4/3] rounded-lg overflow-hidden border border-amber-500/30">
                      <img src={successResultBlob} alt="AI Generated" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-750/50 rounded-xl p-3 border border-slate-700 text-left">
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    <strong>Təsvir:</strong> {editPrompt} <span className="text-amber-500">({TEMPLATE_STYLES.find(t=>t.id===selectedStyle)?.name || "Xüsusi"})</span>
                  </p>
                </div>
              </div>
            ) : (
              /* Empty state guide instruction */
              <div className="text-center p-6 max-w-sm text-slate-400 space-y-4">
                <div className="inline-flex p-4 bg-slate-900 rounded-2xl border border-slate-700 text-amber-500 animate-pulse">
                  <Layers className="w-10 h-10" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">İllüstrasiya laboratoriyası hazırdır</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Sol paneldən təsvir daxil edin və model seçin. Süni intellekt Rövşən müəllimin hekayə səhifəsinə uyğun yeni karikaturanı tərtib edəcəkdir.
                </p>
              </div>
            )}
          </div>

          {/* Footer of preview: applying buttons */}
          {successResultBlob && !isGenerating && (
            <div className="border-t border-slate-700/60 pt-4 mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSuccessResultBlob("")}
                className="bg-slate-700 hover:bg-slate-650 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition-all"
              >
                Yeni Prompt Sına
              </button>
              <button
                onClick={handleApplyToBook}
                className="bg-ambient bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black px-6 py-2 rounded-xl text-xs shadow-md transition-all uppercase tracking-wider"
              >
                Kitabda Tətbiq Et
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
