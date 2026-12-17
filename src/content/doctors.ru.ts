import type { Doctor } from "./types";

/** Add a new doctor = add one object (photo goes to /public/img/doctors). The list is not complete — see TO-CONFIRM. */
export const doctors: Doctor[] = [
  { id: "avlyakulov", photo: "/img/doctors/avlyakulov.png", name: "Авлякулов Ильхом Раимович", category: "Врач высшей категории", degree: "Кандидат медицинских наук" },
  { id: "karimboev", photo: "/img/doctors/karimboev.png", name: "Каримбоев Мансур Рахимберганович", category: "Врач высшей категории" },
  { id: "sattarova", photo: "/img/doctors/sattarova.png", name: "Саттарова Малика Мустафаевна", category: "Врач", tbc: "категория врача" },
  { id: "narzullaev", photo: "/img/doctors/narzullaev.png", name: "Нарзуллаев Илгор Дилмуродович", category: "Врач высшей категории", degree: "Кандидат медицинских наук" },
];
