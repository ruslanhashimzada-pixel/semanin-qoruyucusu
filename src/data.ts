import { Scene, FamilyMember } from "./types";

// Import our beautiful pre-generated caricature assets
import scene1 from "./assets/images/scene_1_dreamer_backview_1782029114858.jpg";
import scene2 from "./assets/images/scene2_rovsen_mig29_fixed_1782038325637.jpg";
import scene2_cozy from "./assets/images/scene2_cozy_two_sons_1782039328314.jpg";
import scene3 from "./assets/images/scene3_rovsen_helicopter_fixed_1782038343783.jpg";
import scene3_cockpit from "./assets/images/scene3_cockpit_rizvan_1782038965297.jpg";
import scene4 from "./assets/images/scene_4_family_young_children_1782035414463.jpg";
import scene5 from "./assets/images/scene_5_accurate_reunion_1782036147593.jpg";
import scene5_newyear from "./assets/images/scene_5_newyear_accurate_1782036515654.jpg";
import scene6_proud from "./assets/images/rovsen_military_proud_1782037997538.jpg";

export const INITIAL_SCENES: Scene[] = [
  {
    id: 1,
    title: "1. Səmaya Heyranlıq",
    subtitle: "Uşaqlıq Xəyalları və Göylərin Sevdası",
    text: "Bir zamanlar göylərə sevdalı bir super qəhrəman var idi. Hələ kiçik yaşlarından başı yuxarı baxırdı — uçan hər təyyarəni gözləri ilə sona qədər izləyir, ürəyində bir sual gəzdirirdi: bu nəhəng quşlar necə uçur? Onun ən böyük arzusu bu sirri açmaq, təyyarələrə toxunmaq, onları anlamaq və bir gün öz əlləri ilə göylərdə iz qoymaq idi.",
    defaultImage: scene1,
    prompt: "A cute whimsical cartoon caricature of a small Azerbaijani boy looking up at the bright blue sky with awe, watching a shiny passenger airplane flying overhead casting beautiful white vapor trails, dreaming of flight, detailed storybook style, warm vibrant colors, highly detailed, child dreamer illustration."
  },
  {
    id: 2,
    title: "2. Qanadlara Həyat Verən Sehrbaz",
    subtitle: "Arzulardan Peşəyə Ucalan Yol",
    text: "İllər keçdi. Oğlan böyüdü, oxudu, gecə-gündüz çalışdı, neçə-neçə çətinlikdən keçdi — amma arzusundan heç vaxt əl çəkmədi. Sonunda bu sevda bir peşəyə çevrildi: aviasiya üzrə təyyarə mühəndisi oldu. Amma onun üçün bu, sadəcə bir iş deyildi — bu, həyat tərzinə, qəlbinin ritminə çevrilmişdi.\n\nÇox-çox uzaqlarda yaşamırdı bu qəhrəman — bizim öz şəhərimizdə, bizim öz evimizdə yaşayırdı. Amma onun sirri yalnız ailəsinə bəlli idi: gündüzlər adi bir insan kimi görünən bu adam, əslində səmanın qanadlarına həyat verən gizli bir Qoruyucu idi.\n\nOnu tanıyanlar bilirdi ki, onun iş yeri iri zavod sexləri idi, alətləri isə dəqiq hesablamalar, mürəkkəb sxemlər və metal bədənə can verən min bir sirr idi. Hamı ona sadəcə \"mühəndis\" deyirdi, amma ailəsi bilirdi ki, o, əslində dəmir quşları uçurmağı bacaran sehrbazdır. O, hər gün dan yeri ağarmamış evdən çıxır, gecə qaranlıq düşəndə qayıdırdı — çünki onun gördüyü iş adi iş deyildi, dövlətin səmasını qoruyan nəhəng polad quşlara nəfəs vermək idi.\n\nBəzən deyirdilər ki, o, çox ciddi adamdır. Düzdür, işində zarafat etməzdi — bir hesablama səhv olsa, bir qanad lazımi anda açılmasa, nə olacağını yaxşı bilirdi. Amma evə gələndə hər şey dəyişirdi: o ciddi sifət yumşalır, gözlərində bir işıq yanırdı, çünki dünyada onun üçün ən önəmli iş elə bu kiçik ailəni xoşbəxt etmək idi.",
    defaultImage: scene2_cozy,
    alternativeImages: [scene2_cozy, scene2],
    alternativeLabels: ["Sevimli evimizin Gizli Qoruyucusu 🏡", "Hərbi aviasiya mühəndisi MiG-29 önündə ✈️"],
    prompt: "A beautiful Pixar-style storybook cartoon caricature illustration of a young handsome Azerbaijani military aircraft engineer with short neat combed black hair, thick prominent eyebrows, and a clean-shaven face. He is wearing a blue jumpsuit with the name 'Rövşən' on the chest name tag. He stands next to a MiG-29 fighter jet with the Azerbaijan flag on its tail inside a bright airplane hangar."
  },
  {
    id: 3,
    title: "3. Dəmir Əjdahalar və Polad Qartallar",
    subtitle: "Uşaqların Səma Dünyasına İlk Səyahəti",
    text: "Və bu Qoruyucu gizli bir super-gücə də sahib idi: səmanı övladlarına gətirə bilmək gücünə! O, əlini yellədib öz övladlarını və balaca qəhrəmanlarını hərbi təyyarələrin dayandığı sehrli düzənliyə aparırdı. Nəhəng polad qartallar göz önündə dayanmışdı, hər biri dünyanın hər yerinə uçmağa hazır idi.\n\nSonra daha bir möcüzə: uşaqları əlindən tutub, vızıldayan, qanadları fırlanan dəmir əjdahaya — helikopterə mindirirdi! Ürəklər həyəcandan az qala döşdən çıxırdı, amma o yanlarında olduğu üçün qorxu yox, sadəcə sevinc qalırdı.",
    defaultImage: scene3,
    alternativeImages: [scene3, scene3_cockpit],
    alternativeLabels: ["Möcüzəli Helikopter Səyahəti 🚁", "Kiçik Rizvan Vertolyot Kabinasında dərslikdə 👨‍👦"],
    prompt: "A beautiful Pixar-style storybook cartoon caricature illustration of the handsome young Azerbaijani military aircraft engineer with short neat black combed hair, thick eyebrows, and a completely clean-shaven face (no glasses, no beard, no mustache). He wears his neat blue military aviation jumpsuit with a clear chest name patch reading 'Rövşən' and is smiling warmly, showing his two excited young sons a green and grey military helicopter with spinning rotors on a bright airfield."
  },
  {
    id: 4,
    title: "4. Bayram Sürprizləri və Sonsuz Dəstək",
    subtitle: "Ailəni Xoşbəxt Edən İstilik",
    text: "Bayram gələndə saatlar fərqli cür işləyirdi — sanki hər dəqiqə sevinci içəri daşımaq üçün tələsirdi. Qapı açılan kimi əlləri boş olmurdu — hər dəfə kiçik bir sürpriz, sanki cibində bütöv bir sevinc gəzdirirdi. Sonra hamını götürüb gedərdi — hara olduğu önəmli deyildi, önəmli olan onun yanında olmaq idi, çünki onun olduğu hər yer bir bayrama çevrilirdi.\n\nHeç kim onun yorulduğunu görmədi. Gündüzlər səmaya can verən, gecələr evinə qayıdan bu adam, ailəsi üçün heç vaxt \"bitdim\" demədi. Çünki onun lüğətində bir söz yox idi: imkansız. Kim nəyə görə dəstəyə ehtiyac duysa, o artıq orda idi — çiyin vermək üçün, yol göstərmək üçün, sadəcə yanında olmaq üçün.",
    defaultImage: scene4,
    prompt: "A heartwarming Pixar-style storybook cartoon caricature illustration of a young sweet Azerbaijani family of four celebrating a cozy birthday party outdoors under magical glowing fairy string lights. The young, handsome father has short neat combed black hair, thick prominent dark eyebrows, and a completely clean-shaven face with no beard and no glasses. He is smiling warmly next to the young, beautiful mother and their two young, excited small sons (boys) celebrating around a birthday cake. Warm cozy storytelling colors, highly detailed."
  },
  {
    id: 5,
    title: "5. Babalıq Dövrü və Yeni Nəsil",
    subtitle: "Sevgini Nəvələrə Ötürən Guardian",
    text: "İllər keçdi. Balaca qəhrəmanlar böyüdü, öz evlərini qurdular, özləri də ailə başçısı oldular. Amma onun sehri bitmədi — sadəcə yeni bir nəslə keçdi! Çünki həqiqi Qoruyucular heç vaxt təqaüdə çıxmır — onlar sadəcə qoruduqları kiçik ürəkləri dəyişirlər.\n\nİndi nəvələri onun yanında olanda fərqli bir şey görürlər — gözlərində elə bir parıltı yanır ki, sanki bütün ömrünün ən gözəl hekayəsi hələ yazılmaqdadır. O, onlara nə danışdığını özü də bilmir bəzən, çünki sözlərdən çox baxışı danışır — bu baxışda illər boyu topladığı bütün sevgi gizlənib.",
    defaultImage: scene5,
    alternativeImages: [scene5, scene5_newyear],
    alternativeLabels: ["Ailə Tablosu", "Yeni İl Bayramı 🎄"],
    prompt: "A heartwarming Pixar-style storybook cartoon caricature illustration of a happy Azerbaijani family reunion of exactly 9 people. In the center are a handsome, elegant middle-aged father (in his 50s, with short, combed grey-black hair, thick eyebrows, and a warm clean-shaven smile, wearing a nice dark polo shirt) and his beautiful, stylish middle-aged wife (in her 50s, with warm blonde-brown hair and a soft loving smile, in a pretty cream top). On one side, their elder son and his attractive young wife with long dark hair sit next to their single cute little 3-year-old son holding a toy. On the other side, their younger son and his pretty wife sit with their two sweet, laughing little daughters. The entire group of 9 people is gathered closely in a warm, cozy, beautifully decorated living room under ambient glowing lights. Clean and accurate count of nine people, vibrant warm colors, rich emotional character design."
  },
  {
    id: 6,
    title: "6. Rövşən Həşimov Əfsanəsi",
    subtitle: "Ad Günün Mübarək, Əziz Atamız!",
    text: "Hər təyyarənin uçuşunda, polad qanadların möhkəmliyində onun sonsuz zəhməti, fədakarlığı və əvəzolunmaz sevgisi var. O, təkcə səmada uçan polad qartallara can verən dahi mühəndis deyil, həm də ailəsinin sarsılmaz qalası və qoruyucusudur.\n\nDoğum günün mübarək, əziz atamız, əvəzsiz Rövşən Həşimov! Sən bizim üçün hər zaman əsl ustad və ilham mənbəyi olmusan. Həyatı boyu qazandığın ən gözəl mükafat isə — ətrafındakı bu mehriban nəsil, sənin adını və sevgini qürurla yaşadan canparaların və sadiq nəvələrindir. Səni dünyalar qədər çox sevirik!",
    defaultImage: scene6_proud,
    prompt: "A proud, inspirational Pixar-style storybook cartoon caricature illustration of a handsome middle-aged Azerbaijani father in his 50s with neat combed short grey-black hair, clean-shaven face (no beard, no moustache, no glasses), smiling with immense pride and warm sparkling eyes. He is wearing a professional aviation engineer dark blue commander uniform with gold buttons and wings insignia. He is standing proudly on a sunrise airfield, framed by the soaring metallic wings of a fighter jet and a beautiful sky filled with soft golden light."
  }
];

