import type { Symptom } from "./types";

export const symptoms: Symptom[] = [
  { topic: "blocked-nose", icon: "nose", title: "Заложен нос", text: "Насморк не проходит, тяжело дышать, давит в области пазух.", link: { type: "service", id: "nasal-lavage" } },
  { topic: "ear-pain", icon: "ear", title: "Болит ухо", text: "Стреляет, ноет или заложило — особенно ночью.", link: { type: "service", id: "consultation" } },
  { topic: "sore-throat", icon: "throat", title: "Болит горло", text: "Больно глотать, осип голос, частые ангины.", link: { type: "service", id: "consultation" } },
  { topic: "child-snoring", icon: "moon", title: "Храп у ребёнка", text: "Сопит во сне, дышит ртом, часто болеет.", link: { type: "kids" } },
  { topic: "hearing-loss", icon: "hearing", title: "Снизился слух", text: "Слышите хуже на одно или оба уха, шумит в ушах.", link: { type: "service", id: "consultation" } },
  { topic: "earwax-plug", icon: "ear", title: "Серная пробка", text: "Ухо заложило после душа, «эхо» в голове.", link: { type: "service", id: "earwax" } },
];
