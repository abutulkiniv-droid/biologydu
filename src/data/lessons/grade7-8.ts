import type { Lesson } from "@/lib/content/types";

export const lessonsGrade7to8: Lesson[] = [
  {
    slug: "umurtqasiz-hayvonlar",
    grade: 7,
    order: 1,
    durationMinutes: 9,
    title: { uz: "Umurtqasiz hayvonlar", ru: "Беспозвоночные животные", en: "Invertebrate animals" },
    summary: {
      uz: "Umurtqa pog‘onasi bo‘lmagan hayvonlar guruhlari, ularning tuzilishi va tabiatdagi roli.",
      ru: "Группы животных без позвоночника, их строение и роль в природе.",
      en: "The groups of animals without a backbone, their structure and their role in nature.",
    },
    sections: [
      {
        heading: { uz: "Umurtqasizlar nima?", ru: "Кто такие беспозвоночные?", en: "What are invertebrates?" },
        paragraphs: {
          uz: [
            "Umurtqasizlar — umurtqa pog‘onasi bo‘lmagan hayvonlar. Ular hayvonot dunyosining katta qismini tashkil qiladi va o‘lchami mikroskopik turlardan tortib yirik kalamargacha bo‘lishi mumkin.",
            "Ko‘pchiligida tashqi skelet (ekzoskelet) yoki gidrostatik skelet bo‘ladi. Ular orasida bo‘g‘imoyoqlilar, mollyuskalar, halqali chuvalchanglar, bo‘shliqichlilar va boshqalar bor.",
          ],
          ru: [
            "Беспозвоночные — животные без позвоночника. Они составляют большую часть животного мира: от микроскопических видов до крупных кальмаров.",
            "У многих есть наружный скелет (экзоскелет) или гидростатический скелет. К ним относятся членистоногие, моллюски, кольчатые черви, кишечнополостные и другие.",
          ],
          en: [
            "Invertebrates are animals without a backbone. They make up most of the animal kingdom, ranging from microscopic species to large squid.",
            "Many have an external skeleton (exoskeleton) or a hydrostatic skeleton. The group includes arthropods, molluscs, annelid worms, cnidarians and others.",
          ],
        },
      },
      {
        heading: { uz: "Asosiy guruhlar", ru: "Основные группы", en: "Major groups" },
        paragraphs: {
          uz: [
            "Bo‘g‘imoyoqlilar — hasharotlar, o‘rgimchaklar, qisqichbaqasimonlar — eng ko‘p turlarga ega guruh. Ularning tanasi bo‘g‘imli oyoqlar va tashqi skelet bilan ajralib turadi.",
            "Mollyuskalar yumshoq tana va ko‘pincha chig‘anoq bilan, halqali chuvalchanglar esa bo‘g‘imli tanasi bilan xarakterlanadi. Bo‘shliqichlilar orasida marjonlar va meduzalar bor.",
          ],
          ru: [
            "Членистоногие — насекомые, пауки, ракообразные — самая многочисленная группа. Их отличают членистые конечности и наружный скелет.",
            "Моллюски имеют мягкое тело и часто раковину, кольчатые черви — сегментированное тело. К кишечнополостным относятся кораллы и медузы.",
          ],
          en: [
            "Arthropods — insects, spiders and crustaceans — are the most species-rich group. They are distinguished by jointed legs and an exoskeleton.",
            "Molluscs have a soft body, often with a shell, while annelid worms have a segmented body. Cnidarians include corals and jellyfish.",
          ],
        },
      },
      {
        heading: { uz: "Tabiatdagi roli", ru: "Роль в природе", en: "Their role in nature" },
        paragraphs: {
          uz: [
            "Umurtqasizlar oziq zanjirlarida muhim bo‘g‘in: ular o‘simliklarni changlatadi, organik qoldiqlarni parchalaydi va tuproq unumdorligini oshiradi.",
            "Ayrim turlar parazit yoki kasallik tarqatuvchi bo‘lishi mumkin. Shuning uchun ularni o‘rganish qishloq xo‘jaligi va tibbiyot uchun muhim.",
          ],
          ru: [
            "Беспозвоночные — важное звено пищевых цепей: они опыляют растения, разлагают органические остатки и повышают плодородие почвы.",
            "Некоторые виды являются паразитами или переносчиками болезней. Поэтому их изучение важно для сельского хозяйства и медицины.",
          ],
          en: [
            "Invertebrates are key links in food chains: they pollinate plants, break down organic remains and improve soil fertility.",
            "Some species are parasites or disease vectors, which makes studying them important for agriculture and medicine.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Umurtqasizlar", ru: "Беспозвоночные", en: "Invertebrates" },
        definition: {
          uz: "Umurtqa pog‘onasi bo‘lmagan hayvonlar.",
          ru: "Животные, у которых нет позвоночника.",
          en: "Animals that lack a vertebral column.",
        },
      },
      {
        term: { uz: "Ekzoskelet", ru: "Экзоскелет", en: "Exoskeleton" },
        definition: {
          uz: "Tanani tashqaridan qoplovchi qattiq skelet.",
          ru: "Твёрдый скелет, покрывающий тело снаружи.",
          en: "A hard skeleton covering the body from the outside.",
        },
      },
      {
        term: { uz: "Bo‘g‘imoyoqlilar", ru: "Членистоногие", en: "Arthropods" },
        definition: {
          uz: "Bo‘g‘imli oyoqlari va tashqi skeleti bo‘lgan hayvonlar guruhi.",
          ru: "Группа животных с членистыми конечностями и наружным скелетом.",
          en: "A group of animals with jointed legs and an exoskeleton.",
        },
      },
      {
        term: { uz: "Mollyuskalar", ru: "Моллюски", en: "Molluscs" },
        definition: {
          uz: "Yumshoq tanali, ko‘pincha chig‘anoqli hayvonlar.",
          ru: "Животные с мягким телом, часто имеющие раковину.",
          en: "Animals with a soft body, often protected by a shell.",
        },
      },
    ],
    facts: {
      uz: [
        "Hasharotlar barcha ma’lum hayvon turlarining eng katta qismini tashkil qiladi.",
        "Yomg‘ir chuvalchanglari tuproqni aralashtirib, uning hosildorligini oshiradi.",
      ],
      ru: [
        "Насекомые составляют наибольшую часть всех известных видов животных.",
        "Дождевые черви перемешивают почву и повышают её плодородие.",
      ],
      en: [
        "Insects make up the largest share of all known animal species.",
        "Earthworms mix the soil and improve its fertility.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Umurtqasizlarning asosiy belgisi nima?",
          ru: "Какой главный признак беспозвоночных?",
          en: "What is the main feature of invertebrates?",
        },
        options: {
          uz: ["Issiqqonlilik", "Umurtqa pog‘onasining yo‘qligi", "Sut bezlari", "To‘rt kamerali yurak"],
          ru: ["Теплокровность", "Отсутствие позвоночника", "Молочные железы", "Четырёхкамерное сердце"],
          en: ["Warm-bloodedness", "No vertebral column", "Mammary glands", "A four-chambered heart"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Umurtqasizlarda umurtqa pog‘onasi bo‘lmaydi.",
          ru: "У беспозвоночных нет позвоночника.",
          en: "Invertebrates do not have a vertebral column.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Qaysi guruh eng ko‘p turlarni o‘z ichiga oladi?",
          ru: "Какая группа включает больше всего видов?",
          en: "Which group contains the most species?",
        },
        options: {
          uz: ["Mollyuskalar", "Bo‘g‘imoyoqlilar", "Bo‘shliqichlilar", "Halqali chuvalchanglar"],
          ru: ["Моллюски", "Членистоногие", "Кишечнополостные", "Кольчатые черви"],
          en: ["Molluscs", "Arthropods", "Cnidarians", "Annelids"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Hasharotlar bilan birga bo‘g‘imoyoqlilar eng boy guruhdir.",
          ru: "Членистоногие, включая насекомых, — самая богатая видами группа.",
          en: "Arthropods, including insects, are the most species-rich group.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Umurtqasizlar tabiatda qanday foyda keltiradi?",
          ru: "Какую пользу приносят беспозвоночные природе?",
          en: "How do invertebrates benefit nature?",
        },
        options: {
          uz: ["Faqat zarar keltiradi", "Changlatadi va parchalaydi", "Faqat ovqat sifatida kerak", "Hech qanday roli yo‘q"],
          ru: ["Только вредят", "Опыляют и разлагают", "Нужны только как пища", "Не играют роли"],
          en: ["They only cause harm", "They pollinate and decompose", "They are only food", "They have no role"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Ular changlatish, parchalash va oziq zanjirida muhim ishtirok etadi.",
          ru: "Они важны для опыления, разложения и пищевых цепей.",
          en: "They are important for pollination, decomposition and food chains.",
        },
      },
    ],
  },
  {
    slug: "umurtqali-hayvonlar",
    grade: 7,
    order: 2,
    durationMinutes: 10,
    title: { uz: "Umurtqali hayvonlar", ru: "Позвоночные животные", en: "Vertebrate animals" },
    summary: {
      uz: "Umurtqa pog‘onasi bo‘lgan hayvonlarning besh sinfi va ularning moslashuvlari.",
      ru: "Пять классов животных с позвоночником и их приспособления.",
      en: "The five classes of animals with a backbone and their adaptations.",
    },
    sections: [
      {
        heading: { uz: "Umurtqalilar belgisi", ru: "Признак позвоночных", en: "The vertebrate hallmark" },
        paragraphs: {
          uz: [
            "Umurtqalilarning asosiy belgisi — umurtqa pog‘onasi, ya’ni umurtqalardan tuzilgan ichki skelet o‘qining mavjudligi. U tanani ushlab turadi va orqa miyani himoyalaydi.",
            "Umurtqalilar besh asosiy sinfga bo‘linadi: baliqlar, amfibiyalar, reptiliyalar, qushlar va sutemizuvchilar.",
          ],
          ru: [
            "Главный признак позвоночных — наличие позвоночника, внутренней осевой структуры из позвонков. Он поддерживает тело и защищает спинной мозг.",
            "Позвоночные делятся на пять основных классов: рыбы, амфибии, рептилии, птицы и млекопитающие.",
          ],
          en: [
            "The defining feature of vertebrates is a vertebral column — an internal axis made of vertebrae. It supports the body and protects the spinal cord.",
            "Vertebrates fall into five main classes: fish, amphibians, reptiles, birds and mammals.",
          ],
        },
      },
      {
        heading: { uz: "Moslashuvlar", ru: "Приспособления", en: "Adaptations" },
        paragraphs: {
          uz: [
            "Baliqlar suvda jabralar orqali nafas oladi. Amfibiyalar suvda va quruqlikda yashaydi, ko‘payishi ko‘pincha suv bilan bog‘liq.",
            "Reptiliyalar quruqlikda yashashga moslashgan, terisi quruq va tangachalar bilan qoplangan. Qushlar patlar va yengil suyaklar tufayli ucha oladi. Sutemizuvchilar sut bezlari bilan bola boqadi va ko‘pchiligi issiqqonli.",
          ],
          ru: [
            "Рыбы дышат в воде жабрами. Амфибии живут в воде и на суше, их размножение часто связано с водой.",
            "Рептилии приспособлены к жизни на суше: кожа сухая, покрыта чешуёй. Птицы летают благодаря перьям и лёгким костям. Млекопитающие кормят потомство молоком, и большинство из них теплокровные.",
          ],
          en: [
            "Fish breathe in water through gills. Amphibians live both in water and on land, and their reproduction is often tied to water.",
            "Reptiles are adapted to dry land, with dry skin covered in scales. Birds fly thanks to feathers and lightweight bones. Mammals feed their young with milk, and most are warm-blooded.",
          ],
        },
      },
      {
        heading: { uz: "Ekologik ahamiyati", ru: "Экологическое значение", en: "Ecological importance" },
        paragraphs: {
          uz: [
            "Umurtqalilar oziq zanjirining turli darajalarida turadi: o‘txo‘rlar, yirtqichlar va hamma narsa bilan oziqlanuvchilar.",
            "Ular urug‘larni tarqatadi, hasharotlar sonini boshqaradi va ekotizim muvozanatini saqlashda ishtirok etadi. Ko‘p turlar inson faoliyati tufayli xavf ostida.",
          ],
          ru: [
            "Позвоночные занимают разные уровни пищевых цепей: растительноядные, хищники и всеядные.",
            "Они распространяют семена, регулируют численность насекомых и поддерживают равновесие экосистем. Многие виды находятся под угрозой из-за деятельности человека.",
          ],
          en: [
            "Vertebrates sit at different levels of food chains: herbivores, predators and omnivores.",
            "They disperse seeds, control insect numbers and help keep ecosystems balanced. Many species are threatened by human activity.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Umurtqalilar", ru: "Позвоночные", en: "Vertebrates" },
        definition: {
          uz: "Umurtqa pog‘onasi bo‘lgan hayvonlar.",
          ru: "Животные, имеющие позвоночник.",
          en: "Animals that possess a vertebral column.",
        },
      },
      {
        term: { uz: "Amfibiyalar", ru: "Амфибии", en: "Amphibians" },
        definition: {
          uz: "Suvda va quruqlikda yashovchi umurtqalilar.",
          ru: "Позвоночные, живущие в воде и на суше.",
          en: "Vertebrates that live in water and on land.",
        },
      },
      {
        term: { uz: "Issiqqonlilik", ru: "Теплокровность", en: "Warm-bloodedness" },
        definition: {
          uz: "Tana haroratini mustaqil saqlash qobiliyati.",
          ru: "Способность самостоятельно поддерживать температуру тела.",
          en: "The ability to maintain body temperature independently.",
        },
      },
      {
        term: { uz: "Jabra", ru: "Жабры", en: "Gills" },
        definition: {
          uz: "Suvdagi kislorodni yutish organi.",
          ru: "Орган поглощения кислорода из воды.",
          en: "The organ that absorbs oxygen from water.",
        },
      },
    ],
    facts: {
      uz: [
        "Qushlar zamonaviy tadqiqotlarda dinozavrlarning tirik avlodlari sifatida qaraladi.",
        "Amfibiyalarning ko‘pchiligi tuxumlarini suvga qo‘yadi, chunki quruqlikda ular qurib qoladi.",
      ],
      ru: [
        "Птицы в современных исследованиях рассматриваются как живые потомки динозавров.",
        "Большинство амфибий откладывают икру в воде, так как на суше она высыхает.",
      ],
      en: [
        "In modern research, birds are regarded as living descendants of dinosaurs.",
        "Most amphibians lay their eggs in water because they would dry out on land.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Umurtqalilar necha asosiy sinfga bo‘linadi?",
          ru: "На сколько основных классов делятся позвоночные?",
          en: "Into how many main classes are vertebrates divided?",
        },
        options: { uz: ["3", "4", "5", "6"], ru: ["3", "4", "5", "6"], en: ["3", "4", "5", "6"] },
        correctIndex: 2,
        explanation: {
          uz: "Baliqlar, amfibiyalar, reptiliyalar, qushlar va sutemizuvchilar.",
          ru: "Рыбы, амфибии, рептилии, птицы и млекопитающие.",
          en: "Fish, amphibians, reptiles, birds and mammals.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Baliqlar suvda qaysi organ orqali nafas oladi?",
          ru: "Каким органом рыбы дышат в воде?",
          en: "Which organ do fish use to breathe in water?",
        },
        options: { uz: ["O‘pka", "Jabra", "Teri", "Traxeya"], ru: ["Лёгкие", "Жабры", "Кожа", "Трахея"], en: ["Lungs", "Gills", "Skin", "Trachea"] },
        correctIndex: 1,
        explanation: {
          uz: "Jabralar suvdagi erigan kislorodni yutadi.",
          ru: "Жабры поглощают растворённый в воде кислород.",
          en: "Gills absorb oxygen dissolved in water.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Qushlarning uchishiga nima yordam beradi?",
          ru: "Что помогает птицам летать?",
          en: "What helps birds fly?",
        },
        options: {
          uz: ["Tangachalar", "Patlar va yengil suyaklar", "Sut bezlari", "Quruq teri"],
          ru: ["Чешуя", "Перья и лёгкие кости", "Молочные железы", "Сухая кожа"],
          en: ["Scales", "Feathers and light bones", "Mammary glands", "Dry skin"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Patlar ko‘tarish kuchini yaratadi, yengil suyaklar esa vaznni kamaytiradi.",
          ru: "Перья создают подъёмную силу, а лёгкие кости снижают вес.",
          en: "Feathers generate lift, and light bones reduce body weight.",
        },
      },
    ],
  },
  {
    slug: "qon-aylanish-tizimi",
    grade: 8,
    order: 1,
    durationMinutes: 10,
    title: { uz: "Qon aylanish tizimi", ru: "Кровеносная система", en: "The circulatory system" },
    summary: {
      uz: "Yurak, qon tomirlari va qonning tuzilishi hamda organizmda moddalar tashilishi.",
      ru: "Строение сердца, сосудов и крови, а также транспорт веществ в организме.",
      en: "The heart, blood vessels and blood, and how substances are transported around the body.",
    },
    sections: [
      {
        heading: { uz: "Yurak va qon tomirlari", ru: "Сердце и сосуды", en: "The heart and blood vessels" },
        paragraphs: {
          uz: [
            "Yurak to‘rt kamerali bo‘lib, ikki bo‘lmacha va ikki qorinchadan iborat. U qonni tomirlar orqali butun tanaga haydaydi.",
            "Arteriyalar qonni yurakdan olib ketadi, venalar qaytaradi, kapillyarlar esa eng mayda tomirlar bo‘lib, moddalar almashinuvi aynan shu yerda kechadi.",
          ],
          ru: [
            "Сердце четырёхкамерное: два предсердия и два желудочка. Оно перекачивает кровь по сосудам по всему телу.",
            "Артерии уносят кровь от сердца, вены возвращают её, а капилляры — мельчайшие сосуды, где происходит обмен веществ.",
          ],
          en: [
            "The heart has four chambers: two atria and two ventricles. It pumps blood through vessels around the whole body.",
            "Arteries carry blood away from the heart, veins bring it back, and capillaries are the smallest vessels, where exchange of substances occurs.",
          ],
        },
      },
      {
        heading: { uz: "Ikki qon aylanish doirasi", ru: "Два круга кровообращения", en: "Two circuits of circulation" },
        paragraphs: {
          uz: [
            "Kichik (o‘pka) doira yurakdan o‘pkaga va orqaga qon olib boradi; bu yerda qon kislorod bilan boyiydi.",
            "Katta doira yurakdan butun tanaga qon haydaydi va kislorodsiz qonni qaytaradi. Shu tufayli to‘qimalar doimiy kislorod va oziq moddalar oladi.",
          ],
          ru: [
            "Малый (лёгочный) круг ведёт кровь от сердца к лёгким и обратно; там кровь обогащается кислородом.",
            "Большой круг направляет кровь от сердца по всему телу и возвращает обеднённую кислородом кровь. Так ткани постоянно получают кислород и питательные вещества.",
          ],
          en: [
            "The pulmonary circuit carries blood from the heart to the lungs and back, where the blood picks up oxygen.",
            "The systemic circuit pumps blood from the heart around the body and returns oxygen-poor blood. This keeps tissues supplied with oxygen and nutrients.",
          ],
        },
      },
      {
        heading: { uz: "Qonning vazifalari", ru: "Функции крови", en: "Functions of blood" },
        paragraphs: {
          uz: [
            "Qon plazma, eritrotsitlar, leykotsitlar va trombotsitlardan iborat. Eritrotsitlardagi gemoglobin kislorodni tashiydi.",
            "Qon oziq moddalar, gormonlar va chiqindilarni tashiydi, tana haroratini boshqarishda va immunitetda ishtirok etadi. Trombotsitlar qon ketishini to‘xtatadi.",
          ],
          ru: [
            "Кровь состоит из плазмы, эритроцитов, лейкоцитов и тромбоцитов. Гемоглобин эритроцитов переносит кислород.",
            "Кровь транспортирует питательные вещества, гормоны и продукты обмена, участвует в терморегуляции и иммунитете. Тромбоциты останавливают кровотечение.",
          ],
          en: [
            "Blood consists of plasma, red blood cells, white blood cells and platelets. Haemoglobin in red blood cells carries oxygen.",
            "Blood transports nutrients, hormones and waste, helps control body temperature and supports immunity. Platelets stop bleeding.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Arteriya", ru: "Артерия", en: "Artery" },
        definition: {
          uz: "Qonni yurakdan olib ketuvchi tomir.",
          ru: "Сосуд, уносящий кровь от сердца.",
          en: "A vessel that carries blood away from the heart.",
        },
      },
      {
        term: { uz: "Kapillyar", ru: "Капилляр", en: "Capillary" },
        definition: {
          uz: "Moddalar almashinuvi kechadigan eng mayda qon tomiri.",
          ru: "Мельчайший сосуд, где происходит обмен веществ.",
          en: "The smallest blood vessel, where substance exchange occurs.",
        },
      },
      {
        term: { uz: "Gemoglobin", ru: "Гемоглобин", en: "Haemoglobin" },
        definition: {
          uz: "Eritrotsitlarda kislorodni tashuvchi oqsil.",
          ru: "Белок эритроцитов, переносящий кислород.",
          en: "The protein in red blood cells that carries oxygen.",
        },
      },
      {
        term: { uz: "Trombotsit", ru: "Тромбоцит", en: "Platelet" },
        definition: {
          uz: "Qon ivishida qatnashuvchi hujayra bo‘lagi.",
          ru: "Клеточный фрагмент, участвующий в свёртывании крови.",
          en: "A cell fragment involved in blood clotting.",
        },
      },
    ],
    facts: {
      uz: [
        "Kapillyarlar devori bir hujayra qalinlikda bo‘lib, gaz almashinuvini osonlashtiradi.",
        "Yurak kuniga taxminan 100 ming marta urib, tonnalab qon haydaydi.",
      ],
      ru: [
        "Стенка капилляра толщиной в одну клетку, что облегчает газообмен.",
        "Сердце делает около 100 тысяч сокращений в сутки, перекачивая тонны крови.",
      ],
      en: [
        "Capillary walls are one cell thick, which makes gas exchange easier.",
        "The heart beats about 100,000 times a day, pumping tonnes of blood.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Qonni yurakdan olib ketuvchi tomirlar qanday ataladi?",
          ru: "Как называются сосуды, уносящие кровь от сердца?",
          en: "What are the vessels that carry blood away from the heart called?",
        },
        options: { uz: ["Venalar", "Arteriyalar", "Kapillyarlar", "Limfa tomirlari"], ru: ["Вены", "Артерии", "Капилляры", "Лимфатические сосуды"], en: ["Veins", "Arteries", "Capillaries", "Lymph vessels"] },
        correctIndex: 1,
        explanation: {
          uz: "Arteriyalar qonni yurakdan tashqariga olib chiqadi.",
          ru: "Артерии уносят кровь от сердца.",
          en: "Arteries carry blood away from the heart.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Kislorodni qon orqali nima tashiydi?",
          ru: "Что переносит кислород с кровью?",
          en: "What carries oxygen in the blood?",
        },
        options: { uz: ["Trombotsitlar", "Gemoglobin", "Leykotsitlar", "Plazma oqsillari"], ru: ["Тромбоциты", "Гемоглобин", "Лейкоциты", "Белки плазмы"], en: ["Platelets", "Haemoglobin", "White blood cells", "Plasma proteins"] },
        correctIndex: 1,
        explanation: {
          uz: "Gemoglobin eritrotsitlarda kislorodni bog‘laydi.",
          ru: "Гемоглобин связывает кислород в эритроцитах.",
          en: "Haemoglobin binds oxygen inside red blood cells.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Kichik qon aylanish doirasi qayerga boradi?",
          ru: "Куда направлен малый круг кровообращения?",
          en: "Where does the pulmonary circuit go?",
        },
        options: { uz: ["O‘pkaga", "Jigarga", "Buyrakka", "Miyaga"], ru: ["В лёгкие", "В печень", "В почки", "В мозг"], en: ["To the lungs", "To the liver", "To the kidneys", "To the brain"] },
        correctIndex: 0,
        explanation: {
          uz: "Kichik doira qonni o‘pkaga olib borib, kislorod bilan boyitadi.",
          ru: "Малый круг несёт кровь в лёгкие, где она насыщается кислородом.",
          en: "The pulmonary circuit carries blood to the lungs, where it gains oxygen.",
        },
      },
    ],
  },
  {
    slug: "nafas-olish-tizimi",
    grade: 8,
    order: 2,
    durationMinutes: 9,
    title: { uz: "Nafas olish tizimi", ru: "Дыхательная система", en: "The respiratory system" },
    summary: {
      uz: "Havo yo‘llari, o‘pkalar, alveolalarda gaz almashinuvi va nafas mexanizmi.",
      ru: "Воздухоносные пути, лёгкие, газообмен в альвеолах и механизм дыхания.",
      en: "Airways, lungs, gas exchange in the alveoli and the mechanics of breathing.",
    },
    sections: [
      {
        heading: { uz: "Havo yo‘llari", ru: "Воздухоносные пути", en: "The airways" },
        paragraphs: {
          uz: [
            "Havo burun bo‘shlig‘i, halqum, kekirdak va bronxlar orqali o‘pkaga kiradi. Burun bo‘shlig‘ida havo isitiladi, namlanadi va changdan tozalanadi.",
            "Kekirdak bronxlarga bo‘linadi, bronxlar esa mayda bronxiolalarga tarqaladi va oxirida alveolalar bilan tugaydi.",
          ],
          ru: [
            "Воздух попадает в лёгкие через носовую полость, глотку, трахею и бронхи. В носовой полости воздух согревается, увлажняется и очищается от пыли.",
            "Трахея делится на бронхи, бронхи — на мелкие бронхиолы, которые заканчиваются альвеолами.",
          ],
          en: [
            "Air enters the lungs through the nasal cavity, pharynx, trachea and bronchi. In the nasal cavity, air is warmed, moistened and cleaned of dust.",
            "The trachea divides into bronchi, which branch into small bronchioles and end in alveoli.",
          ],
        },
      },
      {
        heading: { uz: "Alveolalarda gaz almashinuvi", ru: "Газообмен в альвеолах", en: "Gas exchange in the alveoli" },
        paragraphs: {
          uz: [
            "Alveolalar mayda pufakchalar bo‘lib, ularning devori juda yupqa va kapillyarlar bilan o‘ralgan. Kislorod alveoladan qonga, karbonat angidrid esa qondan alveolaga o‘tadi.",
            "O‘pkalarning umumiy alveola yuzasi katta bo‘lib, bu gaz almashinuvi tezligini ta’minlaydi. Nafas olish bilan birga hujayralarda kechadigan biologik oksidlanish ham davom etadi.",
          ],
          ru: [
            "Альвеолы — мелкие пузырьки с очень тонкой стенкой, оплетённой капиллярами. Кислород переходит из альвеол в кровь, а углекислый газ — из крови в альвеолы.",
            "Общая площадь альвеол велика, что обеспечивает высокую скорость газообмена. Наряду с дыханием в клетках идёт биологическое окисление.",
          ],
          en: [
            "Alveoli are tiny sacs with very thin walls wrapped in capillaries. Oxygen passes from the alveoli into the blood, while carbon dioxide passes from the blood into the alveoli.",
            "The total alveolar surface area is large, which allows rapid gas exchange. Alongside breathing, biological oxidation continues inside cells.",
          ],
        },
      },
      {
        heading: { uz: "Nafas mexanizmi", ru: "Механизм дыхания", en: "How breathing works" },
        paragraphs: {
          uz: [
            "Nafas olishda diafragma pastga tushadi va qovurg‘alar orasidagi mushaklar qovurg‘alarni ko‘taradi; ko‘krak qafasi kengayadi va havo o‘pkaga kiradi.",
            "Nafas chiqarishda bu jarayon teskari kechadi. Jismoniy faollik, havo sifatining yomonligi va chekish nafas tizimiga salbiy ta’sir qiladi.",
          ],
          ru: [
            "При вдохе диафрагма опускается, межрёберные мышцы поднимают рёбра; грудная клетка расширяется, и воздух входит в лёгкие.",
            "При выдохе процесс идёт в обратном порядке. Физическая активность, загрязнённый воздух и курение негативно влияют на дыхательную систему.",
          ],
          en: [
            "When you inhale, the diaphragm moves down and intercostal muscles lift the ribs; the chest expands and air flows into the lungs.",
            "Exhaling reverses the process. Physical activity, poor air quality and smoking all harm the respiratory system.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Alveola", ru: "Альвеола", en: "Alveolus" },
        definition: {
          uz: "O‘pkadagi gaz almashinuvi kechadigan mayda pufakcha.",
          ru: "Мелкий пузырёк в лёгких, где происходит газообмен.",
          en: "A tiny air sac in the lungs where gas exchange occurs.",
        },
      },
      {
        term: { uz: "Diafragma", ru: "Диафрагма", en: "Diaphragm" },
        definition: {
          uz: "Ko‘krak va qorin bo‘shlig‘ini ajratuvchi nafas mushagi.",
          ru: "Дыхательная мышца, разделяющая грудную и брюшную полости.",
          en: "The breathing muscle separating the chest and abdominal cavities.",
        },
      },
      {
        term: { uz: "Bronx", ru: "Бронх", en: "Bronchus" },
        definition: {
          uz: "Kekirdakdan o‘pkaga havo olib boruvchi nay.",
          ru: "Трубка, проводящая воздух от трахеи в лёгкое.",
          en: "A tube carrying air from the trachea into the lung.",
        },
      },
      {
        term: { uz: "Gaz almashinuvi", ru: "Газообмен", en: "Gas exchange" },
        definition: {
          uz: "Kislorod va karbonat angidridning o‘zaro almashinishi.",
          ru: "Обмен кислорода и углекислого газа.",
          en: "The exchange of oxygen and carbon dioxide.",
        },
      },
    ],
    facts: {
      uz: [
        "O‘pkalarning alveola yuzasi jami taxminan 70 kvadrat metrni tashkil qilishi mumkin.",
        "O‘pka o‘zi mushak emas — nafasni diafragma va qovurg‘alar orasidagi mushaklar ta’minlaydi.",
      ],
      ru: [
        "Общая площадь альвеол лёгких может составлять около 70 квадратных метров.",
        "Лёгкие — не мышцы: дыхание обеспечивают диафрагма и межрёберные мышцы.",
      ],
      en: [
        "The total alveolar surface of the lungs can be around 70 square metres.",
        "Lungs are not muscles — breathing is driven by the diaphragm and intercostal muscles.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Gaz almashinuvi o‘pkaning qaysi qismida kechadi?",
          ru: "В какой части лёгких происходит газообмен?",
          en: "In which part of the lungs does gas exchange occur?",
        },
        options: { uz: ["Bronxlarda", "Alveolalarda", "Kekirdakda", "Halqumda"], ru: ["В бронхах", "В альвеолах", "В трахее", "В глотке"], en: ["In the bronchi", "In the alveoli", "In the trachea", "In the pharynx"] },
        correctIndex: 1,
        explanation: {
          uz: "Alveolalar kapillyarlar bilan o‘ralgan va gaz almashinuvi shu yerda boradi.",
          ru: "Альвеолы оплетены капиллярами, и газообмен происходит именно там.",
          en: "Alveoli are wrapped in capillaries, and gas exchange takes place there.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Nafas olishda qaysi mushak asosiy rol o‘ynaydi?",
          ru: "Какая мышца играет главную роль при вдохе?",
          en: "Which muscle plays the main role in inhalation?",
        },
        options: { uz: ["Yurak mushagi", "Diafragma", "Biceps", "Oshqozon mushagi"], ru: ["Сердечная мышца", "Диафрагма", "Бицепс", "Мышца желудка"], en: ["Cardiac muscle", "Diaphragm", "Biceps", "Stomach muscle"] },
        correctIndex: 1,
        explanation: {
          uz: "Diafragma pastga tushib, ko‘krak qafasini kengaytiradi.",
          ru: "Диафрагма опускается и расширяет грудную клетку.",
          en: "The diaphragm moves down and expands the chest cavity.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Qaysi odat nafas tizimiga zarar yetkazadi?",
          ru: "Какая привычка вредит дыхательной системе?",
          en: "Which habit harms the respiratory system?",
        },
        options: { uz: ["Sport bilan shug‘ullanish", "Chekish", "Toza havoda sayr", "Suv ichish"], ru: ["Занятия спортом", "Курение", "Прогулка на свежем воздухе", "Питьё воды"], en: ["Exercising", "Smoking", "Walking in fresh air", "Drinking water"] },
        correctIndex: 1,
        explanation: {
          uz: "Chekish o‘pka to‘qimasini va havo yo‘llarini zararlaydi.",
          ru: "Курение повреждает ткань лёгких и дыхательные пути.",
          en: "Smoking damages lung tissue and the airways.",
        },
      },
    ],
  },
];
