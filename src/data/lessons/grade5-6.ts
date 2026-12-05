import type { Lesson } from "@/lib/content/types";

export const lessonsGrade5to6: Lesson[] = [
  {
    slug: "tirik-tabiat-belgilari",
    grade: 5,
    order: 1,
    durationMinutes: 8,
    title: {
      uz: "Tirik organizmlarning belgilari",
      ru: "Признаки живых организмов",
      en: "Characteristics of living organisms",
    },
    summary: {
      uz: "Tirik tabiatni jonsiz tabiatdan ajratadigan asosiy jarayonlar: oziqlanish, nafas olish, o‘sish, ko‘payish va boshqalar.",
      ru: "Основные процессы, отличающие живую природу от неживой: питание, дыхание, рост, размножение и другие.",
      en: "The core processes that separate the living world from the non-living: nutrition, respiration, growth, reproduction and more.",
    },
    sections: [
      {
        heading: { uz: "Tirik va jonsiz tabiat", ru: "Живая и неживая природа", en: "Living and non-living nature" },
        paragraphs: {
          uz: [
            "Atrofimizdagi hamma narsa tirik yoki jonsiz tabiatga mansub. Tosh, suv va havo jonsiz; o‘simlik, hayvon, zamburug‘ va inson esa tirik organizmlardir.",
            "Tashqi ko‘rinishga qarab hukm chiqarish xato bo‘ladi. Ba’zi jonsiz narsalar tirikday tuyuladi, ba’zi tirik organizmlar esa harakatsiz ko‘rinadi. Shuning uchun biologlar tiriklikni jarayonlar orqali aniqlaydi.",
          ],
          ru: [
            "Всё вокруг нас относится к живой или неживой природе. Камень, вода и воздух неживые; растение, животное, гриб и человек — живые организмы.",
            "Судить только по внешнему виду ошибочно. Некоторые неживые объекты кажутся живыми, а некоторые живые организмы выглядят неподвижными. Поэтому биологи определяют жизнь по процессам.",
          ],
          en: [
            "Everything around us belongs either to living or non-living nature. Rocks, water and air are non-living; plants, animals, fungi and humans are living organisms.",
            "Judging by appearance alone is misleading. Some non-living things look alive, while some living organisms look motionless. Biologists therefore identify life by the processes an object carries out.",
          ],
        },
      },
      {
        heading: { uz: "Hayotning asosiy belgilari", ru: "Основные признаки жизни", en: "The main signs of life" },
        paragraphs: {
          uz: [
            "Tirik organizmlar oziqlanadi, nafas oladi, moddalar almashinuvini amalga oshiradi, o‘sadi va rivojlanadi, qo‘zg‘atuvchilarga javob beradi, ortiqcha moddalarni ajratadi va ko‘payadi.",
            "Bu jarayonlarning barchasi hujayralarda kechadi. Hujayra — tiriklikning eng kichik tuzilish va funksional birligi. Ko‘p hujayrali organizmlarda hujayralar to‘qimalarni, to‘qimalar organlarni tashkil qiladi.",
          ],
          ru: [
            "Живые организмы питаются, дышат, обмениваются веществами, растут и развиваются, реагируют на раздражители, выделяют продукты обмена и размножаются.",
            "Все эти процессы происходят в клетках. Клетка — наименьшая структурная и функциональная единица жизни. У многоклеточных организмов клетки образуют ткани, а ткани — органы.",
          ],
          en: [
            "Living organisms take in nutrients, respire, carry out metabolism, grow and develop, respond to stimuli, remove waste and reproduce.",
            "All of these processes take place in cells. The cell is the smallest structural and functional unit of life. In multicellular organisms, cells form tissues, and tissues form organs.",
          ],
        },
      },
      {
        heading: { uz: "Biologiya nimani o‘rganadi?", ru: "Что изучает биология?", en: "What does biology study?" },
        paragraphs: {
          uz: [
            "Biologiya — tirik tabiat, uning tuzilishi, funksiyalari, rivojlanishi, kelib chiqishi va bir-biri bilan munosabatlarini o‘rganadigan fan. U botanika, zoologiya, ekologiya va boshqa ko‘plab sohalarga bo‘linadi.",
            "Biologiyada kuzatish, tajriba va o‘lchash asosiy usullardir. Mikroskop yordamida hujayralarni, to‘qimalarni va mayda organizmlarni bevosita kuzatish mumkin.",
          ],
          ru: [
            "Биология — наука о живой природе, её строении, функциях, развитии, происхождении и взаимосвязях. Она делится на ботанику, зоологию, экологию и многие другие области.",
            "Основные методы биологии — наблюдение, эксперимент и измерение. С помощью микроскопа можно напрямую изучать клетки, ткани и мелкие организмы.",
          ],
          en: [
            "Biology is the science of living nature: its structure, functions, development, origins and relationships. It includes botany, zoology, ecology and many other fields.",
            "Observation, experiment and measurement are its main methods. A microscope lets us study cells, tissues and small organisms directly.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Organizm", ru: "Организм", en: "Organism" },
        definition: {
          uz: "Mustaqil yashash qobiliyatiga ega tirik tizim.",
          ru: "Живая система, способная к самостоятельному существованию.",
          en: "A living system capable of independent existence.",
        },
      },
      {
        term: { uz: "Hujayra", ru: "Клетка", en: "Cell" },
        definition: {
          uz: "Tiriklikning eng kichik tuzilish va funksional birligi.",
          ru: "Наименьшая структурная и функциональная единица жизни.",
          en: "The smallest structural and functional unit of life.",
        },
      },
      {
        term: { uz: "Moddalar almashinuvi", ru: "Обмен веществ", en: "Metabolism" },
        definition: {
          uz: "Organizmda kechadigan barcha kimyoviy reaksiyalar majmui.",
          ru: "Совокупность всех химических реакций в организме.",
          en: "The sum of all chemical reactions in an organism.",
        },
      },
      {
        term: { uz: "Ko‘payish", ru: "Размножение", en: "Reproduction" },
        definition: {
          uz: "Organizmlarning o‘ziga o‘xshash yangi avlod qoldirishi.",
          ru: "Способность организмов оставлять потомство, похожее на себя.",
          en: "The ability of organisms to produce offspring of their own kind.",
        },
      },
    ],
    facts: {
      uz: [
        "Baobab daraxti tanasida minglab litr suv saqlaydi — bu qurg‘oqchilikda omon qolishga yordam beradi.",
        "Tardigradlar (suv ayiqlari) qattiq qurg‘oqchilik va sovuqda uzoq vaqt yashashga moslashgan juda mayda hayvonlardir.",
      ],
      ru: [
        "Баобаб запасает в стволе тысячи литров воды — это помогает ему выживать в засуху.",
        "Тихоходки — микроскопические животные, способные долго переживать сильную засуху и холод.",
      ],
      en: [
        "A baobab tree can store thousands of litres of water in its trunk, helping it survive drought.",
        "Tardigrades are microscopic animals able to survive extreme drought and cold for long periods.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Qaysi belgi tirik organizmga xos?",
          ru: "Какой признак характерен для живого организма?",
          en: "Which feature is characteristic of a living organism?",
        },
        options: {
          uz: ["Toshlarning yorilishi", "Suvning bug‘lanishi", "O‘sish va ko‘payish", "Temirning zanglashi"],
          ru: ["Растрескивание камней", "Испарение воды", "Рост и размножение", "Ржавление железа"],
          en: ["Rocks cracking", "Water evaporating", "Growth and reproduction", "Iron rusting"],
        },
        correctIndex: 2,
        explanation: {
          uz: "O‘sish va ko‘payish biotik jarayonlardir; qolganlari fizik-kimyoviy hodisalar.",
          ru: "Рост и размножение — биотические процессы; остальные — физико-химические явления.",
          en: "Growth and reproduction are biological processes; the others are physical or chemical events.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Tiriklikning eng kichik birligi nima?",
          ru: "Какова наименьшая единица жизни?",
          en: "What is the smallest unit of life?",
        },
        options: {
          uz: ["Organ", "To‘qima", "Hujayra", "Molekula"],
          ru: ["Орган", "Ткань", "Клетка", "Молекула"],
          en: ["Organ", "Tissue", "Cell", "Molecule"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Hujayra mustaqil yashay oladigan eng kichik tizimdir.",
          ru: "Клетка — наименьшая система, способная к самостоятельной жизни.",
          en: "The cell is the smallest system capable of independent life.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Biologiya nimani o‘rganadi?",
          ru: "Что изучает биология?",
          en: "What does biology study?",
        },
        options: {
          uz: ["Faqat hayvonlarni", "Tirik tabiatni", "Faqat toshlarni", "Yulduzlarni"],
          ru: ["Только животных", "Живую природу", "Только камни", "Звёзды"],
          en: ["Only animals", "Living nature", "Only rocks", "Stars"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Biologiya tirik organizmlar va ularning o‘zaro munosabatlarini o‘rganadi.",
          ru: "Биология изучает живые организмы и их взаимодействия.",
          en: "Biology studies living organisms and their interactions.",
        },
      },
    ],
  },
  {
    slug: "osimlik-va-hayvonlar",
    grade: 5,
    order: 2,
    durationMinutes: 7,
    title: {
      uz: "O‘simliklar va hayvonlar: o‘xshashlik va farqlar",
      ru: "Растения и животные: сходства и различия",
      en: "Plants and animals: similarities and differences",
    },
    summary: {
      uz: "Ikki katta tirik dunyo — o‘simliklar va hayvonlarning oziqlanishi, tuzilishi va harakatidagi asosiy farqlari.",
      ru: "Два больших мира живой природы — растения и животные: различия в питании, строении и движении.",
      en: "Two great living worlds — plants and animals: the key differences in nutrition, structure and movement.",
    },
    sections: [
      {
        heading: { uz: "Oziqlanishdagi farq", ru: "Различия в питании", en: "A difference in nutrition" },
        paragraphs: {
          uz: [
            "O‘simliklar avtotroflardir: quyosh nuri energiyasidan foydalanib, fotosintez orqali o‘z oziqasini o‘zi ishlab chiqaradi.",
            "Hayvonlar geterotroflardir: ular tayyor organik moddalar bilan oziqlanadi. Shu sababli hayvonlar oziq zanjirida o‘simliklar yoki boshqa hayvonlarga bog‘liq.",
          ],
          ru: [
            "Растения — автотрофы: они сами создают органические вещества в процессе фотосинтеза, используя энергию света.",
            "Животные — гетеротрофы: они питаются готовыми органическими веществами. Поэтому животные в пищевой цепи зависят от растений или других животных.",
          ],
          en: [
            "Plants are autotrophs: they make their own organic food through photosynthesis, using light energy.",
            "Animals are heterotrophs: they feed on ready-made organic matter. That is why animals in a food chain depend on plants or on other animals.",
          ],
        },
      },
      {
        heading: { uz: "Tuzilishdagi farq", ru: "Различия в строении", en: "A difference in structure" },
        paragraphs: {
          uz: [
            "O‘simlik hujayrasi qattiq sellyuloza devor bilan o‘ralgan va xloroplastlarga ega. Hayvon hujayrasida hujayra devori va xloroplast bo‘lmaydi.",
            "O‘simliklarning ko‘pchiligi bir joyda o‘sadi, hayvonlar esa faol harakatlanadi. Ammo ba’zi o‘simliklar ham harakat qiladi: masalan, mimozaning barglari tegilganda yopiladi.",
          ],
          ru: [
            "Клетка растения окружена прочной целлюлозной стенкой и содержит хлоропласты. У животной клетки нет клеточной стенки и хлоропластов.",
            "Большинство растений растёт на одном месте, а животные активно перемещаются. Но некоторые растения тоже двигаются: например, листья мимозы складываются при прикосновении.",
          ],
          en: [
            "A plant cell is surrounded by a rigid cellulose wall and contains chloroplasts. Animal cells have neither a cell wall nor chloroplasts.",
            "Most plants stay rooted in one place, while animals move actively. Yet some plants move too: the leaves of a mimosa fold when touched, for example.",
          ],
        },
      },
      {
        heading: { uz: "Umumiy belgilar", ru: "Общие признаки", en: "Shared features" },
        paragraphs: {
          uz: [
            "O‘simliklar ham, hayvonlar ham hujayralardan tuzilgan, nafas oladi, o‘sadi, ko‘payadi va atrof-muhit o‘zgarishlariga javob beradi.",
            "Zamburug‘lar va bakteriyalar alohida guruhlardir: ular na o‘simlik, na hayvon hisoblanadi. Bu guruhlarni keyingi sinflarda batafsil o‘rganasiz.",
          ],
          ru: [
            "И растения, и животные состоят из клеток, дышат, растут, размножаются и реагируют на изменения среды.",
            "Грибы и бактерии — отдельные группы: они не являются ни растениями, ни животными. Эти группы подробно изучаются в следующих классах.",
          ],
          en: [
            "Both plants and animals are made of cells, respire, grow, reproduce and respond to changes in their environment.",
            "Fungi and bacteria form separate groups: they are neither plants nor animals. You will study them in later grades.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Avtotrof", ru: "Автотроф", en: "Autotroph" },
        definition: {
          uz: "Organik moddalarni o‘zi sintez qiladigan organizm.",
          ru: "Организм, самостоятельно синтезирующий органические вещества.",
          en: "An organism that synthesizes its own organic matter.",
        },
      },
      {
        term: { uz: "Geterotrof", ru: "Гетеротроф", en: "Heterotroph" },
        definition: {
          uz: "Tayyor organik moddalar bilan oziqlanadigan organizm.",
          ru: "Организм, питающийся готовыми органическими веществами.",
          en: "An organism that feeds on ready-made organic matter.",
        },
      },
      {
        term: { uz: "Xlorofill", ru: "Хлорофилл", en: "Chlorophyll" },
        definition: {
          uz: "Yorug‘lik energiyasini yutadigan yashil pigment.",
          ru: "Зелёный пигмент, поглощающий энергию света.",
          en: "The green pigment that absorbs light energy.",
        },
      },
      {
        term: { uz: "Hujayra devori", ru: "Клеточная стенка", en: "Cell wall" },
        definition: {
          uz: "O‘simlik hujayrasini o‘rab turuvchi qattiq qobiq.",
          ru: "Прочная оболочка, окружающая растительную клетку.",
          en: "The rigid outer layer surrounding a plant cell.",
        },
      },
    ],
    facts: {
      uz: [
        "Zamburug‘lar o‘z oziqasini fotosintez orqali yaratmaydi, shuning uchun ular o‘simliklar emas.",
        "Ba’zi yirtqich o‘simliklar, masalan, venus pashshaxo‘ri, hasharotlarni tutib, qo‘shimcha oziq oladi.",
      ],
      ru: [
        "Грибы не создают пищу фотосинтезом, поэтому они не относятся к растениям.",
        "Некоторые хищные растения, например венерина мухоловка, ловят насекомых и получают дополнительное питание.",
      ],
      en: [
        "Fungi do not make food by photosynthesis, which is why they are not plants.",
        "Some carnivorous plants, such as the Venus flytrap, catch insects to obtain extra nutrients.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "O‘simliklar qanday organizmlar?",
          ru: "К какому типу организмов относятся растения?",
          en: "What kind of organisms are plants?",
        },
        options: {
          uz: ["Geterotroflar", "Avtotroflar", "Parazitlar", "Saprotroflar"],
          ru: ["Гетеротрофы", "Автотрофы", "Паразиты", "Сапротрофы"],
          en: ["Heterotrophs", "Autotrophs", "Parasites", "Saprotrophs"],
        },
        correctIndex: 1,
        explanation: {
          uz: "O‘simliklar fotosintez orqali o‘z oziqasini ishlab chiqaradi.",
          ru: "Растения сами производят пищу путём фотосинтеза.",
          en: "Plants produce their own food through photosynthesis.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Hayvon hujayrasida qaysi tuzilma bo‘lmaydi?",
          ru: "Какая структура отсутствует в животной клетке?",
          en: "Which structure is absent in an animal cell?",
        },
        options: {
          uz: ["Yadro", "Membrana", "Xloroplast", "Sitoplazma"],
          ru: ["Ядро", "Мембрана", "Хлоропласт", "Цитоплазма"],
          en: ["Nucleus", "Membrane", "Chloroplast", "Cytoplasm"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Xloroplastlar faqat o‘simlik hujayralariga xos.",
          ru: "Хлоропласты есть только в растительных клетках.",
          en: "Chloroplasts occur only in plant cells.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Zamburug‘lar qaysi guruhga mansub?",
          ru: "К какой группе относятся грибы?",
          en: "To which group do fungi belong?",
        },
        options: {
          uz: ["O‘simliklar", "Hayvonlar", "Alohida guruh", "Bakteriyalar"],
          ru: ["Растения", "Животные", "Отдельная группа", "Бактерии"],
          en: ["Plants", "Animals", "A separate group", "Bacteria"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Zamburug‘lar o‘simlik ham, hayvon ham bo‘lmagan alohida guruhdir.",
          ru: "Грибы — отдельная группа, не являющаяся ни растениями, ни животными.",
          en: "Fungi form a separate group that is neither plant nor animal.",
        },
      },
    ],
  },
  {
    slug: "osimlik-hujayrasi",
    grade: 6,
    order: 1,
    durationMinutes: 9,
    title: {
      uz: "O‘simlik hujayrasining tuzilishi",
      ru: "Строение растительной клетки",
      en: "The structure of a plant cell",
    },
    summary: {
      uz: "Hujayra devori, yadro, xloroplastlar, vakuola va boshqa organoidlarning vazifalari.",
      ru: "Функции клеточной стенки, ядра, хлоропластов, вакуоли и других органоидов.",
      en: "The roles of the cell wall, nucleus, chloroplasts, vacuole and other organelles.",
    },
    sections: [
      {
        heading: { uz: "Hujayra qobig‘i va membrana", ru: "Оболочка и мембрана клетки", en: "Cell wall and membrane" },
        paragraphs: {
          uz: [
            "O‘simlik hujayrasi tashqaridan qalin sellyuloza devori bilan himoyalangan. Bu devor hujayraga mustahkam shakl beradi va uni mexanik zararlanishdan saqlaydi.",
            "Devordan keyin plazmatik membrana joylashgan. U moddalarning hujayra ichiga va tashqarisiga tanlab o‘tishini ta’minlaydi.",
          ],
          ru: [
            "Растительная клетка снаружи окружена прочной целлюлозной стенкой. Она придаёт клетке форму и защищает от механических повреждений.",
            "Под стенкой находится плазматическая мембрана. Она избирательно регулирует поступление веществ в клетку и выведение из неё.",
          ],
          en: [
            "A plant cell is enclosed by a thick cellulose wall that gives it shape and protects it from mechanical damage.",
            "Beneath the wall lies the plasma membrane, which controls the selective passage of substances into and out of the cell.",
          ],
        },
      },
      {
        heading: { uz: "Asosiy organoidlar", ru: "Основные органоиды", en: "The main organelles" },
        paragraphs: {
          uz: [
            "Yadro hujayraning irsiy ma’lumotini saqlaydi va faoliyatini boshqaradi. Sitoplazmada joylashgan mitoxondriyalar energiya ishlab chiqaradi.",
            "Xloroplastlar xlorofill pigmenti tufayli yashil rangga ega va fotosintezni amalga oshiradi. Katta markaziy vakuola suv, shakar va boshqa moddalarni saqlaydi hamda hujayra ichidagi bosimni ushlab turadi.",
          ],
          ru: [
            "Ядро хранит наследственную информацию клетки и управляет её жизнедеятельностью. Митохондрии в цитоплазме производят энергию.",
            "Хлоропласты зелёные благодаря пигменту хлорофиллу и осуществляют фотосинтез. Крупная центральная вакуоль запасает воду, сахара и другие вещества и поддерживает внутреннее давление клетки.",
          ],
          en: [
            "The nucleus stores the cell’s genetic information and controls its activities. Mitochondria in the cytoplasm release energy.",
            "Chloroplasts are green because of chlorophyll and carry out photosynthesis. A large central vacuole stores water, sugars and other substances and maintains internal pressure.",
          ],
        },
      },
      {
        heading: { uz: "Mikroskop ostida kuzatish", ru: "Наблюдение под микроскопом", en: "Observing under a microscope" },
        paragraphs: {
          uz: [
            "Piyoz qobig‘i yupqa qatlamini mikroskopda ko‘rish mumkin: hujayralar bir-biriga yaqin joylashgan to‘rtburchak shakllar sifatida ko‘rinadi.",
            "Hujayra devori, yadro va vakuolani yorug‘lik mikroskopida kuzatish mumkin, xloroplastlarni esa yashil barg hujayralarida yaqqol ko‘rish mumkin.",
          ],
          ru: [
            "Тонкий слой кожицы лука хорошо виден под микроскопом: клетки выглядят как плотно прилегающие друг к другу прямоугольники.",
            "В световой микроскоп можно увидеть клеточную стенку, ядро и вакуоль, а хлоропласты хорошо заметны в клетках зелёного листа.",
          ],
          en: [
            "A thin layer of onion epidermis is easy to see under a microscope: the cells appear as tightly packed rectangles.",
            "With a light microscope you can observe the cell wall, nucleus and vacuole; chloroplasts are clearly visible in green leaf cells.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Organoid", ru: "Органоид", en: "Organelle" },
        definition: {
          uz: "Hujayra ichidagi muayyan vazifani bajaruvchi tuzilma.",
          ru: "Структура внутри клетки, выполняющая определённую функцию.",
          en: "A structure inside a cell that performs a specific function.",
        },
      },
      {
        term: { uz: "Vakuola", ru: "Вакуоль", en: "Vacuole" },
        definition: {
          uz: "Hujayra sharbatini saqlovchi pufaksimon tuzilma.",
          ru: "Пузырьковидная структура, запасающая клеточный сок.",
          en: "A bubble-like structure that stores cell sap.",
        },
      },
      {
        term: { uz: "Xloroplast", ru: "Хлоропласт", en: "Chloroplast" },
        definition: {
          uz: "Fotosintez kechadigan yashil organoid.",
          ru: "Зелёный органоид, в котором идёт фотосинтез.",
          en: "The green organelle where photosynthesis takes place.",
        },
      },
      {
        term: { uz: "Sitoplazma", ru: "Цитоплазма", en: "Cytoplasm" },
        definition: {
          uz: "Hujayra ichidagi yarim suyuq muhit.",
          ru: "Полужидкая внутренняя среда клетки.",
          en: "The jelly-like internal medium of a cell.",
        },
      },
    ],
    facts: {
      uz: [
        "Hujayra vakuolasi ichidagi suv bosimi turgor deb ataladi va o‘simlikning tik turishini ta’minlaydi.",
        "Barg epidermisidagi og‘izchalar (stomata) ochilib-yopilib, gaz almashinuvini boshqaradi.",
      ],
      ru: [
        "Давление воды в вакуоли называется тургорным; оно помогает растению оставаться упругим.",
        "Устьица в кожице листа открываются и закрываются, регулируя газообмен.",
      ],
      en: [
        "The water pressure inside the vacuole is called turgor, and it keeps a plant upright.",
        "Stomata in the leaf epidermis open and close to regulate gas exchange.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "O‘simlik hujayrasida fotosintez qayerda kechadi?",
          ru: "Где в растительной клетке идёт фотосинтез?",
          en: "Where does photosynthesis take place in a plant cell?",
        },
        options: {
          uz: ["Yadroda", "Xloroplastda", "Vakuolada", "Hujayra devorida"],
          ru: ["В ядре", "В хлоропласте", "В вакуоли", "В клеточной стенке"],
          en: ["In the nucleus", "In the chloroplast", "In the vacuole", "In the cell wall"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Xloroplast tarkibida xlorofill bo‘lib, aynan shu yerda fotosintez kechadi.",
          ru: "Хлоропласт содержит хлорофилл, именно в нём идёт фотосинтез.",
          en: "Chloroplasts contain chlorophyll, and photosynthesis happens inside them.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Hujayraga shakl beruvchi tuzilma qaysi?",
          ru: "Какая структура придаёт клетке форму?",
          en: "Which structure gives the cell its shape?",
        },
        options: {
          uz: ["Yadro", "Hujayra devori", "Ribosoma", "Membrana"],
          ru: ["Ядро", "Клеточная стенка", "Рибосома", "Мембрана"],
          en: ["Nucleus", "Cell wall", "Ribosome", "Membrane"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Qattiq sellyuloza devori hujayraga shakl va mustahkamlik beradi.",
          ru: "Прочная целлюлозная стенка придаёт клетке форму и прочность.",
          en: "The rigid cellulose wall gives the cell shape and strength.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Qaysi organoid irsiy axborotni saqlaydi?",
          ru: "Какой органоид хранит наследственную информацию?",
          en: "Which organelle stores genetic information?",
        },
        options: {
          uz: ["Vakuola", "Yadro", "Xloroplast", "Sitoplazma"],
          ru: ["Вакуоль", "Ядро", "Хлоропласт", "Цитоплазма"],
          en: ["Vacuole", "Nucleus", "Chloroplast", "Cytoplasm"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Yadroda xromosomalar joylashgan bo‘lib, ular irsiy axborotni saqlaydi.",
          ru: "В ядре находятся хромосомы, хранящие наследственную информацию.",
          en: "The nucleus contains chromosomes, which store genetic information.",
        },
      },
    ],
  },
  {
    slug: "fotosintez",
    grade: 6,
    order: 2,
    durationMinutes: 10,
    title: { uz: "Fotosintez", ru: "Фотосинтез", en: "Photosynthesis" },
    summary: {
      uz: "O‘simliklar quyosh energiyasini qanday qilib organik modda energiyasiga aylantiradi.",
      ru: "Как растения превращают энергию солнца в энергию органических веществ.",
      en: "How plants convert sunlight into the energy of organic molecules.",
    },
    sections: [
      {
        heading: { uz: "Fotosintez tenglamasi", ru: "Уравнение фотосинтеза", en: "The photosynthesis equation" },
        paragraphs: {
          uz: [
            "Fotosintez — yorug‘lik energiyasi hisobiga karbonat angidrid va suvdan organik modda (glyukoza) hamda kislorod hosil bo‘lish jarayoni.",
            "Umumiy tenglama: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Jarayon xloroplastlarda kechadi va xlorofill yorug‘likni yutadi.",
          ],
          ru: [
            "Фотосинтез — процесс образования органического вещества (глюкозы) и кислорода из углекислого газа и воды за счёт энергии света.",
            "Общее уравнение: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Процесс идёт в хлоропластах, а хлорофилл поглощает свет.",
          ],
          en: [
            "Photosynthesis is the process in which carbon dioxide and water are used, with light energy, to produce an organic molecule (glucose) and oxygen.",
            "The overall equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. It takes place in chloroplasts, and chlorophyll absorbs the light.",
          ],
        },
      },
      {
        heading: { uz: "Yorug‘lik va qorong‘ilik bosqichlari", ru: "Световая и темновая фазы", en: "Light and dark stages" },
        paragraphs: {
          uz: [
            "Yorug‘lik bosqichida suv molekulalari ajraladi (fotoliz), kislorod ajralib chiqadi va energiya boy molekulalar hosil bo‘ladi.",
            "Qorong‘ilik bosqichida (Kalvin sikli) bu energiya ishlatilib, karbonat angidriddan glyukoza sintezlanadi. Bu bosqich yorug‘likda ham to‘xtamaydi, faqat bevosita yorug‘lik talab qilmaydi.",
          ],
          ru: [
            "В световой фазе молекулы воды расщепляются (фотолиз), выделяется кислород, а также образуются богатые энергией молекулы.",
            "В темновой фазе (цикл Кальвина) эта энергия используется для синтеза глюкозы из углекислого газа. Фаза не останавливается на свету — она лишь не требует света напрямую.",
          ],
          en: [
            "In the light stage, water molecules are split (photolysis), oxygen is released, and energy-rich molecules are produced.",
            "In the dark stage (the Calvin cycle), that energy is used to build glucose from carbon dioxide. It does not stop in daylight — it simply does not require light directly.",
          ],
        },
      },
      {
        heading: { uz: "Fotosintezning ahamiyati", ru: "Значение фотосинтеза", en: "Why photosynthesis matters" },
        paragraphs: {
          uz: [
            "Fotosintez Yer atmosferasidagi kislorodning asosiy manbai va oziq zanjirlarining boshlanishidir. Okean fitoplanktoni ham global kislorod ishlab chiqarishda katta rol o‘ynaydi.",
            "Yorug‘lik, karbonat angidrid miqdori va harorat fotosintez tezligini cheklovchi omillar hisoblanadi. O‘simliklar kechasi ham nafas oladi va kislorod iste’mol qiladi, ammo fotosintez faqat yorug‘likda boradi.",
          ],
          ru: [
            "Фотосинтез — главный источник кислорода в атмосфере Земли и начало пищевых цепей. Океанский фитопланктон также играет большую роль в глобальном производстве кислорода.",
            "Свет, содержание углекислого газа и температура — ограничивающие факторы скорости фотосинтеза. Ночью растения тоже дышат и потребляют кислород, но фотосинтез идёт только на свету.",
          ],
          en: [
            "Photosynthesis is the main source of oxygen in Earth’s atmosphere and the starting point of food chains. Ocean phytoplankton also plays a major role in global oxygen production.",
            "Light, carbon dioxide concentration and temperature are limiting factors for photosynthesis. Plants respire at night too and consume oxygen, but photosynthesis only happens in light.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Fotosintez", ru: "Фотосинтез", en: "Photosynthesis" },
        definition: {
          uz: "Yorug‘lik energiyasidan foydalanib organik modda sintezlash.",
          ru: "Синтез органических веществ с использованием энергии света.",
          en: "The synthesis of organic matter using light energy.",
        },
      },
      {
        term: { uz: "Glyukoza", ru: "Глюкоза", en: "Glucose" },
        definition: {
          uz: "Fotosintez natijasida hosil bo‘ladigan oddiy shakar.",
          ru: "Простой сахар, образующийся в результате фотосинтеза.",
          en: "A simple sugar produced by photosynthesis.",
        },
      },
      {
        term: { uz: "Stomata", ru: "Устьица", en: "Stomata" },
        definition: {
          uz: "Bargda gaz almashinuvini ta’minlovchi mayda teshiklar.",
          ru: "Мелкие отверстия в листе, обеспечивающие газообмен.",
          en: "Small pores in a leaf that allow gas exchange.",
        },
      },
      {
        term: { uz: "Fotoliz", ru: "Фотолиз", en: "Photolysis" },
        definition: {
          uz: "Yorug‘lik ta’sirida suvning ajralishi.",
          ru: "Расщепление воды под действием света.",
          en: "The splitting of water under the influence of light.",
        },
      },
    ],
    facts: {
      uz: [
        "Fotosintez natijasida hosil bo‘lgan kislorod suv molekulasidan ajralib chiqadi, karbonat angidriddan emas.",
        "Okean fitoplanktoni Yer kislorodining katta qismini ishlab chiqarishda ishtirok etadi.",
      ],
      ru: [
        "Кислород при фотосинтезе образуется из воды, а не из углекислого газа.",
        "Океанский фитопланктон участвует в производстве значительной части кислорода Земли.",
      ],
      en: [
        "The oxygen released in photosynthesis comes from water molecules, not from carbon dioxide.",
        "Ocean phytoplankton contributes a large share of Earth’s oxygen production.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Fotosintezda qaysi gaz yutiladi?",
          ru: "Какой газ поглощается при фотосинтезе?",
          en: "Which gas is taken in during photosynthesis?",
        },
        options: {
          uz: ["Kislorod", "Azot", "Karbonat angidrid", "Vodorod"],
          ru: ["Кислород", "Азот", "Углекислый газ", "Водород"],
          en: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Fotosintezda karbonat angidrid yutilib, kislorod ajraladi.",
          ru: "При фотосинтезе поглощается углекислый газ и выделяется кислород.",
          en: "Photosynthesis takes in carbon dioxide and releases oxygen.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Fotosintez qaysi organoidda kechadi?",
          ru: "В каком органоиде идёт фотосинтез?",
          en: "In which organelle does photosynthesis occur?",
        },
        options: {
          uz: ["Mitoxondriya", "Xloroplast", "Yadro", "Vakuola"],
          ru: ["Митохондрия", "Хлоропласт", "Ядро", "Вакуоль"],
          en: ["Mitochondrion", "Chloroplast", "Nucleus", "Vacuole"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Xloroplastda xlorofill va fotosintez fermentlari joylashgan.",
          ru: "В хлоропласте находятся хлорофилл и ферменты фотосинтеза.",
          en: "Chloroplasts contain chlorophyll and the enzymes of photosynthesis.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Fotosintez natijasida qanday modda hosil bo‘ladi?",
          ru: "Какое вещество образуется в результате фотосинтеза?",
          en: "Which substance is produced by photosynthesis?",
        },
        options: {
          uz: ["Oqsil", "Glyukoza", "Yog‘", "Tuz"],
          ru: ["Белок", "Глюкоза", "Жир", "Соль"],
          en: ["Protein", "Glucose", "Fat", "Salt"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Fotosintezning asosiy organik mahsuloti glyukozadir.",
          ru: "Основной органический продукт фотосинтеза — глюкоза.",
          en: "The main organic product of photosynthesis is glucose.",
        },
      },
    ],
  },
];
