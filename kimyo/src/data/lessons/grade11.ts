import type { Lesson } from "@/lib/content/types";

export const lessonsGrade11: Lesson[] = [
  {
    slug: "spirtlar-va-kislotalar",
    grade: 11,
    order: 1,
    durationMinutes: 10,
    title: {
      uz: "Spirtlar va karbon kislotalar",
      ru: "Спирты и карбоновые кислоты",
      en: "Alcohols and carboxylic acids",
    },
    summary: {
      uz: "Spirtlarning tuzilishi va xossalari, etanol, glitserin, sirka kislotasi va esterifikatsiya reaktsiyasi.",
      ru: "Строение и свойства спиртов, этанол, глицерин, уксусная кислота и реакция этерификации.",
      en: "The structure and properties of alcohols, ethanol, glycerol, acetic acid and esterification.",
    },
    sections: [
      {
        heading: { uz: "Spirtlar", ru: "Спирты", en: "Alcohols" },
        paragraphs: {
          uz: [
            "Spirtlar — tarkibida gidroksil guruhi —OH bo‘lgan organik birikmalar. Etanol C2H5OH antiseptik va erituvchi sifatida ishlatiladi.",
            "Glitserin uchta gidroksil guruhiga ega, u kosmetika va oziq-ovqat sanoatida qo‘llanadi. Metanol esa juda zaharli, uni ichish hayot uchun xavfli.",
          ],
          ru: [
            "Спирты — органические соединения, содержащие гидроксильную группу —OH. Этанол C2H5OH применяют как антисептик и растворитель.",
            "Глицерин содержит три гидроксильные группы и используется в косметике и пищевой промышленности. Метанол очень ядовит и опасен для жизни.",
          ],
          en: [
            "Alcohols are organic compounds containing the hydroxyl group —OH. Ethanol C2H5OH is used as an antiseptic and solvent.",
            "Glycerol has three hydroxyl groups and is used in cosmetics and food production. Methanol is highly toxic and dangerous to drink.",
          ],
        },
      },
      {
        heading: { uz: "Karbon kislotalar", ru: "Карбоновые кислоты", en: "Carboxylic acids" },
        paragraphs: {
          uz: [
            "Karbon kislotalar tarkibida —COOH karboksil guruhi bo‘ladi. Eng oddiy vakili — chumoli kislotasi HCOOH, sirka kislotasi CH3COOH esa oshxona sirkasining asosidir.",
            "Kislotalar metallar, oksidlar va asoslar bilan reaksiyaga kirishib tuzlar hosil qiladi. Sirka kislotasi natriy gidroksid bilan reaksiyaga kirishib natriy atsetat beradi.",
          ],
          ru: [
            "Карбоновые кислоты содержат карбоксильную группу —COOH. Простейшая — муравьиная кислота HCOOH, а уксусная кислота CH3COOH — основа столового уксуса.",
            "Кислоты реагируют с металлами, оксидами и основаниями, образуя соли. Уксусная кислота с гидроксидом натрия даёт ацетат натрия.",
          ],
          en: [
            "Carboxylic acids contain the carboxyl group —COOH. The simplest is formic acid HCOOH, while acetic acid CH3COOH is the basis of table vinegar.",
            "Acids react with metals, oxides and bases to form salts. Acetic acid with sodium hydroxide gives sodium acetate.",
          ],
        },
      },
      {
        heading: { uz: "Esterifikatsiya", ru: "Этерификация", en: "Esterification" },
        paragraphs: {
          uz: [
            "Spirt bilan karbon kislota reaksiyaga kirishib murakkab efir va suv hosil qiladi. Bu jarayon esterifikatsiya deyiladi va katalizator sifatida sulfat kislota ishlatiladi.",
            "Murakkab efirlar yoqimli hidga ega, shuning uchun parfyumeriya va oziq-ovqat sanoatida aromatizator sifatida qo‘llanadi.",
          ],
          ru: [
            "Спирт и карбоновая кислота реагируют с образованием сложного эфира и воды. Этот процесс называется этерификацией, катализатором служит серная кислота.",
            "Сложные эфиры обладают приятным запахом, поэтому их используют как ароматизаторы в парфюмерии и пищевой промышленности.",
          ],
          en: [
            "An alcohol and a carboxylic acid react to form an ester and water. This process is called esterification, catalysed by sulfuric acid.",
            "Esters have pleasant smells and are used as flavourings in perfumery and food production.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Spirt", ru: "Спирт", en: "Alcohol" },
        definition: {
          uz: "Gidroksil guruhi —OH bo‘lgan organik birikma.",
          ru: "Органическое соединение с гидроксильной группой —OH.",
          en: "An organic compound containing the —OH group.",
        },
      },
      {
        term: { uz: "Karboksil guruhi", ru: "Карбоксильная группа", en: "Carboxyl group" },
        definition: {
          uz: "Karbon kislotalarga xos —COOH guruhi.",
          ru: "Группа —COOH, характерная для карбоновых кислот.",
          en: "The —COOH group characteristic of carboxylic acids.",
        },
      },
      {
        term: { uz: "Esterifikatsiya", ru: "Этерификация", en: "Esterification" },
        definition: {
          uz: "Spirt va kislotadan murakkab efir hosil bo‘lishi.",
          ru: "Образование сложного эфира из спирта и кислоты.",
          en: "The formation of an ester from an alcohol and an acid.",
        },
      },
    ],
    facts: {
      uz: [
        "Etanol 78 °C da qaynaydi, shuning uchun uni distillash bilan ajratish mumkin.",
        "Sirka kislotasi qadimdan sharobning havodagi kislorod bilan oksidlanishidan olingan.",
      ],
      ru: [
        "Этанол кипит при 78 °C, поэтому его можно выделять перегонкой.",
        "Уксусную кислоту с древности получали окислением вина кислородом воздуха.",
      ],
      en: [
        "Ethanol boils at 78 °C, so it can be separated by distillation.",
        "Acetic acid has been obtained since ancient times by oxidising wine with air.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Spirtlarning funksional guruhi qaysi?",
          ru: "Какая функциональная группа у спиртов?",
          en: "Which functional group do alcohols have?",
        },
        options: {
          uz: ["—OH", "—COOH", "—CHO", "—NH2"],
          ru: ["—OH", "—COOH", "—CHO", "—NH2"],
          en: ["—OH", "—COOH", "—CHO", "—NH2"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Spirtlar gidroksil guruhi —OH bilan belgilanadi.",
          ru: "Спирты содержат гидроксильную группу —OH.",
          en: "Alcohols contain the hydroxyl group —OH.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Oshxona sirkasining asosiy moddasi qaysi?",
          ru: "Какое вещество — основа столового уксуса?",
          en: "What is the main substance in table vinegar?",
        },
        options: {
          uz: ["Etanol", "Sirka kislotasi", "Glitserin", "Metanol"],
          ru: ["Этанол", "Уксусная кислота", "Глицерин", "Метанол"],
          en: ["Ethanol", "Acetic acid", "Glycerol", "Methanol"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Sirka kislotasi CH3COOH oshxona sirkasining asosidir.",
          ru: "Уксусная кислота CH3COOH — основа столового уксуса.",
          en: "Acetic acid CH3COOH is the basis of table vinegar.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Esterifikatsiya reaksiyasida nima hosil bo‘ladi?",
          ru: "Что образуется при этерификации?",
          en: "What is produced in esterification?",
        },
        options: {
          uz: ["Tuz va vodorod", "Murakkab efir va suv", "Faqat kislota", "Faqat spirt"],
          ru: ["Соль и водород", "Сложный эфир и вода", "Только кислота", "Только спирт"],
          en: ["A salt and hydrogen", "An ester and water", "Only an acid", "Only an alcohol"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Spirt va kislota reaksiyasidan murakkab efir hamda suv hosil bo‘ladi.",
          ru: "При реакции спирта и кислоты образуются сложный эфир и вода.",
          en: "An alcohol and an acid react to give an ester and water.",
        },
      },
    ],
  },
  {
    slug: "oqsillar-uglevodlar-polimerlar",
    grade: 11,
    order: 2,
    durationMinutes: 10,
    title: {
      uz: "Oqsillar, uglevodlar va polimerlar",
      ru: "Белки, углеводы и полимеры",
      en: "Proteins, carbohydrates and polymers",
    },
    summary: {
      uz: "Oqsillar va aminokislotalar, uglevodlar, tabiiy va sintetik polimerlar, ularning hayotdagi o‘rni.",
      ru: "Белки и аминокислоты, углеводы, природные и синтетические полимеры, их роль в жизни.",
      en: "Proteins and amino acids, carbohydrates, natural and synthetic polymers and their role in life.",
    },
    sections: [
      {
        heading: { uz: "Oqsillar", ru: "Белки", en: "Proteins" },
        paragraphs: {
          uz: [
            "Oqsillar aminokislotalardan tashkil topgan yirik molekulalardir. Ular organizmning qurilish materiali, fermentlar va gormonlar asosidir.",
            "Inson organizmi o‘zi sintez qila olmaydigan aminokislotalarni oziq-ovqatdan oladi. Go‘sht, tuxum, sut va dukkaklilar oqsilga boy mahsulotlardir.",
          ],
          ru: [
            "Белки — крупные молекулы, построенные из аминокислот. Они служат строительным материалом организма, основой ферментов и гормонов.",
            "Аминокислоты, которые организм не синтезирует сам, человек получает с пищей. Мясо, яйца, молоко и бобовые богаты белком.",
          ],
          en: [
            "Proteins are large molecules built from amino acids. They are the body's building material and the basis of enzymes and hormones.",
            "Amino acids the body cannot make must come from food. Meat, eggs, milk and legumes are rich in protein.",
          ],
        },
      },
      {
        heading: { uz: "Uglevodlar", ru: "Углеводы", en: "Carbohydrates" },
        paragraphs: {
          uz: [
            "Uglevodlar organizmning asosiy energiya manbaidir. Glyukoza, saxaroza va kraxmal — eng ko‘p uchraydigan uglevodlar.",
            "Sellyuloza ham uglevod, u o‘simlik hujayra devorining asosini tashkil qiladi. Paxta deyarli sof sellyulozadan iborat.",
          ],
          ru: [
            "Углеводы — основной источник энергии организма. Глюкоза, сахароза и крахмал — самые распространённые углеводы.",
            "Целлюлоза тоже углевод и составляет основу клеточной стенки растений. Хлопок почти полностью состоит из целлюлозы.",
          ],
          en: [
            "Carbohydrates are the body's main energy source. Glucose, sucrose and starch are the most common carbohydrates.",
            "Cellulose is also a carbohydrate and forms the basis of plant cell walls. Cotton is almost pure cellulose.",
          ],
        },
      },
      {
        heading: { uz: "Polimerlar", ru: "Полимеры", en: "Polymers" },
        paragraphs: {
          uz: [
            "Polimer — ko‘p marta takrorlanuvchi monomer zvenolaridan tuzilgan yirik molekula. Polietilen, polipropilen va polistirol sintetik polimerlarga misol.",
            "Tabiiy polimerlar ham bor: kraxmal, sellyuloza, oqsil va kauchuk. Polimerlar yengil, mustahkam va korroziyaga chidamli, lekin tabiatda sekin parchalanadi.",
          ],
          ru: [
            "Полимер — крупная молекула из многократно повторяющихся мономерных звеньев. Полиэтилен, полипропилен и полистирол — синтетические полимеры.",
            "Есть и природные полимеры: крахмал, целлюлоза, белок и каучук. Полимеры лёгкие, прочные и стойкие к коррозии, но медленно разлагаются в природе.",
          ],
          en: [
            "A polymer is a large molecule built from many repeating monomer units. Polyethylene, polypropylene and polystyrene are synthetic polymers.",
            "Natural polymers also exist: starch, cellulose, protein and rubber. Polymers are light, strong and corrosion-resistant, but break down slowly in nature.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Oqsil", ru: "Белок", en: "Protein" },
        definition: {
          uz: "Aminokislotalardan tuzilgan yirik tabiiy polimer.",
          ru: "Крупный природный полимер из аминокислот.",
          en: "A large natural polymer built from amino acids.",
        },
      },
      {
        term: { uz: "Monomer", ru: "Мономер", en: "Monomer" },
        definition: {
          uz: "Polimer zanjirini tashkil qiluvchi kichik molekula.",
          ru: "Небольшая молекула, образующая цепь полимера.",
          en: "A small molecule that forms the polymer chain.",
        },
      },
      {
        term: { uz: "Polimer", ru: "Полимер", en: "Polymer" },
        definition: {
          uz: "Ko‘p marta takrorlanadigan zvenolardan iborat yirik molekula.",
          ru: "Крупная молекула из множества повторяющихся звеньев.",
          en: "A large molecule made of many repeating units.",
        },
      },
    ],
    facts: {
      uz: [
        "Paxta tolasi deyarli sof sellyuloza — tabiiy polimer.",
        "Plastik paketlar tabiatda yuzlab yillar parchalanmaydi, shuning uchun ularni qayta ishlash muhim.",
      ],
      ru: [
        "Хлопковое волокно — почти чистая целлюлоза, природный полимер.",
        "Пластиковые пакеты разлагаются в природе сотни лет, поэтому важна их переработка.",
      ],
      en: [
        "Cotton fibre is almost pure cellulose, a natural polymer.",
        "Plastic bags take hundreds of years to break down, so recycling matters.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Oqsillar qanday monomerlardan tuzilgan?",
          ru: "Из каких мономеров построены белки?",
          en: "Which monomers build proteins?",
        },
        options: {
          uz: ["Aminokislotalar", "Glyukozalar", "Uglevodorodlar", "Metallar"],
          ru: ["Аминокислоты", "Глюкозы", "Углеводороды", "Металлы"],
          en: ["Amino acids", "Glucoses", "Hydrocarbons", "Metals"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Oqsillar aminokislotalar zanjiridan iborat.",
          ru: "Белки состоят из цепочки аминокислот.",
          en: "Proteins are chains of amino acids.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Organizmning asosiy energiya manbai nima?",
          ru: "Что является основным источником энергии организма?",
          en: "What is the body's main energy source?",
        },
        options: {
          uz: ["Oqsillar", "Uglevodlar", "Tuzlar", "Suv"],
          ru: ["Белки", "Углеводы", "Соли", "Вода"],
          en: ["Proteins", "Carbohydrates", "Salts", "Water"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Uglevodlar organizm uchun asosiy energiya manbai hisoblanadi.",
          ru: "Углеводы — основной источник энергии для организма.",
          en: "Carbohydrates are the body's main energy source.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Qaysi biri sintetik polimer?",
          ru: "Что из перечисленного — синтетический полимер?",
          en: "Which one is a synthetic polymer?",
        },
        options: {
          uz: ["Kraxmal", "Sellyuloza", "Polietilen", "Oqsil"],
          ru: ["Крахмал", "Целлюлоза", "Полиэтилен", "Белок"],
          en: ["Starch", "Cellulose", "Polyethylene", "Protein"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Polietilen zavodda sintez qilinadigan polimer, qolganlari tabiiy.",
          ru: "Полиэтилен синтезируют на производстве, остальные — природные полимеры.",
          en: "Polyethylene is manufactured, while the others are natural polymers.",
        },
      },
    ],
  },
];