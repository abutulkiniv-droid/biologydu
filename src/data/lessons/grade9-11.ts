import type { Lesson } from "@/lib/content/types";

export const lessonsGrade9to11: Lesson[] = [
  {
    slug: "hujayra-tuzilishi",
    grade: 9,
    order: 1,
    durationMinutes: 11,
    title: { uz: "Hujayra tuzilishi va organoidlar", ru: "Строение клетки и органоиды", en: "Cell structure and organelles" },
    summary: {
      uz: "Hujayra nazariyasi, membrana tuzilishi, asosiy organoidlar va prokariot bilan eukariot farqi.",
      ru: "Клеточная теория, строение мембраны, основные органоиды и отличие прокариот от эукариот.",
      en: "Cell theory, membrane structure, key organelles and the difference between prokaryotes and eukaryotes.",
    },
    sections: [
      {
        heading: { uz: "Hujayra nazariyasi", ru: "Клеточная теория", en: "Cell theory" },
        paragraphs: {
          uz: [
            "Hujayra nazariyasiga ko‘ra, barcha tirik organizmlar hujayralardan tuzilgan, yangi hujayralar mavjud hujayralarning bo‘linishidan hosil bo‘ladi va hujayra organizmning tuzilish hamda funksional birligidir.",
            "Prokariotlar (bakteriyalar va arxeyalar) yadroga ega emas; ularning DNKsi sitoplazmada joylashgan. Eukariotlarda (o‘simlik, hayvon, zamburug‘) yadro membrana bilan o‘ralgan.",
          ],
          ru: [
            "Согласно клеточной теории, все живые организмы состоят из клеток, новые клетки образуются делением существующих, а клетка — структурная и функциональная единица организма.",
            "Прокариоты (бактерии и археи) не имеют ядра: их ДНК находится в цитоплазме. У эукариот (растения, животные, грибы) ядро окружено мембраной.",
          ],
          en: [
            "Cell theory states that all living organisms are made of cells, new cells arise from the division of existing cells, and the cell is the structural and functional unit of life.",
            "Prokaryotes (bacteria and archaea) have no nucleus; their DNA lies in the cytoplasm. Eukaryotes (plants, animals, fungi) have a membrane-bound nucleus.",
          ],
        },
      },
      {
        heading: { uz: "Plazmatik membrana", ru: "Плазматическая мембрана", en: "The plasma membrane" },
        paragraphs: {
          uz: [
            "Membrana ikki qavat fosfolipiddan va oqsil molekulalaridan tuzilgan. U tanlab o‘tkazuvchanlik xususiyatiga ega: ba’zi moddalar erkin o‘tadi, boshqalari esa maxsus oqsil kanallar orqali.",
            "Diffuziya moddalarning ko‘p konsentratsiyali joydan kam konsentratsiyali joyga o‘tishidir. Osmoz — suvning yarim o‘tkazuvchan membrana orqali diffuziyasi.",
          ],
          ru: [
            "Мембрана состоит из двойного слоя фосфолипидов и белков. Она избирательно проницаема: одни вещества проходят свободно, другие — через специальные белковые каналы.",
            "Диффузия — переход веществ из области высокой концентрации в область низкой. Осмос — диффузия воды через полупроницаемую мембрану.",
          ],
          en: [
            "The membrane is built from a phospholipid bilayer and proteins. It is selectively permeable: some substances pass freely, others only through specific protein channels.",
            "Diffusion is the movement of substances from high to low concentration. Osmosis is the diffusion of water across a semi-permeable membrane.",
          ],
        },
      },
      {
        heading: { uz: "Asosiy organoidlar", ru: "Основные органоиды", en: "Key organelles" },
        paragraphs: {
          uz: [
            "Yadro irsiy axborotni saqlaydi va oqsil sintezini boshqaradi. Ribosomalar oqsil sintezlaydi; donador endoplazmatik to‘r oqsillarni, silliqi esa lipidlarni ishlab chiqarishda ishtirok etadi.",
            "Mitoxondriyalar kislorodli nafas orqali ATF shaklida energiya ishlab chiqaradi. Golji apparati moddalarni qayta ishlaydi va qadoqlaydi, lizosomalar esa parchalash vazifasini bajaradi.",
          ],
          ru: [
            "Ядро хранит наследственную информацию и управляет синтезом белков. Рибосомы синтезируют белок; шероховатая эндоплазматическая сеть участвует в синтезе белков, гладкая — липидов.",
            "Митохондрии производят энергию в виде АТФ в процессе кислородного дыхания. Аппарат Гольджи обрабатывает и упаковывает вещества, лизосомы выполняют расщепление.",
          ],
          en: [
            "The nucleus stores genetic information and controls protein synthesis. Ribosomes make proteins; rough endoplasmic reticulum supports protein production, while the smooth form handles lipids.",
            "Mitochondria release energy as ATP through aerobic respiration. The Golgi apparatus processes and packages substances, and lysosomes carry out breakdown.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Prokariot", ru: "Прокариот", en: "Prokaryote" },
        definition: {
          uz: "Yadrosi membrana bilan o‘ralmagan hujayra.",
          ru: "Клетка без ядра, окружённого мембраной.",
          en: "A cell whose nucleus is not enclosed by a membrane.",
        },
      },
      {
        term: { uz: "Mitoxondriya", ru: "Митохондрия", en: "Mitochondrion" },
        definition: {
          uz: "ATF ko‘rinishida energiya ishlab chiqaruvchi organoid.",
          ru: "Органоид, производящий энергию в виде АТФ.",
          en: "The organelle that produces energy as ATP.",
        },
      },
      {
        term: { uz: "Ribosoma", ru: "Рибосома", en: "Ribosome" },
        definition: {
          uz: "Oqsil sintezi kechadigan tuzilma.",
          ru: "Структура, в которой идёт синтез белка.",
          en: "The structure where proteins are synthesized.",
        },
      },
      {
        term: { uz: "Osmoz", ru: "Осмос", en: "Osmosis" },
        definition: {
          uz: "Suvning yarim o‘tkazuvchan membrana orqali diffuziyasi.",
          ru: "Диффузия воды через полупроницаемую мембрану.",
          en: "The diffusion of water through a semi-permeable membrane.",
        },
      },
    ],
    facts: {
      uz: [
        "Mitoxondriyalarning o‘z DNKsi bor va ular ona organizmidan meros bo‘lib o‘tadi.",
        "Sutemizuvchilarning yetuk eritrotsitlarida yadro bo‘lmaydi, shuning uchun ular kislorod tashishga moslashgan.",
      ],
      ru: [
        "У митохондрий есть собственная ДНК, и они наследуются по материнской линии.",
        "Зрелые эритроциты млекопитающих не имеют ядра, что позволяет им лучше переносить кислород.",
      ],
      en: [
        "Mitochondria have their own DNA and are inherited from the mother.",
        "Mature mammalian red blood cells have no nucleus, an adaptation for carrying oxygen.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Prokariotlarning asosiy xususiyati nima?",
          ru: "Какова главная особенность прокариот?",
          en: "What is the main feature of prokaryotes?",
        },
        options: { uz: ["Yadro membrana bilan o‘ralgan", "Yadro yo‘q", "Xloroplast bor", "Ko‘p hujayrali"], ru: ["Ядро окружено мембраной", "Нет ядра", "Есть хлоропласт", "Многоклеточные"], en: ["Nucleus enclosed by a membrane", "No nucleus", "Has chloroplasts", "Multicellular"] },
        correctIndex: 1,
        explanation: {
          uz: "Prokariotlarda haqiqiy yadro bo‘lmaydi; DNK sitoplazmada joylashgan.",
          ru: "У прокариот нет настоящего ядра; ДНК находится в цитоплазме.",
          en: "Prokaryotes lack a true nucleus; their DNA lies in the cytoplasm.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Energiya qaysi organoidda ATF shaklida ishlab chiqariladi?",
          ru: "В каком органоиде энергия производится в виде АТФ?",
          en: "In which organelle is energy produced as ATP?",
        },
        options: { uz: ["Yadro", "Ribosoma", "Mitoxondriya", "Vakuola"], ru: ["Ядро", "Рибосома", "Митохондрия", "Вакуоль"], en: ["Nucleus", "Ribosome", "Mitochondrion", "Vacuole"] },
        correctIndex: 2,
        explanation: {
          uz: "Mitoxondriyalarda kislorodli nafas natijasida ATF hosil bo‘ladi.",
          ru: "В митохондриях в результате кислородного дыхания образуется АТФ.",
          en: "Mitochondria produce ATP through aerobic respiration.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Oqsil qayerda sintezlanadi?",
          ru: "Где синтезируется белок?",
          en: "Where is protein synthesized?",
        },
        options: { uz: ["Lizosomada", "Ribosomada", "Golji apparatida", "Membranada"], ru: ["В лизосоме", "В рибосоме", "В аппарате Гольджи", "В мембране"], en: ["In the lysosome", "In the ribosome", "In the Golgi apparatus", "In the membrane"] },
        correctIndex: 1,
        explanation: {
          uz: "Ribosomalar mRNK axboroti asosida oqsil yig‘adi.",
          ru: "Рибосомы собирают белок на основе информации мРНК.",
          en: "Ribosomes assemble proteins using information from mRNA.",
        },
      },
    ],
  },
  {
    slug: "dnk-va-irsiyat",
    grade: 9,
    order: 2,
    durationMinutes: 12,
    title: { uz: "DNK va irsiyat", ru: "ДНК и наследственность", en: "DNA and heredity" },
    summary: {
      uz: "DNK tuzilishi, replikatsiya, oqsil sintezi va irsiyatning asosiy qonuniyatlari.",
      ru: "Строение ДНК, репликация, синтез белка и основные закономерности наследственности.",
      en: "DNA structure, replication, protein synthesis and the basic principles of inheritance.",
    },
    sections: [
      {
        heading: { uz: "DNK tuzilishi", ru: "Строение ДНК", en: "The structure of DNA" },
        paragraphs: {
          uz: [
            "DNK ikki spiraldan iborat bo‘lib, u nukleotidlardan tuzilgan. Har bir nukleotid azotli asos, dezoksiriboza shakari va fosfat qoldig‘idan iborat.",
            "Azotli asoslar adenin (A), timin (T), guanin (G) va sitozin (C)dir. Ular bir-biri bilan A–T va G–C qoidasi bo‘yicha juftlashadi, bu esa DNKning ikki zanjirini barqaror ushlab turadi.",
          ],
          ru: [
            "ДНК состоит из двух спиралей, построенных из нуклеотидов. Каждый нуклеотид включает азотистое основание, сахар дезоксирибозу и остаток фосфата.",
            "Азотистые основания — аденин (A), тимин (T), гуанин (G) и цитозин (C). Они соединяются по правилу A–T и G–C, что удерживает две цепи ДНК вместе.",
          ],
          en: [
            "DNA consists of two strands built from nucleotides. Each nucleotide has a nitrogenous base, the sugar deoxyribose and a phosphate group.",
            "The bases are adenine (A), thymine (T), guanine (G) and cytosine (C). They pair as A–T and G–C, holding the two strands together.",
          ],
        },
      },
      {
        heading: { uz: "Replikatsiya va oqsil sintezi", ru: "Репликация и синтез белка", en: "Replication and protein synthesis" },
        paragraphs: {
          uz: [
            "Hujayra bo‘linishidan oldin DNK ikki barobar ko‘payadi — bu replikatsiya. Har bir yangi hujayra DNKning bitta eski va bitta yangi zanjirini oladi.",
            "Oqsil sintezi ikki bosqichda boradi: transkripsiyada DNKdan mRNK nusxasi olinadi, translatsiyada esa ribosomada mRNK axboroti bo‘yicha aminokislotalar ketma-ketligi yig‘iladi.",
          ],
          ru: [
            "Перед делением клетки ДНК удваивается — это репликация. Каждая новая клетка получает одну старую и одну новую цепь ДНК.",
            "Синтез белка проходит в два этапа: при транскрипции с ДНК снимается копия мРНК, а при трансляции на рибосоме собирается последовательность аминокислот по информации мРНК.",
          ],
          en: [
            "Before a cell divides, its DNA is copied — this is replication. Each new cell receives one old and one new DNA strand.",
            "Protein synthesis happens in two stages: transcription makes an mRNA copy from DNA, and translation builds a chain of amino acids on the ribosome according to that mRNA.",
          ],
        },
      },
      {
        heading: { uz: "Genetika asoslari", ru: "Основы генетики", en: "Foundations of genetics" },
        paragraphs: {
          uz: [
            "Gen — DNKning ma’lum oqsil yoki belgi uchun javob beruvchi bo‘limi. Allel — bitta genning turli shakli. Genotip organizmning irsiy tuzilishi, fenotip esa kuzatiladigan belgilari majmuidir.",
            "Gregor Mendel no‘xat o‘simligida belgilarning avloddan-avlodga o‘tishini o‘rgangan. Uning qonunlari dominantlylik, ajralish va mustaqil taqsimlanishni tushuntiradi.",
          ],
          ru: [
            "Ген — участок ДНК, отвечающий за определённый белок или признак. Аллель — вариант одного гена. Генотип — наследственная структура организма, фенотип — совокупность наблюдаемых признаков.",
            "Грегор Мендель изучал наследование признаков у гороха. Его законы объясняют доминирование, расщепление и независимое распределение признаков.",
          ],
          en: [
            "A gene is a section of DNA that codes for a particular protein or trait. An allele is a variant of a gene. Genotype is an organism’s genetic makeup; phenotype is its observable traits.",
            "Gregor Mendel studied inheritance in pea plants. His laws explain dominance, segregation and independent assortment.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "DNK", ru: "ДНК", en: "DNA" },
        definition: {
          uz: "Irsiy axborotni saqlovchi ikki zanjirli molekula.",
          ru: "Двухцепочечная молекула, хранящая наследственную информацию.",
          en: "The double-stranded molecule that stores genetic information.",
        },
      },
      {
        term: { uz: "Gen", ru: "Ген", en: "Gene" },
        definition: {
          uz: "DNKning belgi yoki oqsil uchun javob beruvchi bo‘limi.",
          ru: "Участок ДНК, отвечающий за признак или белок.",
          en: "A DNA section responsible for a trait or protein.",
        },
      },
      {
        term: { uz: "Allel", ru: "Аллель", en: "Allele" },
        definition: {
          uz: "Bitta genning muqobil shakli.",
          ru: "Альтернативная форма одного гена.",
          en: "An alternative form of a gene.",
        },
      },
      {
        term: { uz: "Fenotip", ru: "Фенотип", en: "Phenotype" },
        definition: {
          uz: "Organizmning kuzatiladigan belgilari majmui.",
          ru: "Совокупность наблюдаемых признаков организма.",
          en: "The set of observable traits of an organism.",
        },
      },
    ],
    facts: {
      uz: [
        "Inson genomida taxminan 3 milliard azotli asos jufti bor.",
        "Bir xil egizaklar genotipi deyarli bir xil bo‘lsa-da, muhit ta’sirida fenotiplari farq qilishi mumkin.",
      ],
      ru: [
        "В геноме человека около 3 миллиардов пар азотистых оснований.",
        "У однояйцевых близнецов почти одинаковый генотип, но под влиянием среды фенотипы могут различаться.",
      ],
      en: [
        "The human genome contains about 3 billion base pairs.",
        "Identical twins have almost the same genotype, yet their phenotypes can differ because of the environment.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "DNKda adenin qaysi asos bilan juftlashadi?",
          ru: "С каким основанием в ДНК соединяется аденин?",
          en: "Which base pairs with adenine in DNA?",
        },
        options: { uz: ["Guanin", "Sitozin", "Timin", "Urasil"], ru: ["Гуанин", "Цитозин", "Тимин", "Урацил"], en: ["Guanine", "Cytosine", "Thymine", "Uracil"] },
        correctIndex: 2,
        explanation: {
          uz: "DNKda A–T, G–C juftlashadi.",
          ru: "В ДНК пары образуются как A–T и G–C.",
          en: "In DNA, A pairs with T and G pairs with C.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "mRNK qaysi bosqichda hosil bo‘ladi?",
          ru: "На каком этапе образуется мРНК?",
          en: "At which stage is mRNA produced?",
        },
        options: { uz: ["Transkripsiya", "Translatsiya", "Replikatsiya", "Diffuziya"], ru: ["Транскрипция", "Трансляция", "Репликация", "Диффузия"], en: ["Transcription", "Translation", "Replication", "Diffusion"] },
        correctIndex: 0,
        explanation: {
          uz: "Transkripsiyada DNKdan mRNK nusxasi olinadi.",
          ru: "При транскрипции с ДНК снимается копия мРНК.",
          en: "Transcription makes an mRNA copy from DNA.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Fenotip nima?",
          ru: "Что такое фенотип?",
          en: "What is a phenotype?",
        },
        options: {
          uz: ["Irsiy tuzilish", "Kuzatiladigan belgilar", "Xromosoma soni", "DNK zanjiri"],
          ru: ["Наследственная структура", "Наблюдаемые признаки", "Число хромосом", "Цепь ДНК"],
          en: ["Genetic makeup", "Observable traits", "Chromosome number", "DNA strand"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Fenotip — genotip va muhit ta’sirida shakllangan tashqi belgilar.",
          ru: "Фенотип — внешние признаки, сформированные генотипом и средой.",
          en: "Phenotype is the set of traits shaped by genotype and environment.",
        },
      },
    ],
  },
  {
    slug: "evolyutsiya",
    grade: 10,
    order: 1,
    durationMinutes: 11,
    title: { uz: "Evolyutsiya va tabiiy tanlanish", ru: "Эволюция и естественный отбор", en: "Evolution and natural selection" },
    summary: {
      uz: "Evolyutsiya dalillari, tabiiy tanlanish mexanizmi va turning paydo bo‘lishi.",
      ru: "Доказательства эволюции, механизм естественного отбора и видообразование.",
      en: "Evidence for evolution, the mechanism of natural selection and how new species arise.",
    },
    sections: [
      {
        heading: { uz: "Evolyutsiya dalillari", ru: "Доказательства эволюции", en: "Evidence for evolution" },
        paragraphs: {
          uz: [
            "Evolyutsiya — populyatsiyalarning avlodlar davomida irsiy o‘zgarishga uchrashi. Bunga qazilma qoldiqlar, qiyosiy anatomiya, molekulyar biologiya va embriologiya dalillar keltiradi.",
            "Gomolog organlar kelib chiqishi bir xil, vazifasi turlicha bo‘lishi mumkin. Masalan, inson qo‘li, qush qanoti va kit suzgichi suyak tuzilishi jihatidan o‘xshash.",
          ],
          ru: [
            "Эволюция — наследственное изменение популяций из поколения в поколение. Её подтверждают ископаемые находки, сравнительная анатомия, молекулярная биология и эмбриология.",
            "Гомологичные органы имеют общее происхождение, но могут выполнять разные функции. Например, рука человека, крыло птицы и плавник кита сходны по строению костей.",
          ],
          en: [
            "Evolution is the inherited change of populations over generations. Fossils, comparative anatomy, molecular biology and embryology all provide evidence for it.",
            "Homologous organs share a common origin but may perform different functions. The human arm, a bird’s wing and a whale’s flipper have a similar bone plan.",
          ],
        },
      },
      {
        heading: { uz: "Tabiiy tanlanish", ru: "Естественный отбор", en: "Natural selection" },
        paragraphs: {
          uz: [
            "Tabiiy tanlanish — muhitga yaxshiroq moslashgan individlarning ko‘proq nasl qoldirishi. Populyatsiyada mutatsiyalar tufayli paydo bo‘lgan irsiy xilma-xillik tanlanish uchun material beradi.",
            "Tanlanishning uch shakli ajratiladi: yo‘naltiruvchi, barqarorlashtiruvchi va ajratuvchi. Genlar oqimi va genetik drift ham populyatsiya tarkibini o‘zgartiradi.",
          ],
          ru: [
            "Естественный отбор — это преимущественное оставление потомства особями, лучше приспособленными к среде. Наследственное разнообразие, возникающее за счёт мутаций, служит материалом для отбора.",
            "Выделяют три формы отбора: движущий, стабилизирующий и дизруптивный. Поток генов и генетический дрейф также меняют состав популяции.",
          ],
          en: [
            "Natural selection is the tendency of individuals better adapted to the environment to leave more offspring. Inherited variation produced by mutation provides the raw material for selection.",
            "Selection can be directional, stabilizing or disruptive. Gene flow and genetic drift also change the makeup of a population.",
          ],
        },
      },
      {
        heading: { uz: "Turlarning paydo bo‘lishi", ru: "Видообразование", en: "Speciation" },
        paragraphs: {
          uz: [
            "Yangi tur ko‘pincha geografik izolyatsiya natijasida paydo bo‘ladi: populyatsiyalar ajralib, mustaqil ravishda o‘zgaradi va chatishmaydigan darajaga yetadi.",
            "Antibiotiklarga chidamli bakteriyalarning paydo bo‘lishi tabiiy tanlanishning amaliy misolidir. Bu tibbiyotda antibiotiklardan to‘g‘ri foydalanish zarurligini ko‘rsatadi.",
          ],
          ru: [
            "Новый вид часто возникает благодаря географической изоляции: популяции разделяются, развиваются независимо и становятся неспособными скрещиваться.",
            "Появление бактерий, устойчивых к антибиотикам, — практический пример естественного отбора. Оно показывает, почему антибиотики нужно применять правильно.",
          ],
          en: [
            "A new species often arises through geographic isolation: populations separate, evolve independently and eventually can no longer interbreed.",
            "The emergence of antibiotic-resistant bacteria is a practical example of natural selection, showing why antibiotics must be used responsibly.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Evolyutsiya", ru: "Эволюция", en: "Evolution" },
        definition: {
          uz: "Populyatsiyalarning avlodlar davomida irsiy o‘zgarishi.",
          ru: "Наследственное изменение популяций из поколения в поколение.",
          en: "The inherited change of populations over generations.",
        },
      },
      {
        term: { uz: "Tabiiy tanlanish", ru: "Естественный отбор", en: "Natural selection" },
        definition: {
          uz: "Moslashgan individlarning ko‘proq nasl qoldirishi.",
          ru: "Преимущественное оставление потомства лучше приспособленными особями.",
          en: "The greater reproductive success of better-adapted individuals.",
        },
      },
      {
        term: { uz: "Mutatsiya", ru: "Мутация", en: "Mutation" },
        definition: {
          uz: "DNK ketma-ketligidagi irsiy o‘zgarish.",
          ru: "Наследственное изменение последовательности ДНК.",
          en: "A heritable change in DNA sequence.",
        },
      },
      {
        term: { uz: "Populyatsiya", ru: "Популяция", en: "Population" },
        definition: {
          uz: "Bir tur individlarining ma’lum hududdagi guruhi.",
          ru: "Группа особей одного вида на определённой территории.",
          en: "A group of individuals of one species in a given area.",
        },
      },
    ],
    facts: {
      uz: [
        "Antibiotiklarga chidamli bakteriyalar evolyutsiyaning real vaqtda kechishini ko‘rsatadi.",
        "Kitlarning quruqlikda yashagan ajdodlaridan kelib chiqqani qazilma topilmalar bilan tasdiqlangan.",
      ],
      ru: [
        "Устойчивые к антибиотикам бактерии показывают эволюцию в реальном времени.",
        "Ископаемые находки подтверждают, что предки китов жили на суше.",
      ],
      en: [
        "Antibiotic-resistant bacteria demonstrate evolution happening in real time.",
        "Fossil evidence confirms that the ancestors of whales lived on land.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Tabiiy tanlanishning asosiy sharti nima?",
          ru: "Каково основное условие естественного отбора?",
          en: "What is the basic requirement for natural selection?",
        },
        options: {
          uz: ["Irsiy xilma-xillik", "Barcha individlarning bir xilligi", "Mutatsiyaning yo‘qligi", "Populyatsiyaning kichikligi"],
          ru: ["Наследственное разнообразие", "Одинаковость всех особей", "Отсутствие мутаций", "Малый размер популяции"],
          en: ["Inherited variation", "All individuals being identical", "No mutations", "A small population"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Tanlov faqat mavjud irsiy farqlar asosida ishlaydi.",
          ru: "Отбор работает только при наличии наследственных различий.",
          en: "Selection can only act on existing inherited differences.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Gomolog organlar nimasi bilan o‘xshash?",
          ru: "Чем сходны гомологичные органы?",
          en: "What do homologous organs share?",
        },
        options: {
          uz: ["Vazifasi bilan", "Kelib chiqishi bilan", "Rangi bilan", "O‘lchami bilan"],
          ru: ["Функцией", "Происхождением", "Цветом", "Размером"],
          en: ["Function", "Origin", "Colour", "Size"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Gomolog organlar umumiy ajdodga borib taqaladi.",
          ru: "Гомологичные органы имеют общего предка.",
          en: "Homologous organs derive from a common ancestor.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Antibiotikka chidamlilik qanday jarayon natijasi?",
          ru: "Результатом какого процесса является устойчивость к антибиотикам?",
          en: "Resistance to antibiotics is the result of which process?",
        },
        options: { uz: ["Tabiiy tanlanish", "Osmoz", "Fotosintez", "Replikatsiya"], ru: ["Естественного отбора", "Осмоса", "Фотосинтеза", "Репликации"], en: ["Natural selection", "Osmosis", "Photosynthesis", "Replication"] },
        correctIndex: 0,
        explanation: {
          uz: "Chidamli bakteriyalar yashab, ko‘payib, chidamsizlarini siqib chiqaradi.",
          ru: "Устойчивые бактерии выживают и размножаются, вытесняя неустойчивых.",
          en: "Resistant bacteria survive and reproduce, outcompeting susceptible ones.",
        },
      },
    ],
  },
  {
    slug: "biotexnologiya",
    grade: 11,
    order: 1,
    durationMinutes: 12,
    title: { uz: "Biotexnologiya asoslari", ru: "Основы биотехнологии", en: "Introduction to biotechnology" },
    summary: {
      uz: "Rekombinant DNK, CRISPR, tibbiyot va qishloq xo‘jaligidagi qo‘llanishlar hamda etik masalalar.",
      ru: "Рекомбинантная ДНК, CRISPR, применение в медицине и сельском хозяйстве, этические вопросы.",
      en: "Recombinant DNA, CRISPR, applications in medicine and agriculture, and ethical questions.",
    },
    sections: [
      {
        heading: { uz: "Biotexnologiya nima?", ru: "Что такое биотехнология?", en: "What is biotechnology?" },
        paragraphs: {
          uz: [
            "Biotexnologiya — tirik organizmlar yoki ularning qismlaridan foydalanib foydali mahsulot va jarayonlar yaratish sohasi. An’anaviy fermentatsiya ham biotexnologiyaning bir shaklidir.",
            "Zamonaviy biotexnologiyaning asosiy vositalari rekombinant DNK texnologiyasi, genlarni tahrirlash usullari (masalan, CRISPR) va hujayra madaniyatlari hisoblanadi.",
          ],
          ru: [
            "Биотехнология — область создания полезных продуктов и процессов с использованием живых организмов или их частей. Традиционная ферментация также является формой биотехнологии.",
            "Основные инструменты современной биотехнологии — технология рекомбинантной ДНК, методы редактирования генов (например, CRISPR) и клеточные культуры.",
          ],
          en: [
            "Biotechnology is the use of living organisms or their parts to create useful products and processes. Traditional fermentation is also a form of biotechnology.",
            "Modern biotechnology relies on recombinant DNA technology, gene-editing tools such as CRISPR, and cell cultures.",
          ],
        },
      },
      {
        heading: { uz: "Qo‘llanish sohalari", ru: "Области применения", en: "Where it is applied" },
        paragraphs: {
          uz: [
            "Tibbiyotda bakteriyalar yordamida insulin ishlab chiqarish, vaksinalar va diagnostik testlar yaratiladi. Qishloq xo‘jaligida kasalliklarga chidamli navlar yetishtiriladi.",
            "Ekologiyada biotexnologiya chiqindilarni tozalash va biogaz olishda qo‘llanadi. Oziq-ovqat sanoatida achitqi, bakteriya va fermentlardan foydalaniladi.",
          ],
          ru: [
            "В медицине с помощью бактерий производят инсулин, создают вакцины и диагностические тесты. В сельском хозяйстве выводят сорта, устойчивые к болезням.",
            "В экологии биотехнология применяется для очистки отходов и получения биогаза. В пищевой промышленности используют дрожжи, бактерии и ферменты.",
          ],
          en: [
            "In medicine, bacteria are used to produce insulin and to create vaccines and diagnostic tests. In agriculture, crops are developed with resistance to disease.",
            "In environmental work, biotechnology is used to treat waste and produce biogas. The food industry relies on yeasts, bacteria and enzymes.",
          ],
        },
      },
      {
        heading: { uz: "Etika va xavfsizlik", ru: "Этика и безопасность", en: "Ethics and safety" },
        paragraphs: {
          uz: [
            "Genlarni o‘zgartirish katta imkoniyatlar bilan birga etik savollarni ham keltiradi: organizmlar tabiatga ta’siri, inson genomi bilan ishlash chegaralari va ma’lumotlar maxfiyligi.",
            "Har bir loyiha biologik xavfsizlik qoidalariga, laboratoriya standartlariga va milliy qonunchilikka mos bo‘lishi shart. Ilmiy aniqlik va mas’uliyat — biotexnologiyaning asosidir.",
          ],
          ru: [
            "Изменение генов даёт большие возможности, но поднимает этические вопросы: влияние организмов на природу, границы работы с геномом человека и конфиденциальность данных.",
            "Каждый проект должен соответствовать правилам биобезопасности, лабораторным стандартам и национальному законодательству. Научная точность и ответственность — основа биотехнологии.",
          ],
          en: [
            "Modifying genes brings great opportunities but also ethical questions: the impact of organisms on nature, the limits of working with the human genome, and data privacy.",
            "Every project must follow biosafety rules, laboratory standards and national law. Scientific accuracy and responsibility are the foundation of biotechnology.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Biotexnologiya", ru: "Биотехнология", en: "Biotechnology" },
        definition: {
          uz: "Tirik organizmlardan foydalanib mahsulot yaratish sohasi.",
          ru: "Область создания продуктов с использованием живых организмов.",
          en: "The field of creating products using living organisms.",
        },
      },
      {
        term: { uz: "Rekombinant DNK", ru: "Рекомбинантная ДНК", en: "Recombinant DNA" },
        definition: {
          uz: "Turli organizmlardan olingan DNK bo‘laklarini birlashtirib hosil qilingan molekula.",
          ru: "Молекула, собранная из фрагментов ДНК разных организмов.",
          en: "A molecule assembled from DNA fragments of different organisms.",
        },
      },
      {
        term: { uz: "CRISPR", ru: "CRISPR", en: "CRISPR" },
        definition: {
          uz: "Genlarni aniq tahrirlash imkonini beruvchi texnologiya.",
          ru: "Технология точного редактирования генов.",
          en: "A technology for precise gene editing.",
        },
      },
      {
        term: { uz: "Fermentatsiya", ru: "Ферментация", en: "Fermentation" },
        definition: {
          uz: "Mikroorganizmlar yordamida moddalarni qayta ishlash jarayoni.",
          ru: "Процесс переработки веществ с помощью микроорганизмов.",
          en: "The processing of substances with the help of microorganisms.",
        },
      },
    ],
    facts: {
      uz: [
        "Inson insulinining birinchi rekombinant shakli 1982-yilda bakteriyalar yordamida ishlab chiqarilgan.",
        "PCR usuli DNKning kichik bo‘lagini har bir sikl bilan taxminan ikki barobar ko‘paytiradi.",
      ],
      ru: [
        "Первый рекомбинантный человеческий инсулин был получен с помощью бактерий в 1982 году.",
        "Метод ПЦР примерно удваивает количество фрагмента ДНК с каждым циклом.",
      ],
      en: [
        "The first recombinant human insulin was produced using bacteria in 1982.",
        "PCR roughly doubles a DNA fragment with every cycle.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Rekombinant DNK nima?",
          ru: "Что такое рекомбинантная ДНК?",
          en: "What is recombinant DNA?",
        },
        options: {
          uz: ["Tabiiy DNK nusxasi", "Turli manbalardan olingan DNK bo‘laklari birikmasi", "RNKning bir turi", "Oqsil molekulasi"],
          ru: ["Естественная копия ДНК", "Соединение фрагментов ДНК из разных источников", "Разновидность РНК", "Молекула белка"],
          en: ["A natural DNA copy", "A combination of DNA fragments from different sources", "A type of RNA", "A protein molecule"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Rekombinant DNK laboratoriyada turli DNK bo‘laklarini birlashtirish orqali olinadi.",
          ru: "Рекомбинантная ДНК создаётся соединением фрагментов ДНК разных источников.",
          en: "Recombinant DNA is made by joining DNA fragments from different sources.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "CRISPR texnologiyasi nima uchun ishlatiladi?",
          ru: "Для чего используется технология CRISPR?",
          en: "What is CRISPR technology used for?",
        },
        options: {
          uz: ["Genlarni tahrirlash", "Suvni tozalash", "Qon bosimini o‘lchash", "Oziqani saqlash"],
          ru: ["Редактирование генов", "Очистка воды", "Измерение давления", "Хранение пищи"],
          en: ["Editing genes", "Purifying water", "Measuring blood pressure", "Storing food"],
        },
        correctIndex: 0,
        explanation: {
          uz: "CRISPR DNKning ma’lum joyini aniq kesish va o‘zgartirish imkonini beradi.",
          ru: "CRISPR позволяет точно разрезать и изменять нужный участок ДНК.",
          en: "CRISPR allows precise cutting and modification of a target DNA site.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Biotexnologiyada qaysi qoidaga rioya qilish shart?",
          ru: "Какое правило обязательно соблюдать в биотехнологии?",
          en: "Which rule must be followed in biotechnology?",
        },
        options: {
          uz: ["Biologik xavfsizlik", "Natijalarni yashirish", "Faqat foyda ko‘rish", "Laboratoriya qoidalarini chetlab o‘tish"],
          ru: ["Биобезопасность", "Скрывать результаты", "Думать только о выгоде", "Игнорировать правила лаборатории"],
          en: ["Biosafety", "Hiding results", "Seeking only profit", "Ignoring lab rules"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Biologik xavfsizlik va etika biotexnologik ishlarning majburiy qismidir.",
          ru: "Биобезопасность и этика — обязательная часть биотехнологических работ.",
          en: "Biosafety and ethics are mandatory parts of biotechnological work.",
        },
      },
    ],
  },
];
