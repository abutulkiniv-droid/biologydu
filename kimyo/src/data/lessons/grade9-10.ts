import type { Lesson } from "@/lib/content/types";

export const lessonsGrade9to10: Lesson[] = [
  {
    slug: "metallar",
    grade: 9,
    order: 1,
    durationMinutes: 9,
    title: {
      uz: "Metallar va ularning xossalari",
      ru: "Металлы и их свойства",
      en: "Metals and their properties",
    },
    summary: {
      uz: "Metallarning umumiy xossalari, faollik qatori, qotishmalar va metallurgiya asoslari.",
      ru: "Общие свойства металлов, ряд активности, сплавы и основы металлургии.",
      en: "General properties of metals, the reactivity series, alloys and the basics of metallurgy.",
    },
    sections: [
      {
        heading: { uz: "Metallarning umumiy xossalari", ru: "Общие свойства металлов", en: "General properties of metals" },
        paragraphs: {
          uz: [
            "Metallar elektr va issiqlikni yaxshi o‘tkazadi, bolg‘alanadi, cho‘ziladi va ko‘pincha yaltiroq bo‘ladi. Bu xossalar erkin elektronlar bilan bog‘liq.",
            "Barcha metallar qattiq holatda bo‘lmaydi: simob oddiy sharoitda suyuq holda uchraydigan yagona metalldir. Eng yumshoq metallardan biri — natriy, uni pichoq bilan kesish mumkin.",
          ],
          ru: [
            "Металлы хорошо проводят электричество и тепло, куются, вытягиваются в проволоку и часто блестят. Эти свойства связаны со свободными электронами.",
            "Не все металлы твёрдые: ртуть — единственный металл, жидкий при обычных условиях. Один из самых мягких металлов — натрий, его можно резать ножом.",
          ],
          en: [
            "Metals conduct electricity and heat well, can be hammered and drawn into wire, and are often shiny. These properties come from free electrons.",
            "Not all metals are solid: mercury is the only metal that is liquid at ordinary conditions. Sodium is one of the softest metals and can be cut with a knife.",
          ],
        },
      },
      {
        heading: { uz: "Faollik qatori", ru: "Ряд активности", en: "The reactivity series" },
        paragraphs: {
          uz: [
            "Metallar kimyoviy faolligi bo‘yicha qatorga joylashadi. Faol metallar suv va kislotalar bilan oson reaksiyaga kirishadi, oltin va platina kabi metallar esa juda sust.",
            "Faollik qatorida o‘zidan keyin turgan metallni tuz eritmasidan siqib chiqarish mumkin. Masalan, temir mis tuzi eritmasidan misni siqib chiqaradi.",
          ],
          ru: [
            "Металлы выстраиваются в ряд по химической активности. Активные металлы легко реагируют с водой и кислотами, а золото и платина очень инертны.",
            "Металл в ряду активности вытесняет металлы, стоящие после него, из растворов их солей. Например, железо вытесняет медь из раствора её соли.",
          ],
          en: [
            "Metals are ordered by chemical activity. Active metals react readily with water and acids, while gold and platinum are very unreactive.",
            "A metal higher in the series displaces metals below it from their salt solutions. Iron, for example, displaces copper from a copper salt solution.",
          ],
        },
      },
      {
        heading: { uz: "Qotishmalar va metallurgiya", ru: "Сплавы и металлургия", en: "Alloys and metallurgy" },
        paragraphs: {
          uz: [
            "Qotishma — ikki yoki undan ortiq metallning yoki metall bilan nometallning birikmasi. Po‘lat — temir bilan uglerod qotishmasi, jez esa mis va ruxdan iborat.",
            "Metallurgiya metallarni rudalardan ajratib olish bilan shug‘ullanadi. Temir rudasi yuqori pechlarda koks yordamida qaytariladi va cho‘yan olinadi.",
          ],
          ru: [
            "Сплав — соединение двух или более металлов либо металла с неметаллом. Сталь — сплав железа с углеродом, латунь состоит из меди и цинка.",
            "Металлургия занимается извлечением металлов из руд. Железную руду восстанавливают коксом в доменных печах и получают чугун.",
          ],
          en: [
            "An alloy combines two or more metals, or a metal with a non-metal. Steel is an alloy of iron with carbon, and brass is made of copper and zinc.",
            "Metallurgy is the extraction of metals from ores. Iron ore is reduced with coke in blast furnaces to produce pig iron.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Qotishma", ru: "Сплав", en: "Alloy" },
        definition: {
          uz: "Ikki yoki undan ortiq komponentdan tashkil topgan metall material.",
          ru: "Металлический материал из двух или более компонентов.",
          en: "A metallic material made of two or more components.",
        },
      },
      {
        term: { uz: "Korroziya", ru: "Коррозия", en: "Corrosion" },
        definition: {
          uz: "Metallarning atrof-muhit ta’sirida yemirilishi.",
          ru: "Разрушение металлов под действием окружающей среды.",
          en: "The breakdown of metals caused by the environment.",
        },
      },
      {
        term: { uz: "Faollik qatori", ru: "Ряд активности", en: "Reactivity series" },
        definition: {
          uz: "Metallarning kimyoviy faolligi bo‘yicha tartibi.",
          ru: "Порядок металлов по химической активности.",
          en: "The order of metals by chemical activity.",
        },
      },
    ],
    facts: {
      uz: [
        "Simob — xona haroratida suyuq holatda bo‘ladigan yagona metall.",
        "Temir zanglashi — kislorod va namlik ta’siridagi korroziya jarayoni.",
      ],
      ru: [
        "Ртуть — единственный металл, жидкий при комнатной температуре.",
        "Ржавление железа — процесс коррозии под действием кислорода и влаги.",
      ],
      en: [
        "Mercury is the only metal that is liquid at room temperature.",
        "Iron rusting is corrosion caused by oxygen and moisture.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Qaysi metall oddiy sharoitda suyuq?",
          ru: "Какой металл жидкий при обычных условиях?",
          en: "Which metal is liquid at ordinary conditions?",
        },
        options: {
          uz: ["Temir", "Mis", "Simob", "Rux"],
          ru: ["Железо", "Медь", "Ртуть", "Цинк"],
          en: ["Iron", "Copper", "Mercury", "Zinc"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Simob xona haroratida ham suyuq holatda qoladi.",
          ru: "Ртуть остаётся жидкой даже при комнатной температуре.",
          en: "Mercury stays liquid even at room temperature.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Po‘lat qanday qotishma?",
          ru: "Что за сплав — сталь?",
          en: "What kind of alloy is steel?",
        },
        options: {
          uz: ["Mis va rux", "Temir va uglerod", "Alyuminiy va kremniy", "Natriy va xlor"],
          ru: ["Медь и цинк", "Железо и углерод", "Алюминий и кремний", "Натрий и хлор"],
          en: ["Copper and zinc", "Iron and carbon", "Aluminium and silicon", "Sodium and chlorine"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Po‘lat — temir bilan uglerod qotishmasi.",
          ru: "Сталь — сплав железа с углеродом.",
          en: "Steel is an alloy of iron with carbon.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Metallarning elektr o‘tkazuvchanligi nima bilan bog‘liq?",
          ru: "С чем связана электропроводность металлов?",
          en: "What causes the electrical conductivity of metals?",
        },
        options: {
          uz: ["Erkin elektronlar", "Yadro kattaligi", "Rangi", "Zichligi"],
          ru: ["Свободные электроны", "Размер ядра", "Цвет", "Плотность"],
          en: ["Free electrons", "Nucleus size", "Colour", "Density"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Metall bolg‘a bandida erkin elektronlar oqimi tok hosil qiladi.",
          ru: "Поток свободных электронов создаёт электрический ток.",
          en: "A flow of free electrons carries the electric current.",
        },
      },
    ],
  },
  {
    slug: "nometallar",
    grade: 9,
    order: 2,
    durationMinutes: 9,
    title: {
      uz: "Nometallar va ularning birikmalari",
      ru: "Неметаллы и их соединения",
      en: "Non-metals and their compounds",
    },
    summary: {
      uz: "Nometallarning xossalari, kislorod, vodorod, uglerod, azot va ularning muhim birikmalari.",
      ru: "Свойства неметаллов: кислород, водород, углерод, азот и их важнейшие соединения.",
      en: "Properties of non-metals: oxygen, hydrogen, carbon, nitrogen and their key compounds.",
    },
    sections: [
      {
        heading: { uz: "Nometallarning xossalari", ru: "Свойства неметаллов", en: "Properties of non-metals" },
        paragraphs: {
          uz: [
            "Nometallar elektr va issiqlikni yomon o‘tkazadi, mo‘rt bo‘ladi va turli agregat holatlarda uchraydi. Kislorod va azot gaz, brom suyuqlik, oltingugurt qattiq moddadir.",
            "Ayrim nometallar bir necha shaklda bo‘lishi mumkin. Bu hodisa allotropiya deyiladi: uglerod olmos va grafit ko‘rinishida, kislorod esa O2 va ozon O3 shaklida mavjud.",
          ],
          ru: [
            "Неметаллы плохо проводят ток и тепло, хрупкие и встречаются в разных агрегатных состояниях. Кислород и азот — газы, бром — жидкость, сера — твёрдое вещество.",
            "Некоторые неметаллы существуют в нескольких формах. Это явление называется аллотропией: углерод бывает алмазом и графитом, кислород — в виде O2 и озона O3.",
          ],
          en: [
            "Non-metals conduct electricity and heat poorly, are brittle and occur in different states. Oxygen and nitrogen are gases, bromine is a liquid and sulfur is a solid.",
            "Some non-metals exist in several forms. This is called allotropy: carbon occurs as diamond and graphite, and oxygen as O2 and ozone O3.",
          ],
        },
      },
      {
        heading: { uz: "Muhim nometallar", ru: "Важнейшие неметаллы", en: "Key non-metals" },
        paragraphs: {
          uz: [
            "Kislorod nafas olish va yonish uchun zarur, u Yer po‘stida eng ko‘p tarqalgan element. Vodorod eng yengil gaz bo‘lib, kelajakda yoqilg‘i sifatida katta ahamiyatga ega.",
            "Uglerod barcha organik birikmalarning asosi, azot esa oqsillar va DNK tarkibiga kiradi. Havoning qariyb 78 foizini azot tashkil qiladi.",
          ],
          ru: [
            "Кислород необходим для дыхания и горения, он самый распространённый элемент земной коры. Водород — самый лёгкий газ и перспективное топливо будущего.",
            "Углерод — основа всех органических соединений, азот входит в белки и ДНК. Около 78 процентов воздуха составляет азот.",
          ],
          en: [
            "Oxygen is needed for breathing and combustion and is the most abundant element in the Earth's crust. Hydrogen is the lightest gas and a promising future fuel.",
            "Carbon is the basis of all organic compounds, and nitrogen is part of proteins and DNA. About 78 percent of air is nitrogen.",
          ],
        },
      },
      {
        heading: { uz: "Nometallarning birikmalari", ru: "Соединения неметаллов", en: "Compounds of non-metals" },
        paragraphs: {
          uz: [
            "Nometallar kislorod bilan oksidlar hosil qiladi. Karbonat angidrid CO2, oltingugurt dioksidi SO2 va suv H2O shunday birikmalardir.",
            "Ko‘p oksidlar suv bilan reaksiyaga kirishib kislota beradi. Karbonat angidrid suvda erib karbonat kislota hosil qiladi, bu gazli ichimliklarning nordon ta’mini tushuntiradi.",
          ],
          ru: [
            "Неметаллы образуют оксиды с кислородом. Углекислый газ CO2, диоксид серы SO2 и вода H2O — примеры таких соединений.",
            "Многие оксиды реагируют с водой, образуя кислоты. Углекислый газ растворяется в воде с образованием угольной кислоты — это объясняет кисловатый вкус газировки.",
          ],
          en: [
            "Non-metals form oxides with oxygen. Carbon dioxide CO2, sulfur dioxide SO2 and water H2O are examples.",
            "Many oxides react with water to form acids. Carbon dioxide dissolves in water to give carbonic acid, which explains the tang of fizzy drinks.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Nometall", ru: "Неметалл", en: "Non-metal" },
        definition: {
          uz: "Metallik xossalarga ega bo‘lmagan kimyoviy element.",
          ru: "Химический элемент без металлических свойств.",
          en: "A chemical element without metallic properties.",
        },
      },
      {
        term: { uz: "Allotropiya", ru: "Аллотропия", en: "Allotropy" },
        definition: {
          uz: "Bir elementning bir necha oddiy modda hosil qilishi.",
          ru: "Существование элемента в нескольких простых веществах.",
          en: "The existence of an element in several simple forms.",
        },
      },
      {
        term: { uz: "Oksid", ru: "Оксид", en: "Oxide" },
        definition: {
          uz: "Elementning kislorod bilan birikmasi.",
          ru: "Соединение элемента с кислородом.",
          en: "A compound of an element with oxygen.",
        },
      },
    ],
    facts: {
      uz: [
        "Olmos va grafit — ikkisi ham sof uglerod, lekin tuzilishi tufayli xossalari butunlay boshqacha.",
        "Ozon qatlami Yerni quyoshning zararli ultrabinafsha nurlaridan himoya qiladi.",
      ],
      ru: [
        "Алмаз и графит — оба чистый углерод, но из-за строения их свойства совершенно разные.",
        "Озоновый слой защищает Землю от вредного ультрафиолета Солнца.",
      ],
      en: [
        "Diamond and graphite are both pure carbon, yet their structures give them completely different properties.",
        "The ozone layer protects Earth from harmful ultraviolet radiation.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Havoning katta qismini qaysi gaz tashkil qiladi?",
          ru: "Какой газ составляет большую часть воздуха?",
          en: "Which gas makes up most of the air?",
        },
        options: {
          uz: ["Kislorod", "Azot", "Vodorod", "Karbonat angidrid"],
          ru: ["Кислород", "Азот", "Водород", "Углекислый газ"],
          en: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Havoning qariyb 78 foizi azotdan iborat.",
          ru: "Около 78 процентов воздуха составляет азот.",
          en: "About 78 percent of air is nitrogen.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Olmos va grafit nimaning allotropik shakllari?",
          ru: "Аллотропные формы какого элемента — алмаз и графит?",
          en: "Diamond and graphite are allotropes of which element?",
        },
        options: {
          uz: ["Kislorod", "Uglerod", "Azot", "Oltingugurt"],
          ru: ["Кислород", "Углерод", "Азот", "Сера"],
          en: ["Oxygen", "Carbon", "Nitrogen", "Sulfur"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Ikkalasi ham uglerodning allotropik shakllaridir.",
          ru: "Оба являются аллотропными формами углерода.",
          en: "Both are allotropic forms of carbon.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Nometallarning umumiy xossasi qaysi?",
          ru: "Какое свойство характерно для неметаллов?",
          en: "Which property is typical of non-metals?",
        },
        options: {
          uz: ["Tokni yaxshi o‘tkazadi", "Yaltiroq va bolg‘alanadi", "Issiqlikni yomon o‘tkazadi", "Faqat suyuq bo‘ladi"],
          ru: ["Хорошо проводят ток", "Блестят и куются", "Плохо проводят тепло", "Бывают только жидкими"],
          en: ["Conduct electricity well", "Shiny and malleable", "Conduct heat poorly", "Are only liquid"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Nometallar issiqlik va elektrni yomon o‘tkazadi.",
          ru: "Неметаллы плохо проводят тепло и электричество.",
          en: "Non-metals conduct heat and electricity poorly.",
        },
      },
    ],
  },
  {
    slug: "organik-kimyo-asoslari",
    grade: 10,
    order: 1,
    durationMinutes: 9,
    title: {
      uz: "Organik kimyo asoslari",
      ru: "Основы органической химии",
      en: "Foundations of organic chemistry",
    },
    summary: {
      uz: "Organik birikmalar, uglerod atomining xususiyati, gomologik qator va izomeriya.",
      ru: "Органические соединения, особенность атома углерода, гомологический ряд и изомерия.",
      en: "Organic compounds, the special nature of the carbon atom, homologous series and isomerism.",
    },
    sections: [
      {
        heading: { uz: "Organik kimyo predmeti", ru: "Предмет органической химии", en: "What organic chemistry studies" },
        paragraphs: {
          uz: [
            "Organik kimyo uglerod birikmalarini o‘rganadi. Oqsillar, yog‘lar, uglevodlar, plastmassalar va dorilar — bularning barchasi organik moddalardir.",
            "Organik birikmalar asosan uglerod va vodoroddan tashkil topadi; tarkibida kislorod, azot, oltingugurt va boshqa elementlar ham bo‘lishi mumkin.",
          ],
          ru: [
            "Органическая химия изучает соединения углерода. Белки, жиры, углеводы, пластмассы и лекарства — всё это органические вещества.",
            "Органические соединения состоят в основном из углерода и водорода; в их состав могут входить кислород, азот, сера и другие элементы.",
          ],
          en: [
            "Organic chemistry studies carbon compounds. Proteins, fats, carbohydrates, plastics and medicines are all organic substances.",
            "Organic compounds consist mainly of carbon and hydrogen; they may also contain oxygen, nitrogen, sulfur and other elements.",
          ],
        },
      },
      {
        heading: { uz: "Uglerod atomining xususiyati", ru: "Особенность атома углерода", en: "The special carbon atom" },
        paragraphs: {
          uz: [
            "Uglerod atomi to‘rtta kovalent bog‘lanish hosil qiladi va boshqa uglerod atomlari bilan zanjir yoki halqa hosil qilib birikadi.",
            "Aynan shu xususiyat tufayli millionlab organik birikmalar mavjud. Uglerod zanjirlari to‘g‘ri, tarmoqlangan yoki halqa shaklida bo‘ladi.",
          ],
          ru: [
            "Атом углерода образует четыре ковалентные связи и соединяется с другими атомами углерода в цепочки или кольца.",
            "Благодаря этому свойству существуют миллионы органических соединений. Углеродные цепочки бывают прямыми, разветвлёнными и в виде колец.",
          ],
          en: [
            "A carbon atom forms four covalent bonds and joins other carbon atoms into chains or rings.",
            "That is why millions of organic compounds exist. Carbon chains can be straight, branched or ring-shaped.",
          ],
        },
      },
      {
        heading: { uz: "Gomologlar va izomerlar", ru: "Гомологи и изомеры", en: "Homologues and isomers" },
        paragraphs: {
          uz: [
            "Tarkibi bir guruh CH2 ga farq qiladigan birikmalar gomologlar deyiladi. Masalan, metan CH4, etan C2H6 va propan C3H8 — gomologlar qatoridir.",
            "Bir xil tarkibga ega, lekin tuzilishi va xossalari farq qiladigan birikmalar izomerlar deyiladi. Masalan, butanning ikkita izomeri mavjud.",
          ],
          ru: [
            "Соединения, отличающиеся по составу на группу CH2, называются гомологами. Например, метан CH4, этан C2H6 и пропан C3H8 образуют гомологический ряд.",
            "Соединения с одинаковым составом, но разным строением и свойствами называются изомерами. Например, у бутана есть два изомера.",
          ],
          en: [
            "Compounds that differ by one CH2 group are called homologues. Methane CH4, ethane C2H6 and propane C3H8 form a homologous series.",
            "Compounds with the same composition but different structure and properties are isomers. Butane, for example, has two isomers.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Organik birikma", ru: "Органическое соединение", en: "Organic compound" },
        definition: {
          uz: "Uglerod atomlarini o‘z ichiga olgan birikma.",
          ru: "Соединение, содержащее атомы углерода.",
          en: "A compound containing carbon atoms.",
        },
      },
      {
        term: { uz: "Gomolog", ru: "Гомолог", en: "Homologue" },
        definition: {
          uz: "Tarkibi CH2 guruhiga farq qiladigan birikma.",
          ru: "Соединение, отличающееся по составу на группу CH2.",
          en: "A compound differing by one CH2 group.",
        },
      },
      {
        term: { uz: "Izomer", ru: "Изомер", en: "Isomer" },
        definition: {
          uz: "Bir xil tarkibli, lekin tuzilishi boshqa birikma.",
          ru: "Соединение того же состава, но иного строения.",
          en: "A compound with the same composition but a different structure.",
        },
      },
    ],
    facts: {
      uz: [
        "Bugungi kunda 200 milliondan ortiq organik birikma ma’lum.",
        "Metan botqoqliklarda hosil bo‘lgani uchun «botqoq gazi» deb ham ataladi.",
      ],
      ru: [
        "Сегодня известно более 200 миллионов органических соединений.",
        "Метан образуется на болотах, поэтому его называют болотным газом.",
      ],
      en: [
        "More than 200 million organic compounds are known today.",
        "Methane forms in marshes, which is why it is called marsh gas.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Organik kimyo nimani o‘rganadi?",
          ru: "Что изучает органическая химия?",
          en: "What does organic chemistry study?",
        },
        options: {
          uz: ["Metallarni", "Uglerod birikmalarini", "Faqat gazlarni", "Tuzlarni"],
          ru: ["Металлы", "Соединения углерода", "Только газы", "Соли"],
          en: ["Metals", "Carbon compounds", "Only gases", "Salts"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Organik kimyo uglerod birikmalari bilan shug‘ullanadi.",
          ru: "Органическая химия изучает соединения углерода.",
          en: "Organic chemistry deals with carbon compounds.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Uglerod atomi nechta kovalent bog‘lanish hosil qiladi?",
          ru: "Сколько ковалентных связей образует атом углерода?",
          en: "How many covalent bonds does a carbon atom form?",
        },
        options: {
          uz: ["2", "3", "4", "6"],
          ru: ["2", "3", "4", "6"],
          en: ["2", "3", "4", "6"],
        },
        correctIndex: 2,
        explanation: {
          uz: "Uglerodning valentligi to‘rtga teng.",
          ru: "Валентность углерода равна четырём.",
          en: "Carbon has a valence of four.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Gomologlar bir-biridan qaysi guruh bilan farq qiladi?",
          ru: "Какой группой отличаются гомологи?",
          en: "By which group do homologues differ?",
        },
        options: {
          uz: ["CH2", "OH", "COOH", "NH2"],
          ru: ["CH2", "OH", "COOH", "NH2"],
          en: ["CH2", "OH", "COOH", "NH2"],
        },
        correctIndex: 0,
        explanation: {
          uz: "Gomologik qator a’zolari CH2 guruhiga farq qiladi.",
          ru: "Члены гомологического ряда отличаются на группу CH2.",
          en: "Members of a homologous series differ by a CH2 group.",
        },
      },
    ],
  },
  {
    slug: "uglevodorodlar",
    grade: 10,
    order: 2,
    durationMinutes: 10,
    title: {
      uz: "Uglevodorodlar",
      ru: "Углеводороды",
      en: "Hydrocarbons",
    },
    summary: {
      uz: "Alkanlar, alkenlar, alkinlar va arenlar, neft va gazning sanoatdagi ahamiyati.",
      ru: "Алканы, алкены, алкины и арены, значение нефти и газа в промышленности.",
      en: "Alkanes, alkenes, alkynes and arenes, and the industrial importance of oil and gas.",
    },
    sections: [
      {
        heading: { uz: "To‘yingan uglevodorodlar", ru: "Предельные углеводороды", en: "Saturated hydrocarbons" },
        paragraphs: {
          uz: [
            "Faqat oddiy (bitta) bog‘lanishlardan iborat uglevodorodlar alkanlar yoki to‘yingan uglevodorodlar deyiladi. Umumiy formulasi CnH2n+2.",
            "Metan, etan, propan va butan — alkanlar qatorining dastlabki a’zolari. Ular yoqilg‘i sifatida ishlatiladi va yonishda karbonat angidrid hamda suv hosil qiladi.",
          ],
          ru: [
            "Углеводороды только с одинарными связями называются алканами, или предельными углеводородами. Их общая формула CnH2n+2.",
            "Метан, этан, пропан и бутан — первые члены ряда алканов. Они используются как топливо и при горении дают углекислый газ и воду.",
          ],
          en: [
            "Hydrocarbons with only single bonds are called alkanes, or saturated hydrocarbons. Their general formula is CnH2n+2.",
            "Methane, ethane, propane and butane are the first members of the alkane series. They are used as fuels and burn to carbon dioxide and water.",
          ],
        },
      },
      {
        heading: { uz: "To‘yinmagan uglevodorodlar", ru: "Непредельные углеводороды", en: "Unsaturated hydrocarbons" },
        paragraphs: {
          uz: [
            "Bitta qo‘sh bog‘lanishga ega uglevodorodlar alkenlar deyiladi, umumiy formulasi CnH2n. Etilen C2H4 mevalarni yetiltirishda qo‘llanadi.",
            "Uch bog‘lanishli uglevodorodlar alkinlar deyiladi, eng oddiy vakili atsetilen C2H2. Atsetilen metallarni payvandlashda ishlatiladi.",
          ],
          ru: [
            "Углеводороды с одной двойной связью называются алкенами, их формула CnH2n. Этилен C2H4 применяют для созревания плодов.",
            "Углеводороды с тройной связью — алкины; простейший из них ацетилен C2H2. Ацетилен используют при сварке металлов.",
          ],
          en: [
            "Hydrocarbons with one double bond are alkenes, with formula CnH2n. Ethene C2H4 is used to ripen fruit.",
            "Hydrocarbons with a triple bond are alkynes; the simplest is acetylene C2H2, used in welding metals.",
          ],
        },
      },
      {
        heading: { uz: "Arenlar va neft", ru: "Арены и нефть", en: "Arenes and petroleum" },
        paragraphs: {
          uz: [
            "Halqali tuzilishga ega bo‘lgan aromatik uglevodorodlar arenlar deyiladi. Eng oddiy vakili — benzol C6H6.",
            "Neft — turli uglevodorodlarning aralashmasi. Uni fraksiyalarga ajratib benzin, kerosin, dizel yoqilg‘isi va boshqa mahsulotlar olinadi.",
          ],
          ru: [
            "Ароматические углеводороды с кольцевым строением называются аренами. Простейший представитель — бензол C6H6.",
            "Нефть — смесь различных углеводородов. Разделяя её на фракции, получают бензин, керосин, дизельное топливо и другие продукты.",
          ],
          en: [
            "Aromatic hydrocarbons with ring structures are called arenes. The simplest is benzene C6H6.",
            "Petroleum is a mixture of many hydrocarbons. Fractional separation yields petrol, kerosene, diesel fuel and other products.",
          ],
        },
      },
    ],
    keyTerms: [
      {
        term: { uz: "Alkan", ru: "Алкан", en: "Alkane" },
        definition: {
          uz: "Faqat oddiy bog‘lanishli to‘yingan uglevodorod.",
          ru: "Предельный углеводород только с одинарными связями.",
          en: "A saturated hydrocarbon with only single bonds.",
        },
      },
      {
        term: { uz: "Alken", ru: "Алкен", en: "Alkene" },
        definition: {
          uz: "Bitta qo‘sh bog‘lanishli uglevodorod.",
          ru: "Углеводород с одной двойной связью.",
          en: "A hydrocarbon with one double bond.",
        },
      },
      {
        term: { uz: "Aren", ru: "Арен", en: "Arene" },
        definition: {
          uz: "Halqali aromatik uglevodorod.",
          ru: "Ароматический углеводород с кольцом.",
          en: "An aromatic hydrocarbon with a ring structure.",
        },
      },
    ],
    facts: {
      uz: [
        "Metan — tabiiy gazning asosiy tarkibiy qismi.",
        "Etilen o‘simliklarda yetilishni tezlashtirish uchun ishlatiladi.",
      ],
      ru: [
        "Метан — основной компонент природного газа.",
        "Этилен используют для ускорения созревания растений.",
      ],
      en: [
        "Methane is the main component of natural gas.",
        "Ethene is used to speed up the ripening of plants.",
      ],
    },
    quiz: [
      {
        id: "q1",
        prompt: {
          uz: "Alkanlarning umumiy formulasi qanday?",
          ru: "Какова общая формула алканов?",
          en: "What is the general formula of alkanes?",
        },
        options: {
          uz: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"],
          ru: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"],
          en: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"],
        },
        correctIndex: 1,
        explanation: {
          uz: "To‘yingan uglevodorodlar CnH2n+2 formula bilan ifodalanadi.",
          ru: "Предельные углеводороды выражаются формулой CnH2n+2.",
          en: "Saturated hydrocarbons have the formula CnH2n+2.",
        },
      },
      {
        id: "q2",
        prompt: {
          uz: "Etilen qaysi sinfga mansub?",
          ru: "К какому классу относится этилен?",
          en: "Which class does ethene belong to?",
        },
        options: {
          uz: ["Alkanlar", "Alkenlar", "Alkinlar", "Arenlar"],
          ru: ["Алканы", "Алкены", "Алкины", "Арены"],
          en: ["Alkanes", "Alkenes", "Alkynes", "Arenes"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Etilen C2H4 qo‘sh bog‘lanishli alken hisoblanadi.",
          ru: "Этилен C2H4 — алкен с двойной связью.",
          en: "Ethene C2H4 is an alkene with a double bond.",
        },
      },
      {
        id: "q3",
        prompt: {
          uz: "Neftni fraksiyalarga ajratish usuli qanday?",
          ru: "Как разделяют нефть на фракции?",
          en: "How is petroleum separated into fractions?",
        },
        options: {
          uz: ["Filtrlash", "Distillash", "Magnit bilan", "Cho‘ktirish"],
          ru: ["Фильтрованием", "Перегонкой", "Магнитом", "Отстаиванием"],
          en: ["By filtration", "By distillation", "With a magnet", "By settling"],
        },
        correctIndex: 1,
        explanation: {
          uz: "Neft qaynash haroratlari farqiga ko‘ra distillanadi.",
          ru: "Нефть перегоняют по разнице температур кипения фракций.",
          en: "Petroleum is distilled based on the different boiling points of fractions.",
        },
      },
    ],
  },
];