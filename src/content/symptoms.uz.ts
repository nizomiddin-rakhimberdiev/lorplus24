import type { Symptom } from "./types";

export const symptoms: Symptom[] = [
  { topic: "blocked-nose", icon: "nose", title: "Burun bitib qolgan", text: "Tumov oʻtmayapti, nafas olish qiyin, boʻshliqlar sohasi bosadi.", link: { type: "service", id: "nasal-lavage" } },
  { topic: "ear-pain", icon: "ear", title: "Quloq ogʻriyapti", text: "Sanchiydi, zirqiraydi yoki bitib qolgan — ayniqsa tunda.", link: { type: "service", id: "consultation" } },
  { topic: "sore-throat", icon: "throat", title: "Tomoq ogʻriyapti", text: "Yutish ogʻriqli, ovoz boʻgʻilgan, tez-tez angina.", link: { type: "service", id: "consultation" } },
  { topic: "child-snoring", icon: "moon", title: "Bola xurrak otadi", text: "Uyquda pishillaydi, ogʻzi bilan nafas oladi, tez-tez kasallanadi.", link: { type: "kids" } },
  { topic: "hearing-loss", icon: "hearing", title: "Eshitish pasaydi", text: "Bir yoki ikki quloq bilan yomonroq eshityapsiz, quloqda shovqin.", link: { type: "service", id: "consultation" } },
  { topic: "earwax-plug", icon: "ear", title: "Quloqda tiqin", text: "Dushdan keyin quloq bitib qoldi, boshda «aks-sado».", link: { type: "service", id: "earwax" } },
];
