import type { DictionaryEntry } from "@/lib/content/types";

function entry(
  id: string,
  term: [string, string, string],
  definition: [string, string, string],
  topic: [string, string, string],
): DictionaryEntry {
  return {
    id,
    term: { uz: term[0], ru: term[1], en: term[2] },
    definition: { uz: definition[0], ru: definition[1], en: definition[2] },
    topic: { uz: topic[0], ru: topic[1], en: topic[2] },
    letter: term[2][0].toUpperCase(),
  };
}

const cytology: [string, string, string] = ["Sitologiya", "Цитология", "Cytology"];
const genetics: [string, string, string] = ["Genetika", "Генетика", "Genetics"];
const ecology: [string, string, string] = ["Ekologiya", "Экология", "Ecology"];
const physiology: [string, string, string] = ["Fiziologiya", "Физиология", "Physiology"];
const zoology: [string, string, string] = ["Zoologiya", "Зоология", "Zoology"];
const botany: [string, string, string] = ["Botanika", "Ботаника", "Botany"];
const microbiology: [string, string, string] = ["Mikrobiologiya", "Микробиология", "Microbiology"];
const biochemistry: [string, string, string] = ["Biokimyo", "Биохимия", "Biochemistry"];
const evolution: [string, string, string] = ["Evolyutsiya", "Эволюция", "Evolution"];
const biotech: [string, string, string] = ["Biotexnologiya", "Биотехнология", "Biotechnology"];

