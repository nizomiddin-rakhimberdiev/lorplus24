import type { Article } from "./types";

export const articles: Article[] = [
  {
    id: "cold-drinks",
    title: "Bola va sovuq ichimliklar: ulardan tomoq ogʻriydimi",
    metaTitle: "Sovuq ichimliklar va bola tomogʻi — LOR maslahati",
    metaDescription:
      "Sovuq suv yoki muzqaymoqdan bolaning tomogʻi ogʻrishi mumkinmi? Anginaga aslida nima sabab boʻladi va bolani qachon LOR shifokorga koʻrsatish kerak.",
    excerpt: "Sovuqning oʻzi angina keltirib chiqarmaydi, lekin issiqda keskin harorat farqi tomoqqa ortiqcha yuk. Yozda nima qilish kerakligini tushuntiramiz.",
    updated: "2026-12-01",
    readMinutes: 3,
    related: "kids",
    body: [
      {
        p: "Qisqacha: angina va tomoq ogʻrigʻining koʻp holatlariga sovuq suvning oʻzi emas, viruslar va bakteriyalar sabab boʻladi. Ammo issiqda muzdek ichimlikni bir koʻtarishda ichish tomoq shilliq qavatini taʼsirlantirishi mumkin, shuning uchun yozda bolaga salqin ichimliklarni kichik qultumlarda bergan maʼqul.",
      },
      { h2: "Nega sovuqdan keyin baʼzan tomoq ogʻriydi" },
      {
        p: "Bola qizib ketgan holda muzdek ichimlikni tez ichsa, tomoq shilliq qavati keskin soviydi. Baʼzi bolalarda shundan keyin qichishish yoki noqulaylik paydo boʻladi. Agar aynan shu vaqtda bola virus yuqtirgan boʻlsa — masalan, basseyn yoki lagerda, — kasallik sovuq ichimlikka bogʻlanadi, garchi sabab infeksiyada boʻlsa ham.",
      },
      { h2: "Yozda ichimliklarni qanday berish kerak" },
      {
        ul: [
          "Muzlatkichdan olingan muzdek emas, salqin ichimliklar maʼqul.",
          "Bir koʻtarishda emas, kichik qultumlarda ichish.",
          "Issiqda faol oʻyindan keyin bolaga biroz sovishiga imkon bering.",
          "Muzqaymoq — meʼyorida; shifokor boshqacha demagan boʻlsa, tomoq ogʻriganda bermang.",
        ],
      },
      { h2: "Bolani qachon LOR shifokorga koʻrsatish kerak" },
      {
        ul: [
          "Tomoq 2–3 kundan ortiq ogʻriyapti.",
          "Yuqori harorat, bodomsimon bezlarda karash.",
          "Bolaga yutish ogʻriqli, ovqat va ichimlikdan bosh tortadi.",
          "Angina yiliga bir necha marta takrorlanadi.",
        ],
      },
      {
        note: "Agar bola qiyinchilik bilan nafas olsa, soʻlagini yuta olmasa yoki ogʻzini qiyinchilik bilan ochsa — bu shoshilinch holat. Tez yordam chaqiring: 103.",
      },
      { p: "LOR PLUS klinikalari bolalarni kecha-kunduz, jumladan tunda va dam olish kunlari ham qabul qiladi." },
    ],
  },
  {
    id: "cotton-swabs",
    title: "Nega quloqni paxtali tayoqcha bilan tozalamaslik kerak",
    metaTitle: "Quloqni paxtali tayoqcha bilan tozalash mumkinmi — LOR",
    metaDescription:
      "Nega paxtali tayoqchalar quloq tiqiniga olib keladi, quloqni qanday toʻgʻri parvarish qilish va tiqinni qachon LOR shifokorda olish kerak.",
    excerpt: "Quloq oʻzini oʻzi tozalaydi. Tayoqcha kirni chuqurroq itaradi — tiqinlar shunday paydo boʻladi.",
    updated: "2026-12-01",
    readMinutes: 3,
    related: "earwax",
    body: [
      {
        p: "Qisqacha: quloq kiri eshitish yoʻlini himoya qiladi va asta-sekin oʻzi tashqariga chiqadi. Paxtali tayoqcha kirning bir qismini chuqurroq itaradi, u yerda kir zichlashib, oltingugurt tiqiniga aylanishi mumkin. Quloqning tashqi qismini yuvish kifoya.",
      },
      { h2: "Quloq kiri nima uchun kerak" },
      {
        p: "Kir eshitish yoʻli terisini namlaydi va changni ushlab qoladi. Chaynash va gapirish paytida u asta-sekin quloq teshigi tomon siljiydi — bu tabiiy oʻz-oʻzini tozalash mexanizmi.",
      },
      { h2: "Tayoqcha va boshqa narsalar nimasi bilan xavfli" },
      {
        ul: [
          "Kir eshitish yoʻlining ichkarisida zichlashadi — tiqin hosil boʻladi.",
          "Eshitish yoʻli terisini tirnash mumkin, bu yalligʻlanish xavfini oshiradi.",
          "Keskin harakatda quloq pardasini shikastlash mumkin.",
        ],
      },
      { h2: "Quloqni qanday toʻgʻri parvarish qilish kerak" },
      {
        ul: [
          "Dush paytida quloq suprasi va eshitish yoʻli kirish qismini yuving.",
          "Quloqni tashqaridan sochiq bilan arting.",
          "Soch toʻgʻnagʻich, gugurt va boshqa oʻtkir narsalarni ishlatmang.",
          "Tiqinni oʻzingiz olishga urinmang.",
        ],
      },
      { h2: "Quloq tiqini belgilari" },
      {
        p: "Quloq bitib qoldi — koʻpincha dush yoki choʻmilishdan keyin, eshitish pasaydi, bosim hissi yoki oʻz ovozingizning «aks-sadosi» paydo boʻldi. Bunday holatda LOR shifokor koʻrigi kerak: u tiqin ekanini aniqlaydi va uni yuvib yoki asbob bilan oladi.",
      },
      {
        note: "Quloqni har doim ham yuvib boʻlmaydi — masalan, quloq pardasi shikastlangan boʻlsa, bu mumkin emas. Shuning uchun avval koʻrik kerak.",
      },
    ],
  },
  {
    id: "night-visit",
    title: "Tunda LOR shifokorga qachon borish kerak, qachon ertalabgacha kutsa boʻladi",
    metaTitle: "Tunda LOR shifokorga qachon borish kerak — LOR PLUS",
    metaDescription:
      "Quloqda kuchli ogʻriq, begona narsa, burun qonashi, toʻsatdan eshitish yoʻqolishi: qachon darhol LOR shifokorga, qachon tez yordamga murojaat qilish kerak.",
    excerpt: "Bolada quloq ogʻrigʻi, burun qonashi, toʻsatdan eshitish pasayishi — bu tunda yuz bersa nima qilish kerak.",
    updated: "2026-12-01",
    readMinutes: 4,
    related: "consultation",
    body: [
      {
        p: "Qisqacha: quloqda kuchli ogʻriq, quloq yoki burunda begona narsa, toʻxtamayotgan burun qonashi va toʻsatdan eshitish yoʻqolishida tunda ham LOR shifokorga murojaat qilish kerak. Agar odam qiyinchilik bilan nafas olayotgan boʻlsa — tez yordam chaqiring: 103.",
      },
      { h2: "Qachon ertalabni kutmagan maʼqul" },
      {
        ul: [
          "Quloqda kuchli ogʻriq, ayniqsa bolada, isitma bilan.",
          "Quloqdan ajralma.",
          "Quloq yoki burunda begona narsa — ayniqsa bolalarda.",
          "Burunni bosib turishga qaramay 15–20 daqiqa toʻxtamayotgan burun qonashi.",
          "Bir quloqda toʻsatdan eshitish pasayishi — koʻrikni kechiktirmaslik muhim.",
          "Yutish yoki ogʻizni ochish qiyin boʻlgan kuchli tomoq ogʻrigʻi.",
        ],
      },
      { h2: "Burun qonaganda nima qilish kerak" },
      {
        p: "Oʻtiring va boshingizni orqaga emas, biroz oldinga egin. Burunning yumshoq qismini barmoqlar bilan 10–15 daqiqa qattiq bosib turing. Qon toʻxtamasa yoki qonash takrorlansa — shifokor kerak.",
      },
      { h2: "Qachon tez yordam kerak" },
      {
        note: "Agar odam qiyinchilik bilan nafas olsa, shovqinli hushtakli nafas eshitilsa, soʻlagini yuta olmasa yoki biror narsa tiqilib qolsa — tez yordam chaqiring: 103.",
      },
      { h2: "Tunda LOR PLUSga qanday murojaat qilish mumkin" },
      {
        p: "Uchala klinika — Yunusobod, Mirobod va Chirchiqda — kecha-kunduz ishlaydi. Eng yaqin klinika registraturasiga qoʻngʻiroq qiling yoki saytda ariza qoldiring.",
      },
    ],
  },
];
