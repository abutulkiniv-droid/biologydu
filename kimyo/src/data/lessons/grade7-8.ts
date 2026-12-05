import type { Lesson } from "@/lib/content/types";

export const lessonsGrade7to8: Lesson[] = [
  {
    slug: "kimyo-fanga-kirish",
    grade: 7,
    order: 1,
    durationMinutes: 8,
    title: {
      uz: "Kimyo — moddalar haqidagi fan",
      ru: "Химия — наука о веществах",
      en: "Chemistry: the science of substances",
    },
    summary: {
      uz: "Kimyo nimalarni o‘rganadi, modda va uning xossalari nima, kuzatish va tajriba qanday olib boriladi.",
      ru: "Что изучает химия, что такое вещество и его свойства, как проводят наблюдения и опыты.",
      en: "What chemistry studies, what a substance and its properties are, and how observation and experiments work.",
    },
    sections: [
      {
        heading: { uz: "Kimyo nimani o‘rganadi?", ru: "Что изучает химия?", en: "What does chemistry study?" },
        paragraphs: {
          uz: [
            "Kimyo — moddalar, ularning tarkibi, tuzilishi, xossalari va bir-biriga aylanishini o‘rganadigan fan. U fizika bilan birga tabiatshunoslikning asosini tashkil qiladi.",
            "Kimyoviy bilimlar dori ishlab chiqarishda, qishloq xo‘jaligida, oziq-ovqat sanoatida va kundalik hayotda keng qo‘llanadi. Har qanday moddiy narsa kimyoviy nuqtai nazardan tahlil qilinadi.",
          ],
          ru: [
            "Химия — наука о веществах, их составе, строении, свойствах и превращениях друг в друга. Вместе с физикой она составляет основу естествознания.",
            "Химические знания широко применяются в производстве лекарств, сельском хозяйстве, пищевой промышленности и быту. Любой материальный объект можно рассмотреть с химической точки зрения.",
          ],
          en: [
            "Chemistry is the science of substances: their composition, structure, properties and transformations into one another. Together with physics it forms the basis of natural science.",
            "Chemical knowledge is widely used in medicine, agriculture, food production and everyday life. Every material object can be studied from a chemical point of view.",
          ],
        },
      },
      {
        heading: { uz: "Modda va uning xossalari", ru: "Вещество и его свойства", en: "Substances and their properties" },
        paragraphs: {
          uz: [
            "Modda — o‘ziga xos tarkib va xossalarga ega bo‘lgan materiya turi. Suv, temir, osh tuzi va kislorod — turli moddalar, ularning har biri o‘z xossasi bilan ajralib turadi.",
            "Xossalar fizik va kimyoviy bo‘ladi. Rang, zichlik, erish va qaynash harorati fizik xossalar; moddaning boshqa moddaga aylanish qobiliyati kimyoviy xossalardir.",
          ],
          ru: [
            "Вещество — вид материи с определённым составом и свойствами. Вода, железо, поваренная соль и кислород — разные вещества, каждое отличается своими свойствами.",
            "Свойства бывают физическими и химическими. Цвет, плотность, температуры плавления и кипения — физические свойства; способность превращаться в другое вещество — химическое.",
          ],
          en: [
            "A substance is a kind of matter with a definite composition and properties. Water, iron, table salt and oxygen are different substances, each with its own properties.",
            "Properties are physical or chemical. Colour, density, melting and boiling points are physical; the ability to turn into another substance is a chemical property.",
          ],
        },
      },
      {
        heading: { uz: "Kuzatish va tajriba", ru: "Наблюдение и опыт", en: "Observation and experiment" },
        paragraphs: {
          uz: [
            "Olimlar moddalarni kuzatish, o‘lchash va tajriba orqali o‘rganadi. Tajriba paytida faqat bitta sharoit o‘zgartirilib, qolganlari o‘zgarmas saqlanadi.",
            "Laboratoriyada xavfsizlik qat‘iy talab qilinadi: himoya ko‘zoynagi, xalat va qo‘lqop kiying, kimyoviy moddalarni hech qachon tatib ko‘rmang va idishlarni hidsiz tekshirmang.",
          ],
          ru: [
            "Учёные изучают вещества через наблюдение, измерение и опыт. В опыте меняют только одно условие, остальные оставляют неизменными.",
            "В лаборатории обязательна безопасность: надевайте защитные очки, халат и перчатки, никогда не пробуйте химикаты на вкус и не проверяйте ёмкости по запаху.",
          ],
          en: [
            "Scientists study substances through observation, measurement and experiment. In an experiment only one condition is changed while the others stay the same.",
            "Laboratory safety is mandatory: wear goggles, a lab coat and gloves, never taste chemicals, and never identify a container by smell.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Modda", ru: "Вещество", en: "Substance" },
        definition: {
          uz: "O‘ziga xos tarkib va xossalarga ega materiya turi.",
          ru: "Вид материи с определённым составом и свойствами.",
          en: "A kind of matter with a definite composition and properties.",
        },
      },
      {
        term: { uz: "Xossa", ru: "Свойство", en: "Property" },
        definition: {
          uz: "Moddani boshqa moddalardan ajratib turuvchi belgi.",
          ru: "Признак, отличающий вещество от других веществ.",
          en: "A feature that distinguishes a substance from others.",
        },
      },
      {
        term: { uz: "Tajriba", ru: "Опыт", en: "Experiment" },
        definition: {
          uz: "Boshqariladigan sharoitda o‘tkaziladigan ilmiy sinov.",
          ru: "Научное испытание, проводимое в управляемых условиях.",
          en: "A scientific test carried out under controlled conditions.",
        },
      },
    ],
    facts: {
      uz: [
        "Inson tanasining qariyb 60 foizi suvdan iborat — suv ham kimyoviy modda.",
        "Bir tomchi suvda 1,5 sekstilliondan ortiq molekula bo‘ladi.",
      ],
      ru: [
        "Около 60 процентов тела человека состоит из воды — вода тоже химическое вещество.",
        "В одной капле воды содержится более 1,5 секстиллиона молекул.",
      ],
      en: [
        "About 60 percent of the human body is water — water is a chemical substance too.",
        "A single drop of water contains more than 1.5 sextillion molecules.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Kimyo nimani o‘rganadi?",
          ru: "Что изучает химия?",
          en: "What does chemistry study?",
        },
        options: {
          uz: ["Yulduzlar harakati", "Moddalar va ularning aylanishi", "Faqat toshlar", "Iqlim o‘zgarishi"],
          ru: ["Движение звёзд", "Вещества и их превращения", "Только камни", "Изменение климата"],
          en: ["The motion of stars", "Substances and their transformations", "Only rocks", "Climate change"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Kimyo moddalar tarkibi, xossalari va o‘zaro aylanishini o‘rganadi.",
          ru: "Химия изучает состав, свойства и превращения веществ.",
          en: "Chemistry studies the composition, properties and transformations of substances.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Qaysi biri fizik xossaga kiradi?",
          ru: "Что относится к физическим свойствам?",
          en: "Which is a physical property?",
        },
        options: {
          uz: ["Yonish qobiliyati", "Zanglanish", "Qaynash harorati", "Kislota bilan reaksiya"],
          ru: ["Способность гореть", "Ржавление", "Температура кипения", "Реакция с кислотой"],
          en: ["Flammability", "Rusting", "Boiling point", "Reaction with acid"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Qaynash harorati moddaning fizik xossasi hisoblanadi.",
          ru: "Температура кипения — физическое свойство вещества.",
          en: "Boiling point is a physical property of a substance.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Laboratoriyada qaysi qoidaga amal qilish shart?",
          ru: "Какое правило обязательно в лаборатории?",
          en: "Which rule is mandatory in the lab?",
        },
        options: {
          uz: ["Moddalarni tatib ko‘rish", "Himoya ko‘zoynagi taqish", "Idishni hidlash", "Yolg‘iz ishlash"],
          ru: ["Пробовать вещества на вкус", "Надевать защитные очки", "Нюхать ёмкости", "Работать в одиночку"],
          en: ["Tasting substances", "Wearing safety goggles", "Smelling containers", "Working alone"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Himoya ko‘zoynagi ko‘zni tasodifiy tomchilardan himoya qiladi.",
          ru: "Защитные очки защищают глаза от случайных капель.",
          en: "Safety goggles protect the eyes from accidental splashes.",
        },
      },
    ],
  },
  {
    slug: "atomlar-va-elementlar",
    grade: 7,
    order: 2,
    durationMinutes: 9,
    title: {
      uz: "Atomlar va kimyoviy elementlar",
      ru: "Атомы и химические элементы",
      en: "Atoms and chemical elements",
    },
    summary: {
      uz: "Atomning tuzilishi, proton, neytron va elektronlar, kimyoviy element tushunchasi va belgilari.",
      ru: "Строение атома, протоны, нейтроны и электроны, понятие химического элемента и его обозначения.",
      en: "The structure of the atom, protons, neutrons and electrons, and what a chemical element is.",
    },
    sections: [
      {
        heading: { uz: "Atomning tuzilishi", ru: "Строение атома", en: "The structure of the atom" },
        paragraphs: {
          uz: [
            "Atom — moddaning kimyoviy xossalarini saqlovchi eng kichik zarrasi. U musbat zaryadli yadro va uning atrofida harakatlanuvchi manfiy zaryadli elektronlardan tashkil topgan.",
            "Yadroda proton va neytron joylashgan. Protonning zaryadi musbat, neytronning zaryadi yo‘q, elektron esa manfiy. Atomda protonlar soni elektronlar soniga teng bo‘lgani uchun atom butunlay neytraldir.",
          ],
          ru: [
            "Атом — мельчайшая частица вещества, сохраняющая его химические свойства. Он состоит из положительно заряженного ядра и движущихся вокруг него отрицательно заряженных электронов.",
            "В ядре находятся протоны и нейтроны. Протон заряжен положительно, нейтрон не имеет заряда, электрон — отрицательно. Число протонов равно числу электронов, поэтому атом в целом нейтрален.",
          ],
          en: [
            "An atom is the smallest particle of a substance that keeps its chemical properties. It consists of a positively charged nucleus and negatively charged electrons moving around it.",
            "The nucleus contains protons and neutrons. A proton is positively charged, a neutron has no charge, and an electron is negative. The number of protons equals the number of electrons, so the atom as a whole is neutral.",
          ],
        },
      },
      {
        heading: { uz: "Kimyoviy element", ru: "Химический элемент", en: "Chemical element" },
        paragraphs: {
          uz: [
            "Bir xil protonlar soniga ega atomlar turi kimyoviy element deyiladi. Protonlar soni — elementning eng muhim belgisi, u atom raqamini beradi.",
            "Hozirgi kunda 118 ta element ma’lum. Ularning har biri lotin harflaridan iborat belgi bilan yoziladi: vodorod — H, kislorod — O, uglerod — C, temir — Fe.",
          ],
          ru: [
            "Тип атомов с одинаковым числом протонов называется химическим элементом. Число протонов — главный признак элемента, оно определяет его атомный номер.",
            "Сегодня известно 118 элементов. Каждый записывается латинским символом: водород — H, кислород — O, углерод — C, железо — Fe.",
          ],
          en: [
            "A type of atom with the same number of protons is called a chemical element. The proton number is its key feature and defines the atomic number.",
            "118 elements are known today. Each is written with a Latin symbol: hydrogen — H, oxygen — O, carbon — C, iron — Fe.",
          ],
        },
      },
      {
        heading: { uz: "Elementlar qayerda uchraydi?", ru: "Где встречаются элементы?", en: "Where do elements occur?" },
        paragraphs: {
          uz: [
            "Yer po‘stining qariyb yarmini kislorod tashkil qiladi, undan keyin kremniy turadi. Inson tanasining asosiy elementlari — kislorod, uglerod, vodorod va azot.",
            "Elementlar sof holda ham, birikmalar tarkibida ham uchraydi. Suv — vodorod va kislorod birikmasi, osh tuzi — natriy va xlor birikmasi.",
          ],
          ru: [
            "Почти половину земной коры составляет кислород, за ним следует кремний. Главные элементы тела человека — кислород, углерод, водород и азот.",
            "Элементы встречаются и в чистом виде, и в составе соединений. Вода — соединение водорода и кислорода, поваренная соль — натрия и хлора.",
          ],
          en: [
            "Oxygen makes up almost half of the Earth's crust, followed by silicon. The main elements of the human body are oxygen, carbon, hydrogen and nitrogen.",
            "Elements occur both in pure form and inside compounds. Water is a compound of hydrogen and oxygen; table salt is a compound of sodium and chlorine.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Atom", ru: "Атом", en: "Atom" },
        definition: {
          uz: "Elementning kimyoviy xossalarini saqlovchi eng kichik zarrasi.",
          ru: "Мельчайшая частица элемента, сохраняющая его химические свойства.",
          en: "The smallest particle of an element that keeps its chemical properties.",
        },
      },
      {
        term: { uz: "Proton", ru: "Протон", en: "Proton" },
        definition: {
          uz: "Yadrodagi musbat zaryadli zarracha.",
          ru: "Положительно заряженная частица в ядре.",
          en: "A positively charged particle in the nucleus.",
        },
      },
      {
        term: { uz: "Elektron", ru: "Электрон", en: "Electron" },
        definition: {
          uz: "Yadro atrofida harakatlanuvchi manfiy zaryadli zarracha.",
          ru: "Отрицательно заряженная частица, движущаяся вокруг ядра.",
          en: "A negatively charged particle moving around the nucleus.",
        },
      },
      {
        term: { uz: "Atom raqami", ru: "Атомный номер", en: "Atomic number" },
        definition: {
          uz: "Yadrodagi protonlar soni.",
          ru: "Число протонов в ядре.",
          en: "The number of protons in the nucleus.",
        },
      },
    ],
    facts: {
      uz: [
        "Vodorod — eng yengil va koinotda eng ko‘p tarqalgan element.",
        "Atomning katta qismi bo‘sh joydan iborat: yadro hajmi atom hajmining milliarddan bir qismidan kichik.",
      ],
      ru: [
        "Водород — самый лёгкий и самый распространённый элемент во Вселенной.",
        "Большая часть атома — пустое пространство: ядро меньше одной миллиардной части объёма атома.",
      ],
      en: [
        "Hydrogen is the lightest and most abundant element in the universe.",
        "Most of an atom is empty space: the nucleus is less than a billionth of the atom's volume.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Atom yadrosida qanday zarralar bor?",
          ru: "Какие частицы находятся в ядре атома?",
          en: "Which particles are in the atomic nucleus?",
        },
        options: {
          uz: ["Faqat elektronlar", "Proton va neytron", "Faqat protonlar", "Molekulalar"],
          ru: ["Только электроны", "Протоны и нейтроны", "Только протоны", "Молекулы"],
          en: ["Only electrons", "Protons and neutrons", "Only protons", "Molecules"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Yadro proton va neytronlardan tashkil topgan, elektronlar yadro atrofida harakatlanadi.",
          ru: "Ядро состоит из протонов и нейтронов, электроны движутся вокруг ядра.",
          en: "The nucleus is made of protons and neutrons; electrons move around it.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Elementni nima belgilaydi?",
          ru: "Что определяет химический элемент?",
          en: "What defines a chemical element?",
        },
        options: {
          uz: ["Neytronlar soni", "Elektronlarning rangi", "Protonlar soni", "Atomning hajmi"],
          ru: ["Число нейтронов", "Цвет электронов", "Число протонов", "Объём атома"],
          en: ["The number of neutrons", "The colour of electrons", "The number of protons", "The volume of the atom"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Protonlar soni atom raqamini va element turini belgilaydi.",
          ru: "Число протонов определяет атомный номер и тип элемента.",
          en: "The proton number determines the atomic number and the element type.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Kislorodning kimyoviy belgisi qanday?",
          ru: "Каков химический символ кислорода?",
          en: "What is the chemical symbol for oxygen?",
        },
        options: {
          uz: ["H", "O", "C", "Fe"],
          ru: ["H", "O", "C", "Fe"],
          en: ["H", "O", "C", "Fe"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Kislorod lotincha Oxygenium so‘zidan O belgisi bilan yoziladi.",
          ru: "Кислород обозначается символом O от латинского Oxygenium.",
          en: "Oxygen is written O, from the Latin Oxygenium.",
        },
      },
    ],
  },
  {
    slug: "toza-moddalar-va-aralashmalar",
    grade: 7,
    order: 3,
    durationMinutes: 8,
    title: {
      uz: "Toza moddalar va aralashmalar",
      ru: "Чистые вещества и смеси",
      en: "Pure substances and mixtures",
    },
    summary: {
      uz: "Toza moddani aralashmadan farqlash, aralashma turlari va ularni ajratish usullari.",
      ru: "Как отличить чистое вещество от смеси, виды смесей и способы их разделения.",
      en: "How to tell a pure substance from a mixture, the types of mixtures and how to separate them.",
    },
    sections: [
      {
        heading: { uz: "Toza modda", ru: "Чистое вещество", en: "A pure substance" },
        paragraphs: {
          uz: [
            "Toza modda faqat bir turdagi zarrachalardan tashkil topadi va doimiy xossalarga ega. Distillangan suv toza moddaga misol bo‘ladi.",
            "Tabiatda moddalar ko‘pincha aralashma holida uchraydi: havo, dengiz suvi, tuproq — bularning barchasi aralashmalardir.",
          ],
          ru: [
            "Чистое вещество состоит из частиц только одного вида и имеет постоянные свойства. Пример чистого вещества — дистиллированная вода.",
            "В природе вещества чаще встречаются в виде смесей: воздух, морская вода, почва — всё это смеси.",
          ],
          en: [
            "A pure substance consists of only one kind of particle and has constant properties. Distilled water is an example of a pure substance.",
            "In nature substances mostly occur as mixtures: air, sea water and soil are all mixtures.",
          ],
        },
      },
      {
        heading: { uz: "Aralashma turlari", ru: "Виды смесей", en: "Types of mixtures" },
        paragraphs: {
          uz: [
            "Aralashmalar bir jinsli va bir jinsli bo‘lmagan turlarga bo‘linadi. Bir jinsli aralashmada tarkibiy qismlarni ko‘z bilan ajratib bo‘lmaydi, masalan, sho‘r suv.",
            "Bir jinsli bo‘lmagan aralashmada qismlar ko‘rinadi: qum va suv, o‘simlik barglari va suv aralashmasi shundaydir.",
          ],
          ru: [
            "Смеси бывают однородными и неоднородными. В однородной смеси части нельзя различить глазом, например в солёной воде.",
            "В неоднородной смеси части видны: смесь песка с водой или листьев с водой именно такая.",
          ],
          en: [
            "Mixtures are homogeneous or heterogeneous. In a homogeneous mixture the parts cannot be seen, as in salt water.",
            "In a heterogeneous mixture the parts are visible: sand in water or leaves in water are examples.",
          ],
        },
      },
      {
        heading: { uz: "Aralashmalarni ajratish", ru: "Разделение смесей", en: "Separating mixtures" },
        paragraphs: {
          uz: [
            "Aralashmalarni ajratish moddalarning fizik xossalariga asoslanadi. Filtrlash erimaydigan qattiq zarralarni suyuqlikdan ajratadi, bug‘lantirish esa erigan moddani qaytarib oladi.",
            "Distillash qaynash haroratlari har xil bo‘lgan suyuqliklarni ajratadi. Magnit yordamida temir buyumlarni boshqa qattiq moddalardan oson ajratish mumkin.",
          ],
          ru: [
            "Разделение смесей основано на физических свойствах веществ. Фильтрование отделяет нерастворимые твёрдые частицы от жидкости, а выпаривание возвращает растворённое вещество.",
            "Перегонка разделяет жидкости с разными температурами кипения. Магнитом легко отделить железные предметы от других твёрдых веществ.",
          ],
          en: [
            "Separating mixtures relies on physical properties. Filtration removes insoluble solid particles from a liquid, while evaporation recovers a dissolved substance.",
            "Distillation separates liquids with different boiling points. A magnet easily pulls iron objects out of other solids.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Aralashma", ru: "Смесь", en: "Mixture" },
        definition: {
          uz: "Ikki yoki undan ortiq moddalardan tashkil topgan tizim.",
          ru: "Система из двух или более веществ.",
          en: "A system made of two or more substances.",
        },
      },
      {
        term: { uz: "Filtratsiya", ru: "Фильтрование", en: "Filtration" },
        definition: {
          uz: "Qattiq zarralarni suyuqlikdan filtr orqali ajratish.",
          ru: "Отделение твёрдых частиц от жидкости через фильтр.",
          en: "Separating solid particles from a liquid through a filter.",
        },
      },
      {
        term: { uz: "Distillyatsiya", ru: "Перегонка", en: "Distillation" },
        definition: {
          uz: "Qaynash harorati farqiga asoslangan ajratish usuli.",
          ru: "Способ разделения, основанный на разнице температур кипения.",
          en: "A separation method based on different boiling points.",
        },
      },
    ],
    facts: {
      uz: [
        "Dengiz suvidan ichimlik suvi olish uchun distillash usuli qo‘llanadi.",
        "Neft distillash yo‘li bilan benzin, kerosin va dizel yoqilg‘isiga ajratiladi.",
      ],
      ru: [
        "Для получения питьевой воды из морской применяют перегонку.",
        "Перегонкой нефть разделяют на бензин, керосин и дизельное топливо.",
      ],
      en: [
        "Distillation is used to obtain drinking water from sea water.",
        "Refining by distillation separates crude oil into petrol, kerosene and diesel fuel.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Qaysi biri toza modda?",
          ru: "Какое вещество чистое?",
          en: "Which one is a pure substance?",
        },
        options: {
          uz: ["Havo", "Dengiz suvi", "Distillangan suv", "Tuproq"],
          ru: ["Воздух", "Морская вода", "Дистиллированная вода", "Почва"],
          en: ["Air", "Sea water", "Distilled water", "Soil"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Distillangan suv faqat suv molekulalaridan iborat.",
          ru: "Дистиллированная вода состоит только из молекул воды.",
          en: "Distilled water consists only of water molecules.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Qum va suv aralashmasini qanday ajratish mumkin?",
          ru: "Как разделить смесь песка и воды?",
          en: "How can a sand and water mixture be separated?",
        },
        options: {
          uz: ["Magnit bilan", "Filtrlash bilan", "Qaynatish bilan", "Aralashtirish bilan"],
          ru: ["Магнитом", "Фильтрованием", "Кипячением", "Перемешиванием"],
          en: ["With a magnet", "By filtration", "By boiling", "By stirring"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Qum filtrlash orqali suvdan ajraladi.",
          ru: "Песок отделяется от воды фильтрованием.",
          en: "Sand is separated from water by filtration.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Bir jinsli aralashmaga qaysi misol mos?",
          ru: "Какой пример относится к однородной смеси?",
          en: "Which example is a homogeneous mixture?",
        },
        options: {
          uz: ["Sho‘r suv", "Qum va suv", "Yog‘ va suv", "Shag‘al"],
          ru: ["Солёная вода", "Песок и вода", "Масло и вода", "Щебень"],
          en: ["Salt water", "Sand and water", "Oil and water", "Gravel"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Sho‘r suvda tuz zarralari ko‘rinmaydi, aralashma bir jinsli.",
          ru: "В солёной воде частицы соли не видны — смесь однородная.",
          en: "Salt particles are invisible in salt water, so the mixture is homogeneous.",
        },
      },
    ],
  },
  {
    slug: "davriy-qonun",
    grade: 8,
    order: 1,
    durationMinutes: 9,
    title: {
      uz: "Davriy qonun va davriy jadval",
      ru: "Периодический закон и таблица Менделеева",
      en: "The periodic law and the periodic table",
    },
    summary: {
      uz: "Mendeleyev kashfiyoti, jadvalning davr va gruppalari, elementlar xossalarining davriy o‘zgarishi.",
      ru: "Открытие Менделеева, периоды и группы таблицы, периодическое изменение свойств элементов.",
      en: "Mendeleev's discovery, periods and groups of the table, and the periodic change of element properties.",
    },
    sections: [
      {
        heading: { uz: "Davriy qonunning kashf etilishi", ru: "Открытие периодического закона", en: "How the periodic law was discovered" },
        paragraphs: {
          uz: [
            "1869-yilda Dmitriy Mendeleyev elementlarni atom massalari tartibida joylashtirib, ularning xossalari ma’lum tartibda takrorlanishini aniqladi. Bu qonun davriy qonun deb ataladi.",
            "Mendeleyev jadvalda bo‘sh joylarni qoldirib, hali topilmagan elementlarning xossalarini oldindan aytib berdi. Keyinchalik bu elementlar topilganda bashoratlar tasdiqlandi.",
          ],
          ru: [
            "В 1869 году Дмитрий Менделеев расположил элементы по возрастанию атомных масс и обнаружил, что их свойства повторяются в определённом порядке. Этот закон назвали периодическим.",
            "Менделеев оставил в таблице пустые места и заранее предсказал свойства ещё не открытых элементов. Когда эти элементы были найдены, предсказания подтвердились.",
          ],
          en: [
            "In 1869 Dmitri Mendeleev arranged the elements by increasing atomic mass and found that their properties repeat in a definite order. This is the periodic law.",
            "Mendeleev left gaps in his table and predicted the properties of elements not yet discovered. When those elements were found, the predictions were confirmed.",
          ],
        },
      },
      {
        heading: { uz: "Jadvalning tuzilishi", ru: "Строение таблицы", en: "How the table is organised" },
        paragraphs: {
          uz: [
            "Davriy jadvalda gorizontal qatorlar davrlar, vertikal ustunlar gruppalar deyiladi. Hozirgi jadvalda 7 ta davr va 18 ta gruppa mavjud.",
            "Bir davrda chapdan o‘ngga o‘tilganda atom yadrosining zaryadi ortadi, atom radiusi kichrayadi, metallik xossa susayadi.",
          ],
          ru: [
            "В периодической таблице горизонтальные ряды называются периодами, вертикальные столбцы — группами. В современной таблице 7 периодов и 18 групп.",
            "При движении слева направо по периоду заряд ядра растёт, радиус атома уменьшается, металлические свойства ослабевают.",
          ],
          en: [
            "In the periodic table the horizontal rows are periods and the vertical columns are groups. The modern table has 7 periods and 18 groups.",
            "Moving left to right across a period, the nuclear charge increases, the atomic radius decreases and metallic character weakens.",
          ],
        },
      },
      {
        heading: { uz: "Element o‘rnini aniqlash", ru: "Как найти элемент", en: "Locating an element" },
        paragraphs: {
          uz: [
            "Elementning davriy jadvaldagi o‘rnini uning atom raqami belgilaydi. Masalan, natriyning atom raqami 11, u uchinchi davr va birinchi gruppada joylashgan.",
            "Gruppa raqami ko‘pincha elementning eng yuqori valentligini ko‘rsatadi. Bu qoida birikmalar tuzilishini tushunishga yordam beradi.",
          ],
          ru: [
            "Место элемента в таблице определяется его атомным номером. Например, атомный номер натрия — 11: он находится в третьем периоде и первой группе.",
            "Номер группы часто указывает высшую валентность элемента. Это правило помогает понимать строение соединений.",
          ],
          en: [
            "An element's place in the table is set by its atomic number. Sodium has atomic number 11, so it sits in period 3 and group 1.",
            "The group number often shows the highest valence of an element. This rule helps explain the structure of compounds.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Davriy qonun", ru: "Периодический закон", en: "Periodic law" },
        definition: {
          uz: "Elementlar xossalarining atom raqamiga qarab davriy o‘zgarishi.",
          ru: "Периодическое изменение свойств элементов в зависимости от атомного номера.",
          en: "The periodic change of element properties depending on atomic number.",
        },
      },
      {
        term: { uz: "Davr", ru: "Период", en: "Period" },
        definition: {
          uz: "Jadvaldagi gorizontal qator.",
          ru: "Горизонтальный ряд таблицы.",
          en: "A horizontal row of the table.",
        },
      },
      {
        term: { uz: "Gruppa", ru: "Группа", en: "Group" },
        definition: {
          uz: "Jadvaldagi vertikal ustun.",
          ru: "Вертикальный столбец таблицы.",
          en: "A vertical column of the table.",
        },
      },
    ],
    facts: {
      uz: [
        "Mendeleyev yaratgan dastlabki jadvalda 63 ta element bor edi, hozir 118 ta.",
        "Galliy, skandiy va germaniy Mendeleyev bashorat qilgandan keyin topilgan elementlardir.",
      ],
      ru: [
        "В первой таблице Менделеева было 63 элемента, сейчас известно 118.",
        "Галлий, скандий и германий были открыты после того, как Менделеев предсказал их свойства.",
      ],
      en: [
        "Mendeleev's first table had 63 elements; today 118 are known.",
        "Gallium, scandium and germanium were discovered after Mendeleev predicted their properties.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Davriy jadvalni kim yaratgan?",
          ru: "Кто создал периодическую таблицу?",
          en: "Who created the periodic table?",
        },
        options: {
          uz: ["A. Eynshteyn", "D. Mendeleyev", "I. Nyuton", "M. Lomonosov"],
          ru: ["А. Эйнштейн", "Д. Менделеев", "И. Ньютон", "М. Ломоносов"],
          en: ["A. Einstein", "D. Mendeleev", "I. Newton", "M. Lomonosov"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Davriy qonun va jadvalni 1869-yilda Dmitriy Mendeleyev yaratgan.",
          ru: "Периодический закон и таблицу создал Дмитрий Менделеев в 1869 году.",
          en: "Dmitri Mendeleev created the periodic law and table in 1869.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Jadvaldagi vertikal ustun nima deyiladi?",
          ru: "Как называется вертикальный столбец таблицы?",
          en: "What is a vertical column called?",
        },
        options: {
          uz: ["Davr", "Gruppa", "Qator", "Indeks"],
          ru: ["Период", "Группа", "Ряд", "Индекс"],
          en: ["Period", "Group", "Row", "Index"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Vertikal ustunlar gruppalar, gorizontal qatorlar davrlar deyiladi.",
          ru: "Вертикальные столбцы — группы, горизонтальные ряды — периоды.",
          en: "Vertical columns are groups and horizontal rows are periods.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Elementning jadvaldagi o‘rnini nima belgilaydi?",
          ru: "Что определяет положение элемента в таблице?",
          en: "What determines an element's place in the table?",
        },
        options: {
          uz: ["Rangi", "Atom raqami", "Zichligi", "Nomi uzunligi"],
          ru: ["Цвет", "Атомный номер", "Плотность", "Длина названия"],
          en: ["Colour", "Atomic number", "Density", "Name length"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Atom raqami protonlar sonini va element o‘rnini belgilaydi.",
          ru: "Атомный номер определяет число протонов и место элемента.",
          en: "The atomic number sets the proton count and the element's place.",
        },
      },
    ],
  },
  {
    slug: "kimyoviy-boglanish",
    grade: 8,
    order: 2,
    durationMinutes: 9,
    title: {
      uz: "Kimyoviy bog‘lanish",
      ru: "Химическая связь",
      en: "Chemical bonding",
    },
    summary: {
      uz: "Atomlar nima uchun bog‘lanadi, kovalent, ion va metall bog‘lanishlarning farqi.",
      ru: "Почему атомы соединяются, чем отличаются ковалентная, ионная и металлическая связи.",
      en: "Why atoms bond, and how covalent, ionic and metallic bonds differ.",
    },
    sections: [
      {
        heading: { uz: "Atomlar nima uchun bog‘lanadi?", ru: "Почему атомы соединяются?", en: "Why do atoms bond?" },
        paragraphs: {
          uz: [
            "Atomlar tashqi elektron qavatini to‘ldirishga intiladi. Barqaror holatga erishish uchun ular elektronlarni beradi, qabul qiladi yoki bo‘lishadi.",
            "Shu jarayon natijasida kimyoviy bog‘lanish hosil bo‘ladi va atomlar molekula yoki kristall tuzilishga birlashadi.",
          ],
          ru: [
            "Атомы стремятся заполнить внешний электронный слой. Чтобы достичь устойчивого состояния, они отдают, принимают или делят электроны.",
            "В результате возникает химическая связь, и атомы объединяются в молекулу или кристаллическую структуру.",
          ],
          en: [
            "Atoms seek to fill their outer electron shell. To reach a stable state they give away, accept or share electrons.",
            "This creates a chemical bond, and the atoms join into a molecule or a crystal structure.",
          ],
        },
      },
      {
        heading: { uz: "Kovalent va ion bog‘lanish", ru: "Ковалентная и ионная связь", en: "Covalent and ionic bonds" },
        paragraphs: {
          uz: [
            "Kovalent bog‘lanishda atomlar elektronlarni o‘zaro bo‘lishadi. Suv molekulasi va olmosdagi uglerod atomlari shunday bog‘langan.",
            "Ion bog‘lanishda bir atom elektron berib kationga, ikkinchisi qabul qilib anionga aylanadi. Natriy xlorid (osh tuzi) ion kristalidir.",
          ],
          ru: [
            "В ковалентной связи атомы делят электроны. Так связаны атомы в молекуле воды и углерод в алмазе.",
            "В ионной связи один атом отдаёт электроны и становится катионом, другой принимает их и становится анионом. Хлорид натрия (поваренная соль) — ионный кристалл.",
          ],
          en: [
            "In a covalent bond atoms share electrons. Water molecules and the carbon atoms in diamond are bonded this way.",
            "In an ionic bond one atom gives electrons away and becomes a cation, while another accepts them and becomes an anion. Sodium chloride (table salt) is an ionic crystal.",
          ],
        },
      },
      {
        heading: { uz: "Metall bog‘lanish va valentlik", ru: "Металлическая связь и валентность", en: "Metallic bonds and valence" },
        paragraphs: {
          uz: [
            "Metallarda elektronlar umumiy bulut hosil qiladi, shuning uchun metallar tok o‘tkazadi va bolg‘alanadi. Bu metall bog‘lanishdir.",
            "Valentlik — atomning boshqa atomlar bilan bog‘lanish qobiliyati. Vodorodning valentligi bir, kislorodniki ikki, uglerodniki to‘rtga teng.",
          ],
          ru: [
            "В металлах электроны образуют общее облако, поэтому металлы проводят ток и куются. Это металлическая связь.",
            "Валентность — способность атома связываться с другими атомами. У водорода она равна одному, у кислорода — двум, у углерода — четырём.",
          ],
          en: [
            "In metals the electrons form a shared cloud, which is why metals conduct electricity and can be hammered. This is a metallic bond.",
            "Valence is an atom's ability to bond with others. Hydrogen has valence one, oxygen two and carbon four.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Kovalent bog‘lanish", ru: "Ковалентная связь", en: "Covalent bond" },
        definition: {
          uz: "Elektronlarni o‘zaro bo‘lishish natijasidagi bog‘lanish.",
          ru: "Связь, возникающая при обобществлении электронов.",
          en: "A bond formed by sharing electrons.",
        },
      },
      {
        term: { uz: "Ion bog‘lanish", ru: "Ионная связь", en: "Ionic bond" },
        definition: {
          uz: "Qarama-qarshi zaryadli ionlar orasidagi tortishish.",
          ru: "Притяжение между противоположно заряженными ионами.",
          en: "Attraction between oppositely charged ions.",
        },
      },
      {
        term: { uz: "Valentlik", ru: "Валентность", en: "Valence" },
        definition: {
          uz: "Atomning boshqa atomlar bilan bog‘lanish qobiliyati.",
          ru: "Способность атома связываться с другими атомами.",
          en: "An atom's ability to bond with other atoms.",
        },
      },
    ],
    facts: {
      uz: [
        "Olmosda uglerod atomlari kovalent bog‘langan va juda qattiq panjara hosil qiladi.",
        "Metallardagi erkin elektronlar tufayli temir sim elektr tokini yaxshi o‘tkazadi.",
      ],
      ru: [
        "В алмазе атомы углерода связаны ковалентно и образуют очень прочную решётку.",
        "Благодаря свободным электронам железная проволока хорошо проводит ток.",
      ],
      en: [
        "In diamond, carbon atoms are covalently bonded into a very hard lattice.",
        "Free electrons make an iron wire a good conductor of electricity.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Osh tuzida qanday bog‘lanish bor?",
          ru: "Какая связь в поваренной соли?",
          en: "What kind of bond does table salt have?",
        },
        options: {
          uz: ["Kovalent", "Ion", "Metall", "Vodorod"],
          ru: ["Ковалентная", "Ионная", "Металлическая", "Водородная"],
          en: ["Covalent", "Ionic", "Metallic", "Hydrogen"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Natriy kationi va xlor anioni orasida ion bog‘lanish mavjud.",
          ru: "Между катионом натрия и анионом хлора действует ионная связь.",
          en: "An ionic bond holds the sodium cation and chloride anion together.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Kovalent bog‘lanishda atomlar nima qiladi?",
          ru: "Что делают атомы при ковалентной связи?",
          en: "What do atoms do in a covalent bond?",
        },
        options: {
          uz: ["Elektronlarni bo‘lishadi", "Elektronlarni yo‘qotadi", "Faqat birikadi", "Parchalanadi"],
          ru: ["Делят электроны", "Теряют электроны", "Только соединяются", "Распадаются"],
          en: ["Share electrons", "Lose electrons", "Only merge", "Break apart"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Kovalent bog‘lanish elektronlarni umumiy foydalanishga asoslanadi.",
          ru: "Ковалентная связь основана на общем использовании электронов.",
          en: "A covalent bond is based on sharing electrons.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Kislorodning valentligi nechaga teng?",
          ru: "Чему равна валентность кислорода?",
          en: "What is the valence of oxygen?",
        },
        options: {
          uz: ["1", "2", "3", "4"],
          ru: ["1", "2", "3", "4"],
          en: ["1", "2", "3", "4"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Kislorod atomi odatda ikkita bog‘lanish hosil qiladi.",
          ru: "Атом кислорода обычно образует две связи.",
          en: "An oxygen atom usually forms two bonds.",
        },
      },
    ],
  },
  {
    slug: "eritmalar",
    grade: 8,
    order: 3,
    durationMinutes: 8,
    title: {
      uz: "Eritmalar va konsentratsiya",
      ru: "Растворы и концентрация",
      en: "Solutions and concentration",
    },
    summary: {
      uz: "Eritma nima, to‘yingan eritma, konsentratsiya va eritmalarning kundalik hayotdagi ahamiyati.",
      ru: "Что такое раствор, насыщенный раствор, концентрация и значение растворов в жизни.",
      en: "What a solution is, saturated solutions, concentration and why solutions matter in daily life.",
    },
    sections: [
      {
        heading: { uz: "Eritma nima?", ru: "Что такое раствор?", en: "What is a solution?" },
        paragraphs: {
          uz: [
            "Eritma — erituvchi va unda bir tekis taqsimlangan erigan moddadan iborat bir jinsli aralashma. Suv eng ko‘p ishlatiladigan erituvchidir.",
            "Moddaning erishi harorat va maydalanish darajasiga bog‘liq. Ko‘p moddalar issiq suvda sovuq suvga qaraganda tezroq eriydi.",
          ],
          ru: [
            "Раствор — однородная смесь растворителя и равномерно распределённого в нём растворённого вещества. Вода — самый распространённый растворитель.",
            "Растворимость зависит от температуры и степени измельчения. Многие вещества быстрее растворяются в горячей воде, чем в холодной.",
          ],
          en: [
            "A solution is a homogeneous mixture of a solvent and a dissolved substance spread evenly through it. Water is the most common solvent.",
            "Dissolving depends on temperature and particle size. Many substances dissolve faster in hot water than in cold water.",
          ],
        },
      },
      {
        heading: { uz: "Konsentratsiya", ru: "Концентрация", en: "Concentration" },
        paragraphs: {
          uz: [
            "Konsentratsiya eritmadagi modda miqdorini ko‘rsatadi. Eng oddiy usul — massa ulushi: erigan modda massasining butun eritma massasiga nisbati.",
            "Ma’lum haroratda modda yana erimay qo‘ysa, eritma to‘yingan deyiladi. To‘yingan eritma ustida qattiq modda cho‘kib yotishi mumkin.",
          ],
          ru: [
            "Концентрация показывает количество вещества в растворе. Простейший способ — массовая доля: отношение массы растворённого вещества к массе всего раствора.",
            "Если при данной температуре вещество больше не растворяется, раствор называют насыщенным. Над насыщенным раствором может оставаться осадок.",
          ],
          en: [
            "Concentration shows how much substance a solution contains. The simplest measure is mass fraction: the mass of solute divided by the total mass of the solution.",
            "If no more substance dissolves at a given temperature, the solution is saturated. Some solid may remain at the bottom of a saturated solution.",
          ],
        },
      },
      {
        heading: { uz: "Eritmalarning ahamiyati", ru: "Значение растворов", en: "Why solutions matter" },
        paragraphs: {
          uz: [
            "Organizmda barcha muhim jarayonlar eritmalarda kechadi. Qon plazmasi, hujayra suyuqligi va oshqozon shirasi — bularning barchasi eritmalar.",
            "Tibbiyotda fiziologik eritma, qishloq xo‘jaligida o‘g‘it eritmalari, oshxonada sho‘r suv — eritmalarning kundalik misollari.",
          ],
          ru: [
            "Все важные процессы в организме идут в растворах. Плазма крови, клеточная жидкость и желудочный сок — это растворы.",
            "Физиологический раствор в медицине, растворы удобрений в сельском хозяйстве, солёная вода на кухне — примеры растворов.",
          ],
          en: [
            "All key processes in the body take place in solutions. Blood plasma, cell fluid and gastric juice are all solutions.",
            "Saline drips in medicine, fertiliser solutions in farming and salty water in cooking are everyday examples.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Eritma", ru: "Раствор", en: "Solution" },
        definition: {
          uz: "Erituvchi va erigan moddadan iborat bir jinsli aralashma.",
          ru: "Однородная смесь растворителя и растворённого вещества.",
          en: "A homogeneous mixture of a solvent and a dissolved substance.",
        },
      },
      {
        term: { uz: "To‘yingan eritma", ru: "Насыщенный раствор", en: "Saturated solution" },
        definition: {
          uz: "Moddani endi erita olmaydigan eritma.",
          ru: "Раствор, который больше не растворяет вещество.",
          en: "A solution that can no longer dissolve more substance.",
        },
      },
      {
        term: { uz: "Konsentratsiya", ru: "Концентрация", en: "Concentration" },
        definition: {
          uz: "Eritmadagi modda miqdorining ko‘rsatkichi.",
          ru: "Показатель количества вещества в растворе.",
          en: "A measure of how much substance a solution contains.",
        },
      },
    ],
    facts: {
      uz: [
        "20 °C da 1 litr suvda 359 grammgacha osh tuzi eriydi.",
        "Inson qoni plazmasining qariyb 90 foizi suvdan iborat.",
      ],
      ru: [
        "При 20 °C в 1 литре воды растворяется до 359 граммов поваренной соли.",
        "Около 90 процентов плазмы крови человека составляет вода.",
      ],
      en: [
        "At 20 °C, one litre of water dissolves up to 359 grams of table salt.",
        "About 90 percent of human blood plasma is water.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Eritmaning bir jinsli bo‘lishi nimani bildiradi?",
          ru: "Что означает однородность раствора?",
          en: "What does a homogeneous solution mean?",
        },
        options: {
          uz: ["Qismlar ko‘rinadi", "Tarkib bir tekis taqsimlangan", "Faqat suv bor", "Modda cho‘kadi"],
          ru: ["Части видны", "Состав распределён равномерно", "Есть только вода", "Вещество оседает"],
          en: ["Parts are visible", "The composition is evenly spread", "It contains only water", "The substance settles"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Bir jinsli eritmada modda butun hajm bo‘ylab bir tekis taqsimlanadi.",
          ru: "В однородном растворе вещество равномерно распределено по всему объёму.",
          en: "In a homogeneous solution the substance is evenly spread through the whole volume.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "To‘yingan eritma qanday eritma?",
          ru: "Что такое насыщенный раствор?",
          en: "What is a saturated solution?",
        },
        options: {
          uz: ["Moddani ko‘p eritmaydigan", "Faqat qizdirilgan", "Rangsiz eritma", "Cho‘kindisiz eritma"],
          ru: ["Не растворяющий больше вещество", "Только нагретый", "Бесцветный раствор", "Раствор без осадка"],
          en: ["One that cannot dissolve more", "Only a heated one", "A colourless one", "One without sediment"],
        },
        correctIndex: 0,
        explanation: {
          uz: "To‘yingan eritma ma’lum haroratda moddani boshqa erita olmaydi.",
          ru: "Насыщенный раствор при данной температуре больше не растворяет вещество.",
          en: "A saturated solution cannot dissolve more substance at that temperature.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Eng ko‘p ishlatiladigan erituvchi qaysi?",
          ru: "Какой растворитель самый распространённый?",
          en: "Which solvent is the most common?",
        },
        options: {
          uz: ["Benzin", "Suv", "Spirt", "Yog‘"],
          ru: ["Бензин", "Вода", "Спирт", "Масло"],
          en: ["Petrol", "Water", "Alcohol", "Oil"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Suv tabiatda eng ko‘p uchraydigan va eng ko‘p ishlatiladigan erituvchi.",
          ru: "Вода — самый распространённый и самый используемый растворитель.",
          en: "Water is the most abundant and most widely used solvent.",
        },
      },
    ],
  },
];