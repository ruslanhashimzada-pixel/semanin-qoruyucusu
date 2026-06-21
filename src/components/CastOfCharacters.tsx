import React from "react";
import { FamilyMember } from "../types";
import { Shield, Sparkles, Sliders, Heart, Compass, Star, Smile, Baby, Award } from "lucide-react";

interface CastProps {
  members: FamilyMember[];
}

export default function CastOfCharacters({ members }: CastProps) {
  
  // Custom Icon selector based on the member role or name
  const getAvatarIcon = (memberId: string) => {
    switch (memberId) {
      case "father":
        return {
          icon: <Award className="w-8 h-8 text-amber-400" />,
          color: "bg-amber-500/10 border-amber-500/40 text-amber-300",
          tag: "Səmanın Sevdalısı"
        };
      case "mother":
        return {
          icon: <Heart className="w-8 h-8 text-rose-400" />,
          color: "bg-rose-500/10 border-rose-500/40 text-rose-300",
          tag: "Ailənin İstiliyi"
        };
      case "son_elder":
        return {
          icon: <Compass className="w-8 h-8 text-blue-400" />,
          color: "bg-blue-500/10 border-blue-500/40 text-blue-300",
          tag: "Dastançı Oğul"
        };
      case "wife_elder":
        return {
          icon: <Smile className="w-8 h-8 text-emerald-400" />,
          color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300",
          tag: "Gülərüz Dəstək"
        };
      case "grandson_elder":
        return {
          icon: <Baby className="w-8 h-8 text-cyan-400 animate-pulse" />,
          color: "bg-cyan-500/10 border-cyan-500/40 text-cyan-300",
          tag: "Gənc Pilot (1 Oğul)"
        };
      case "son_younger":
        return {
          icon: <Sliders className="w-8 h-8 text-indigo-400" />,
          color: "bg-indigo-500/10 border-indigo-500/40 text-indigo-300",
          tag: "Zirək Mühəndis (Qardaş)"
        };
      case "wife_younger":
        return {
          icon: <Smile className="w-8 h-8 text-purple-400" />,
          color: "bg-purple-500/10 border-purple-500/40 text-purple-300",
          tag: "Zərif Qəlbli Gəlin"
        };
      case "granddaughter_1":
        return {
          icon: <Sparkles className="w-8 h-8 text-pink-400" />,
          color: "bg-pink-500/10 border-pink-500/40 text-pink-300",
          tag: "Göyqurşağı (Böyük Qız)"
        };
      case "granddaughter_2":
        return {
          icon: <Baby className="w-8 h-8 text-teal-400" />,
          color: "bg-teal-500/10 border-teal-500/40 text-teal-300",
          tag: "Kəpənək (Balaca Qız)"
        };
      default:
        return {
          icon: <Shield className="w-8 h-8 text-slate-400" />,
          color: "bg-slate-500/10 border-slate-500/40 text-slate-300",
          tag: "Ailə Üzvü"
        };
    }
  };

  return (
    <div id="family-bento-grid" className="w-full max-w-6xl mx-auto px-4 md:px-0">
      
      {/* Intro info card */}
      <div className="bg-slate-850 border border-slate-700/60 rounded-2xl p-6 mb-8 text-center max-w-3xl mx-auto">
        <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-center gap-2">
          <span className="text-amber-500">✦</span>
          Ailə Portreti və Personajların Castinqi
          <span className="text-amber-500">✦</span>
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Atamız Rövşən Həşimovun ətrafında birləşən bu səmimi hekayədə adı keçən hər kəs bir ulduzdur. 
          Aşağdakı xəritədə ailəmizin mehriban üzvləri ilə tanış ola bilərsiniz: Ata, Ana, iki evli oğul qaradaşı və onların 3 sevgi dolu övladları (ballı nəvələr).
        </p>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => {
          const styling = getAvatarIcon(member.id);
          return (
            <div
              key={member.id}
              className={`rounded-2xl p-6 border transition-all h-full flex flex-col justify-between hover:translate-y-[-4px] hover:shadow-xl ${
                member.id === "father"
                  ? "bg-slate-900 border-amber-500/50 shadow-amber-500/5 ring-1 ring-amber-500/30"
                  : "bg-slate-800/80 border-slate-700/50"
              }`}
            >
              
              <div>
                {/* Header aspect */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl border ${styling.color}`}>
                    {styling.icon}
                  </div>
                  
                  {/* Badge */}
                  <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full uppercase font-bold tracking-wider ${
                    member.id === 'father'
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : member.id === 'mother'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-slate-750 text-slate-300 border border-slate-700'
                  }`}>
                    {styling.tag}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-1">
                  {member.name}
                </h4>
                <p className="text-xs text-amber-500/85 font-mono mb-3">
                  {member.role} ({member.relationship})
                </p>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {member.desc}
                </p>
              </div>

              {/* Family line decorative */}
              <div className="mt-5 pt-3 border-t border-slate-700/40 flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>Rəsmi Dəstək: %100</span>
                <span>{member.gender === "male" ? "Oğlan Cizgisi" : "Qadın Zərifliyi"}</span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