export const dictionary: DictionaryEntry[] = [
  entry(
    "cell",
    ["Hujayra", "Клетка", "Cell"],
    [
      "Tirik organizmlarning eng kichik tuzilish va funksional birligi.",
      "Наименьшая структурная и функциональная единица живых организмов.",
      "The smallest structural and functional unit of living organisms.",
    ],
    cytology,
  ),
  entry(
    "nucleus",
    ["Yadro", "Ядро", "Nucleus"],
    [
      "Irsiy axborotni saqlaydigan va hujayra faoliyatini boshqaradigan organoid.",
      "Органоид, хранящий наследственную информацию и управляющий жизнедеятельностью клетки.",
      "The organelle that stores genetic information and controls cell activity.",
    ],
    cytology,
  ),
  entry(
    "cytoplasm",
    ["Sitoplazma", "Цитоплазма", "Cytoplasm"],
    [
      "Hujayra ichidagi organoidlar joylashgan yarim suyuq muhit.",
      "Полужидкая среда внутри клетки, в которой расположены органоиды.",
      "The jelly-like medium inside a cell in which organelles are suspended.",
    ],
    cytology,
  ),
  entry(
    "cell-membrane",
    ["Hujayra membranasi", "Клеточная мембрана", "Cell membrane"],
    [
      "Hujayrani o‘rab turuvchi va moddalar o‘tishini tanlab boshqaruvchi qobiq.",
      "Оболочка клетки, избирательно регулирующая прохождение веществ.",
      "The cell’s outer boundary that selectively controls the passage of substances.",
    ],
    cytology,
  ),
  entry(
    "mitochondrion",
    ["Mitoxondriya", "Митохондрия", "Mitochondrion"],
    [
      "Kislorodli nafas orqali ATF shaklida energiya ishlab chiqaruvchi organoid.",
      "Органоид, производящий энергию в виде АТФ в процессе кислородного дыхания.",
      "The organelle that produces energy as ATP through aerobic respiration.",
    ],
    cytology,
  ),
  entry(
    "chloroplast",
    ["Xloroplast", "Хлоропласт", "Chloroplast"],
    [
      "Fotosintez kechadigan yashil organoid.",
      "Зелёный органоид, в котором происходит фотосинтез.",
      "The green organelle where photosynthesis takes place.",
    ],
    botany,
  ),
  entry(
    "ribosome",
    ["Ribosoma", "Рибосома", "Ribosome"],
    [
      "Oqsil sintezi kechadigan hujayra tuzilmasi.",
      "Клеточная структура, в которой идёт синтез белка.",
      "The cell structure where protein synthesis occurs.",
    ],
    cytology,
  ),
  entry(
    "vacuole",
    ["Vakuola", "Вакуоль", "Vacuole"],
    [
      "Suv, shakar va boshqa moddalarni saqlovchi pufaksimon organoid.",
      "Пузырьковидный органоид, запасающий воду, сахара и другие вещества.",
      "A sac-like organelle that stores water, sugars and other substances.",
    ],
    botany,
  ),
  entry(
    "dna",
    ["DNK", "ДНК", "DNA"],
    [
      "Irsiy axborotni saqlovchi ikki zanjirli nuklein kislota.",
      "Двухцепочечная нуклеиновая кислота, хранящая наследственную информацию.",
      "The double-stranded nucleic acid that stores genetic information.",
    ],
    genetics,
  ),
  entry(
    "rna",
    ["RNK", "РНК", "RNA"],
    [
      "Oqsil sintezida ishtirok etuvchi bir zanjirli nuklein kislota.",
      "Одноцепочечная нуклеиновая кислота, участвующая в синтезе белка.",
      "The single-stranded nucleic acid involved in protein synthesis.",
    ],
    genetics,
  ),
  entry(
    "gene",
    ["Gen", "Ген", "Gene"],
    [
      "DNKning ma’lum belgi yoki oqsil uchun javob beruvchi bo‘limi.",
      "Участок ДНК, отвечающий за определённый признак или белок.",
      "A section of DNA that codes for a particular trait or protein.",
    ],
    genetics,
  ),
  entry(
    "chromosome",
    ["Xromosoma", "Хромосома", "Chromosome"],
    [
      "DNK va oqsildan tashkil topgan, genlarni olib yuruvchi tuzilma.",
      "Структура из ДНК и белков, несущая гены.",
      "A structure of DNA and protein that carries genes.",
    ],
    genetics,
  ),
  entry(
    "allele",
    ["Allel", "Аллель", "Allele"],
    [
      "Bitta genning muqobil shakli.",
      "Альтернативная форма одного гена.",
      "An alternative form of a gene.",
    ],
    genetics,
  ),
  entry(
    "genotype",
    ["Genotip", "Генотип", "Genotype"],
    [
      "Organizmning irsiy tuzilishi, allellar majmui.",
      "Наследственная структура организма, совокупность аллелей.",
      "The genetic makeup of an organism, the set of its alleles.",
    ],
    genetics,
  ),
  entry(
    "phenotype",
    ["Fenotip", "Фенотип", "Phenotype"],
    [
      "Organizmning kuzatiladigan belgilari majmui.",
      "Совокупность наблюдаемых признаков организма.",
      "The set of observable traits of an organism.",
    ],
    genetics,
  ),
  entry(
    "mitosis",
    ["Mitoz", "Митоз", "Mitosis"],
    [
      "Hujayraning bir xil xromosomalar to‘plamiga ega ikki hujayraga bo‘linishi.",
      "Деление клетки на две с одинаковым набором хромосом.",
      "Cell division producing two cells with the same chromosome set.",
    ],
    cytology,
  ),
  entry(
    "meiosis",
    ["Meyoz", "Мейоз", "Meiosis"],
    [
      "Jinsiy hujayralar hosil bo‘lishida xromosomalar soni ikki baravar kamayadigan bo‘linish.",
      "Деление при образовании половых клеток, при котором число хромосом уменьшается вдвое.",
      "A division that halves the chromosome number when gametes are formed.",
    ],
    genetics,
  ),
  entry(
    "diffusion",
    ["Diffuziya", "Диффузия", "Diffusion"],
    [
      "Moddalarning yuqori konsentratsiyali joydan past konsentratsiyali joyga o‘tishi.",
      "Переход веществ из области высокой концентрации в область низкой.",
      "The movement of substances from high to low concentration.",
    ],
    cytology,
  ),
  entry(
    "osmosis",
    ["Osmoz", "Осмос", "Osmosis"],
    [
      "Suvning yarim o‘tkazuvchan membrana orqali diffuziyasi.",
      "Диффузия воды через полупроницаемую мембрану.",
      "The diffusion of water through a semi-permeable membrane.",
    ],
    cytology,
  ),
  entry(
    "photosynthesis",
    ["Fotosintez", "Фотосинтез", "Photosynthesis"],
    [
      "Yorug‘lik energiyasi hisobiga karbonat angidrid va suvdan organik modda hosil qilish.",
      "Образование органических веществ из углекислого газа и воды за счёт энергии света.",
      "The production of organic matter from carbon dioxide and water using light energy.",
    ],
    botany,
  ),
  entry(
    "cellular-respiration",
    ["Hujayra nafasi", "Клеточное дыхание", "Cellular respiration"],
    [
      "Organik moddalarning parchalanishi natijasida energiya ajralib chiqadigan jarayon.",
      "Процесс высвобождения энергии при расщеплении органических веществ.",
      "The release of energy from the breakdown of organic molecules.",
    ],
    biochemistry,
  ),
  entry(
    "enzyme",
    ["Ferment", "Фермент", "Enzyme"],
    [
      "Biokimyoviy reaksiyalarni tezlashtiruvchi oqsil tabiatli katalizator.",
      "Белковый катализатор, ускоряющий биохимические реакции.",
      "A protein catalyst that speeds up biochemical reactions.",
    ],
    biochemistry,
  ),
  entry(
    "protein",
    ["Oqsil", "Белок", "Protein"],
    [
      "Aminokislotalardan tuzilgan, organizmda ko‘plab vazifalarni bajaruvchi modda.",
      "Вещество из аминокислот, выполняющее множество функций в организме.",
      "A molecule made of amino acids that performs many functions in the body.",
    ],
    biochemistry,
  ),
  entry(
    "lipid",
    ["Lipid", "Липид", "Lipid"],
    [
      "Suvda erimaydigan, energiya saqlash va membranalar uchun xizmat qiluvchi modda.",
      "Вещество, нерастворимое в воде, служащее для запаса энергии и построения мембран.",
      "A water-insoluble substance used for energy storage and membrane structure.",
    ],
    biochemistry,
  ),
  entry(
    "carbohydrate",
    ["Uglevod", "Углевод", "Carbohydrate"],
    [
      "Energiyaning asosiy manbalaridan biri bo‘lgan shakar va kraxmal guruhi.",
      "Группа сахаров и крахмалов, один из основных источников энергии.",
      "The group of sugars and starches that is a main source of energy.",
    ],
    biochemistry,
  ),
  entry(
    "tissue",
    ["To‘qima", "Ткань", "Tissue"],
    [
      "Umumiy tuzilish va vazifaga ega hujayralar guruhi.",
      "Группа клеток с общим строением и функцией.",
      "A group of cells with a shared structure and function.",
    ],
    physiology,
  ),
  entry(
    "organ",
    ["Organ", "Орган", "Organ"],
    [
      "Muayyan vazifani bajaruvchi to‘qimalardan tuzilgan qism.",
      "Часть организма из тканей, выполняющая определённую функцию.",
      "A body part made of tissues that performs a specific function.",
    ],
    physiology,
  ),
  entry(
    "organ-system",
    ["Organlar tizimi", "Система органов", "Organ system"],
    [
      "Birgalikda ishlaydigan organlar majmui.",
      "Совокупность органов, работающих вместе.",
      "A set of organs that work together.",
    ],
    physiology,
  ),
  entry(
    "organism",
    ["Organizm", "Организм", "Organism"],
    [
      "Mustaqil yashash qobiliyatiga ega tirik tizim.",
      "Живая система, способная к самостоятельному существованию.",
      "A living system capable of independent existence.",
    ],
    ecology,
  ),
  entry(
    "population",
    ["Populyatsiya", "Популяция", "Population"],
    [
      "Ma’lum hududda yashovchi bir tur individlarining guruhi.",
      "Группа особей одного вида, живущих на определённой территории.",
      "A group of individuals of one species living in a given area.",
    ],
    ecology,
  ),
  entry(
    "community",
    ["Jamoa (biotsenoz)", "Сообщество (биоценоз)", "Community"],
    [
      "Bir hududda birgalikda yashovchi turli populyatsiyalar majmui.",
      "Совокупность разных популяций, живущих вместе на одной территории.",
      "All the different populations living together in one area.",
    ],
    ecology,
  ),
  entry(
    "ecosystem",
    ["Ekotizim", "Экосистема", "Ecosystem"],
    [
      "Tirik organizmlar jamoasi va ularning jonsiz muhiti o‘zaro ta’siri.",
      "Сообщество живых организмов и их неживой среды во взаимодействии.",
      "A community of organisms interacting with its non-living environment.",
    ],
    ecology,
  ),
  entry(
    "biosphere",
    ["Biosfera", "Биосфера", "Biosphere"],
    [
      "Yer yuzidagi barcha ekotizimlarning umumiy majmui.",
      "Совокупность всех экосистем Земли.",
      "The sum of all ecosystems on Earth.",
    ],
    ecology,
  ),
  entry(
    "habitat",
    ["Yashash muhiti", "Среда обитания", "Habitat"],
    [
      "Organizm yashaydigan tabiiy muhit.",
      "Природная среда, в которой живёт организм.",
      "The natural environment in which an organism lives.",
    ],
    ecology,
  ),
  entry(
    "adaptation",
    ["Moslashuv", "Адаптация", "Adaptation"],
    [
      "Yashash sharoitiga moslashishni yaxshilovchi irsiy belgi.",
      "Наследственный признак, улучшающий приспособленность к среде.",
      "An inherited feature that improves survival in a particular environment.",
    ],
    evolution,
  ),
  entry(
    "evolution",
    ["Evolyutsiya", "Эволюция", "Evolution"],
    [
      "Populyatsiyalarning avlodlar davomida irsiy o‘zgarishi.",
      "Наследственное изменение популяций из поколения в поколение.",
      "The inherited change of populations over generations.",
    ],
    evolution,
  ),
  entry(
    "natural-selection",
    ["Tabiiy tanlanish", "Естественный отбор", "Natural selection"],
    [
      "Moslashgan individlarning ko‘proq nasl qoldirish jarayoni.",
      "Процесс преимущественного оставления потомства лучше приспособленными особями.",
      "The process by which better-adapted individuals leave more offspring.",
    ],
    evolution,
  ),
  entry(
    "species",
    ["Tur", "Вид", "Species"],
    [
      "O‘zaro chatishib, hayotiy nasl beradigan individlar guruhi.",
      "Группа особей, способных скрещиваться и давать плодовитое потомство.",
      "A group of organisms that interbreed and produce fertile offspring.",
    ],
    evolution,
  ),
  entry(
    "bacteria",
    ["Bakteriya", "Бактерия", "Bacteria"],
    [
      "Yadrosi bo‘lmagan bir hujayrali mikroorganizmlar guruhi.",
      "Группа одноклеточных микроорганизмов без ядра.",
      "A group of single-celled microorganisms that lack a nucleus.",
    ],
    microbiology,
  ),
  entry(
    "virus",
    ["Virus", "Вирус", "Virus"],
    [
      "Hujayra ichida ko‘payadigan, hujayrasiz tuzilishga ega yuqumli agent.",
      "Неклеточный инфекционный агент, размножающийся внутри клетки.",
      "A non-cellular infectious agent that replicates inside a host cell.",
    ],
    microbiology,
  ),
  entry(
    "fungus",
    ["Zamburug‘", "Гриб", "Fungus"],
    [
      "Xitinli hujayra devoriga ega, tayyor organik moddalar bilan oziqlanuvchi eukariot.",
      "Эукариот с хитиновой клеточной стенкой, питающийся готовыми органическими веществами.",
      "A eukaryote with chitin cell walls that feeds on ready-made organic matter.",
    ],
    microbiology,
  ),
  entry(
    "algae",
    ["Suv o‘tlari", "Водоросли", "Algae"],
    [
      "Asosan suvda yashovchi, fotosintez qiluvchi organizmlar guruhi.",
      "Группа преимущественно водных организмов, осуществляющих фотосинтез.",
      "A diverse group of mostly aquatic organisms that carry out photosynthesis.",
    ],
    botany,
  ),
  entry(
    "protozoa",
    ["Sodda hayvonlar", "Простейшие", "Protozoa"],
    [
      "Ko‘pincha geterotrof bo‘lgan bir hujayrali eukariotlar guruhi.",
      "Группа одноклеточных эукариот, чаще всего гетеротрофных.",
      "A group of single-celled eukaryotes, mostly heterotrophic.",
    ],
    microbiology,
  ),
  entry(
    "vertebrate",
    ["Umurtqali", "Позвоночное", "Vertebrate"],
    [
      "Umurtqa pog‘onasiga ega hayvon.",
      "Животное, имеющее позвоночник.",
      "An animal that possesses a vertebral column.",
    ],
    zoology,
  ),
  entry(
    "invertebrate",
    ["Umurtqasiz", "Беспозвоночное", "Invertebrate"],
    [
      "Umurtqa pog‘onasi bo‘lmagan hayvon.",
      "Животное без позвоночника.",
      "An animal without a vertebral column.",
    ],
    zoology,
  ),
  entry(
    "mammal",
    ["Sutemizuvchi", "Млекопитающее", "Mammal"],
    [
      "Sut bezlari orqali bola boquvchi issiqqonli umurtqali.",
      "Теплокровное позвоночное, вскармливающее потомство молоком.",
      "A warm-blooded vertebrate that feeds its young with milk.",
    ],
    zoology,
  ),
  entry(
    "amphibian",
    ["Amfibiya", "Амфибия", "Amphibian"],
    [
      "Suvda va quruqlikda yashovchi, nam terili umurtqali.",
      "Позвоночное с влажной кожей, живущее в воде и на суше.",
      "A vertebrate with moist skin that lives in water and on land.",
    ],
    zoology,
  ),
  entry(
    "reptile",
    ["Reptiliya", "Рептилия", "Reptile"],
    [
      "Quruq, tangachali teriga ega quruqlik umurtqalisi.",
      "Наземное позвоночное с сухой чешуйчатой кожей.",
      "A land vertebrate with dry, scaly skin.",
    ],
    zoology,
  ),
  entry(
    "symbiosis",
    ["Simbioz", "Симбиоз", "Symbiosis"],
    [
      "Ikki tur o‘rtasidagi uzoq muddatli, yaqin o‘zaro ta’sir.",
      "Длительное тесное взаимодействие двух видов.",
      "A close, long-term interaction between two species.",
    ],
    ecology,
  ),
  entry(
    "parasitism",
    ["Parazitlik", "Паразитизм", "Parasitism"],
    [
      "Bir organizm boshqasining hisobidan foyda ko‘radigan simbioz shakli.",
      "Форма симбиоза, при которой один организм получает выгоду за счёт другого.",
      "A form of symbiosis in which one organism benefits at the expense of another.",
    ],
    ecology,
  ),
  entry(
    "homeostasis",
    ["Gomeostaz", "Гомеостаз", "Homeostasis"],
    [
      "Organizm ichki muhitining nisbiy barqarorligini saqlash.",
      "Поддержание относительного постоянства внутренней среды организма.",
      "The maintenance of a relatively stable internal environment.",
    ],
    physiology,
  ),
  entry(
    "hormone",
    ["Gormon", "Гормон", "Hormone"],
    [
      "Bezlar ishlab chiqaradigan va maqsadli hujayralarga ta’sir qiluvchi signal moddasi.",
      "Сигнальное вещество, вырабатываемое железами и действующее на клетки-мишени.",
      "A signalling molecule secreted by glands that acts on target cells.",
    ],
    physiology,
  ),
  entry(
    "neuron",
    ["Neyron", "Нейрон", "Neuron"],
    [
      "Nerv impulslarini uzatuvchi nerv hujayrasi.",
      "Нервная клетка, передающая нервные импульсы.",
      "A nerve cell that transmits electrical impulses.",
    ],
    physiology,
  ),
  entry(
    "blood",
    ["Qon", "Кровь", "Blood"],
    [
      "Kislorod, oziq moddalar va chiqindilarni tashuvchi biriktiruvchi to‘qima.",
      "Соединительная ткань, переносящая кислород, питательные вещества и продукты обмена.",
      "A connective tissue that transports oxygen, nutrients and waste.",
    ],
    physiology,
  ),
  entry(
    "immunity",
    ["Immunitet", "Иммунитет", "Immunity"],
    [
      "Organizmning infeksiyalarga qarshilik ko‘rsatish qobiliyati.",
      "Способность организма сопротивляться инфекциям.",
      "The body’s ability to resist infection.",
    ],
    physiology,
  ),
  entry(
    "vaccine",
    ["Vaksina", "Вакцина", "Vaccine"],
    [
      "Immunitetni oldindan shakllantiruvchi biologik preparat.",
      "Биологический препарат, заранее формирующий иммунитет.",
      "A biological preparation that builds protective immunity in advance.",
    ],
    physiology,
  ),
  entry(
    "biodiversity",
    ["Biologik xilma-xillik", "Биоразнообразие", "Biodiversity"],
    [
      "Genetik, tur va ekotizim darajasidagi hayot xilma-xilligi.",
      "Разнообразие жизни на генетическом, видовом и экосистемном уровнях.",
      "The variety of life at genetic, species and ecosystem levels.",
    ],
    ecology,
  ),
  entry(
    "biotechnology",
    ["Biotexnologiya", "Биотехнология", "Biotechnology"],
    [
      "Tirik tizimlardan foydalanib foydali mahsulot yaratish sohasi.",
      "Область создания полезных продуктов с использованием живых систем.",
      "The field of creating useful products using living systems.",
    ],
    biotech,
  ),
  entry(
    "chlorophyll",
    ["Xlorofill", "Хлорофилл", "Chlorophyll"],
    [
      "Fotosintezda yorug‘likni yutuvchi yashil pigment.",
      "Зелёный пигмент, поглощающий свет при фотосинтезе.",
      "The green pigment that absorbs light during photosynthesis.",
    ],
    botany,
  ),
  entry(
    "stomata",
    ["Og‘izchalar", "Устьица", "Stomata"],
    [
      "Barg epidermisidagi gaz almashinuvini boshqaruvchi teshiklar.",
      "Отверстия в кожице листа, регулирующие газообмен.",
      "Pores in the leaf epidermis that regulate gas exchange.",
    ],
    botany,
  ),
];

export function getDictionaryEntry(id: string) {
  return dictionary.find((item) => item.id === id);
}
