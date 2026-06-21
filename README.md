# Səmanın Qoruyucusu ✈️📖

Bu layihə, dövlətimizin səmasını polad qanadlarla qoruyan, təyyarələrə can verən sevimli hərbi aviasiya mühəndisi **Rövşən Həşimovun** həyat dastanı və hekayə kitabıdır. 

Bu tətbiq tamamilə statik və müstəqil olaraq işləyir. Heç bir backend server və ya süni intellekt (Gemini API) açarlarına ehtiyac duymur. Tərkibindəki hekayələr və illüstrasiyalar yerli olaraq saxlanılır, bu da onu çox asanlıqla açıq mənbəli (open-source) etməyə və internetdə yerləşdirməyə (deploy) imkan verir.

## Xüsusiyyətlər ✨
* **İnteraktiv Hekayə Kitabı:** Səhifələri klaviatura oxları və ya düymələrlə çevirmək imkanı.
* **Səsli Oxuma (Text-to-Speech):** Hekayəni Azərbaycan dilində səsli olaraq dinləmək dəstəyi.
* **Ailə Təbrikləri və Stikerlər:** Hər bir ailə üzvünün ürək sözlərini əks etdirən interaktiv stiker lövhəsi.
* **Yüksək Keyfiyyətli Şəkillər:** Pixar üslubunda hazırlanmış xüsusi karikatura və illüstrasiyalar.

---

## Necə Açıq Mənbəli (Open-Source) Etmək Olar? 🌐

Bu layihəni GitHub-da hər kəsə açıq şəkildə paylaşmaq və internetdə canlı yayımlamaq üçün bu addımları izləyin:

### 1. Kodu GitHub-a Yükləyin (Push to GitHub)
1. Kompüterinizdə Git quraşdırıldığından əmin olun.
2. Layihə qovluğunda terminalı açın və bu əmrləri icra edin:
   ```bash
   git init
   git add .
   git commit -m "İlk commit - Səmanın Qoruyucusu layihəsi"
   ```
3. [GitHub](https://github.com) profilinizdə `semanin-qoruyucusu` adlı yeni boş bir repozitoriya (repository) yaradın.
4. Repozitoriyanı yerli kodunuzla əlaqələndirin və yükləyin (GitHub-ın verdiyi linki yazın):
   ```bash
   git branch -M main
   git remote add origin https://github.com/istifadeci-adiniz/semanin-qoruyucusu.git
   git push -u origin main
   ```

### 2. Canlı Vebsayt Kimi Yerləşdirin (Deploy)
Bu layihə tamamilə statik olduğu üçün onu **tamamilə pulsuz** olaraq yayımlaya bilərsiniz:
* **Vercel / Netlify:** GitHub hesabınızla Vercel və ya Netlify-a daxil olun, repozitoriyanı seçin və "Deploy" düyməsini sıxın. Heç bir əlavə nizamlamaya ehtiyac yoxdur.
* **GitHub Pages:** Layihəni GitHub repozitoriyasının parametrlərindən (Settings -> Pages) aktivləşdirərək birbaşa `username.github.io/repository` ünvanında yayımlaya bilərsiniz.

---

## Yerli Quraşdırma (Local Installation) 💻

Layihəni öz kompüterinizdə işə salmaq üçün:

1. **Gərəkli proqramlar:** [Node.js](https://nodejs.org) (v18 və ya daha yüksək)
2. **Asılılıqları yükləyin:**
   ```bash
   npm install
   ```
3. **İnkişaf serverini başladın (Development Mode):**
   ```bash
   npm run dev
   ```
4. Brauzerinizdə `http://localhost:3000` ünvanına daxil olun.

## Lisenziya 📄
Bu layihə [MIT Lisenziyası](./LICENSE) altında lisenziyalaşdırılmışdır.