export const FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: "father",
    role: "Ata (Qəhrəmanımız)",
    name: "Rövşən Həşimov",
    desc: "Təyyarə mühəndisi, sehrbaz, polad qoruyucu və ailənin möhkəm sütunu.",
    gender: "male",
    relationship: "Baş Qəhrəman"
  },
  {
    id: "mother",
    role: "Ana (Dəstəkçimiz)",
    name: "Səbinə",
    desc: "Zərif, fədakar və hər zaman ailəyə fərahlıq və sevgi gətirən möcüzəmiz.",
    gender: "female",
    relationship: "Ömür Gün Yoldaşı"
  },
  {
    id: "son_elder",
    role: "Oğul (Mən)",
    name: "Rizvan",
    desc: "Yazıçı və mühəndis oğul. Atasının qoruyucu ulduzu altında böyüyüb.",
    gender: "male",
    relationship: "Oğul"
  },
  {
    id: "wife_elder",
    role: "Gəlin (Yoldaşım)",
    name: "Cəlalə",
    desc: "Mehriban ailəmizin sevimli gəlini və Rizvanın həyat yoldaşı.",
    gender: "female",
    relationship: "Gəlin"
  },
  {
    id: "grandson_elder",
    role: "Nəvə (Mənim Oğlum - Ortancıl Nəvə)",
    name: "Urşan",
    desc: "Atasının və babasının xəyallarını yaşadan, ailənin daxili sevinc mənbəyi.",
    gender: "male",
    relationship: "Nəvə (Oğlan)"
  },
  {
    id: "son_younger",
    role: "Oğul (Qardaşım)",
    name: "Ruslan",
    desc: "Atasının polad mühəndislik izi ilə addımlayan, iki sevimli qız atası.",
    gender: "male",
    relationship: "Oğul"
  },
  {
    id: "wife_younger",
    role: "Gəlin (Qardaşımın Yoldaşı)",
    name: "Sara",
    desc: "Zərif, fədakar gəlinimiz və Ruslanın mehriban ömür-gün yoldaşı.",
    gender: "female",
    relationship: "Gəlin"
  },
  {
    id: "granddaughter_1",
    role: "Böyük Qız Nəvə",
    name: "Selin",
    desc: "Babasının parlaq gözlərindən ilham alan, ailəmizin ilk sevimli qız nəvəsi.",
    gender: "female",
    relationship: "Nəvə (Qız)"
  },
  {
    id: "granddaughter_2",
    role: "Ən Kiçik Qız Nəvə",
    name: "Sabina",
    desc: "Evin ən kiçik şirincəsi, Ruslanın ikinci gülərüz şahanə qızı.",
    gender: "female",
    relationship: "Nəvə (Qız)"
  }
];

export const CLOUD_SOUNDTRACKS = [
  { id: "ambient_sky", title: "Səmanın Səsi (Ambient Sky)", author: "Relaxation Synth", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: "sentimental", title: "Xatirələr (Piano Theme)", author: "Sweet Memories", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: "military", title: "Polad Qartallar Marşı", author: "Aviation Air Force", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
];
