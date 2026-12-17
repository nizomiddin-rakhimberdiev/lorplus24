import type { Doctor } from "./types";

/** Lotin yozuvidagi ismlar transliteratsiyasi klinika bilan tasdiqlanishi kerak (TO-CONFIRM). */
export const doctors: Doctor[] = [
  { id: "avlyakulov", photo: "/img/doctors/avlyakulov.png", name: "Avlyakulov Ilhom Raimovich", category: "Oliy toifali shifokor", degree: "Tibbiyot fanlari nomzodi" },
  { id: "karimboev", photo: "/img/doctors/karimboev.png", name: "Karimboyev Mansur Rahimberganovich", category: "Oliy toifali shifokor" },
  { id: "sattarova", photo: "/img/doctors/sattarova.png", name: "Sattarova Malika Mustafayevna", category: "Shifokor", tbc: "shifokor toifasi" },
  { id: "narzullaev", photo: "/img/doctors/narzullaev.png", name: "Narzullayev Ilgʻor Dilmurodovich", category: "Oliy toifali shifokor", degree: "Tibbiyot fanlari nomzodi" },
];
