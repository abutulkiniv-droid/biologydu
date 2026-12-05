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

const general: [string, string, string] = ["Umumiy kimyo", "Общая химия", "General Chemistry"];
const atomic: [string, string, string] = ["Atom tuzilishi", "Строение атома", "Atomic Structure"];
const reactions: [string, string, string] = ["Reaksiyalar", "Реакции", "Reactions"];
const solutions: [string, string, string] = ["Eritmalar", "Растворы", "Solutions"];
const inorganic: [string, string, string] = ["Anorganik kimyo", "Неорганическая химия", "Inorganic Chemistry"];
const organic: [string, string, string] = ["Organik kimyo", "Органическая химия", "Organic Chemistry"];

export const dictionary: DictionaryEntry[] = [
  entry(
    "substance",
    ["Modda", "Вещество", "Substance"],
    [
      "O‘ziga xos tarkib va xossalarga ega materiya turi.",
      "Вид материи с определённым составом и свойствами.",
      "A kind of matter with a definite composition and properties.",
    ],
    general,
  ),
  entry(
    "atom",
    ["Atom", "Атом", "Atom"],
    [
      "Elementning kimyoviy xossalarini saqlovchi eng kichik zarrasi.",
      "Мельчайшая частица элемента, сохраняющая его химические свойства.",
      "The smallest particle of an element that keeps its chemical properties.",
    ],
    atomic,
  ),
  entry(
    "molecule",
    ["Molekula", "Молекула", "Molecule"],
    [
      "Kimyoviy bog‘lanish bilan birikkan atomlar guruhi.",
      "Группа атомов, соединённых химической связью.",
      "A group of atoms held together by chemical bonds.",
    ],
    atomic,
  ),
  entry(
    "ion",
    ["Ion", "Ион", "Ion"],
    [
      "Zaryadlangan atom yoki atomlar guruhi.",
      "Заряженный атом или группа атомов.",
      "A charged atom or group of atoms.",
    ],
    atomic,
  ),
  entry(
    "cation",
    ["Kation", "Катион", "Cation"],
    [
      "Musbat zaryadli ion.",
      "Положительно заряженный ион.",
      "A positively charged ion.",
    ],
    atomic,
  ),
  entry(
    "anion",
    ["Anion", "Анион", "Anion"],
    [
      "Manfiy zaryadli ion.",
      "Отрицательно заряженный ион.",
      "A negatively charged ion.",
    ],
    atomic,
  ),
  entry(
    "element",
    ["Kimyoviy element", "Химический элемент", "Chemical element"],
    [
      "Bir xil protonlar soniga ega atomlar turi.",
      "Тип атомов с одинаковым числом протонов.",
      "A type of atom with the same number of protons.",
    ],
    general,
  ),
  entry(
    "periodic-table",
    ["Davriy jadval", "Периодическая таблица", "Periodic table"],
    [
      "Elementlarning atom raqami bo‘yicha tartiblangan jadvali.",
      "Таблица элементов, упорядоченных по атомному номеру.",
      "A table of elements ordered by atomic number.",
    ],
    general,
  ),
  entry(
    "valence",
    ["Valentlik", "Валентность", "Valence"],
    [
      "Atomning boshqa atomlar bilan bog‘lanish qobiliyati.",
      "Способность атома связываться с другими атомами.",
      "An atom's ability to bond with other atoms.",
    ],
    atomic,
  ),
  entry(
    "covalent-bond",
    ["Kovalent bog‘lanish", "Ковалентная связь", "Covalent bond"],
    [
      "Elektronlarni bo‘lishish natijasida hosil bo‘lgan bog‘lanish.",
      "Связь, возникающая при обобществлении электронов.",
      "A bond formed by sharing electrons.",
    ],
    atomic,
  ),
  entry(
    "ionic-bond",
    ["Ion bog‘lanish", "Ионная связь", "Ionic bond"],
    [
      "Qarama-qarshi zaryadli ionlar orasidagi tortishish.",
      "Притяжение между противоположно заряженными ионами.",
      "Attraction between oppositely charged ions.",
    ],
    atomic,
  ),
  entry(
    "reaction",
    ["Kimyoviy reaksiya", "Химическая реакция", "Chemical reaction"],
    [
      "Bir moddaning boshqa moddaga aylanish jarayoni.",
      "Процесс превращения одного вещества в другое.",
      "The process of one substance turning into another.",
    ],
    reactions,
  ),
  entry(
    "oxidation",
    ["Oksidlanish", "Окисление", "Oxidation"],
    [
      "Elektronlarni berish bilan kechadigan jarayon.",
      "Процесс, сопровождающийся отдачей электронов.",
      "A process in which electrons are lost.",
    ],
    reactions,
  ),
  entry(
    "reduction",
    ["Qaytarilish", "Восстановление", "Reduction"],
    [
      "Elektronlarni qabul qilish bilan kechadigan jarayon.",
      "Процесс, сопровождающийся принятием электронов.",
      "A process in which electrons are gained.",
    ],
    reactions,
  ),
  entry(
    "catalyst",
    ["Katalizator", "Катализатор", "Catalyst"],
    [
      "Reaksiyani tezlashtirib, o‘zi sarflanmaydigan modda.",
      "Вещество, ускоряющее реакцию и не расходующееся при этом.",
      "A substance that speeds up a reaction without being used up.",
    ],
    reactions,
  ),
  entry(
    "oxide",
    ["Oksid", "Оксид", "Oxide"],
    [
      "Elementning kislorod bilan birikmasi.",
      "Соединение элемента с кислородом.",
      "A compound of an element with oxygen.",
    ],
    inorganic,
  ),
  entry(
    "acid",
    ["Kislota", "Кислота", "Acid"],
    [
      "Vodorod ionlarini ajratadigan birikma.",
      "Соединение, выделяющее ионы водорода.",
      "A compound that releases hydrogen ions.",
    ],
    inorganic,
  ),
  entry(
    "base",
    ["Asos", "Основание", "Base"],
    [
      "Kislotalar bilan reaksiyaga kirishib tuz hosil qiluvchi modda.",
      "Вещество, реагирующее с кислотами с образованием соли.",
      "A substance that reacts with acids to form a salt.",
    ],
    inorganic,
  ),
  entry(
    "salt",
    ["Tuz", "Соль", "Salt"],
    [
      "Kislota va asos reaksiyasidan hosil bo‘ladigan birikma.",
      "Соединение, образующееся при реакции кислоты и основания.",
      "A compound formed from an acid and a base.",
    ],
    inorganic,
  ),
  entry(
    "corrosion",
    ["Korroziya", "Коррозия", "Corrosion"],
    [
      "Metallarning atrof-muhit ta’sirida yemirilishi.",
      "Разрушение металлов под действием окружающей среды.",
      "The breakdown of metals caused by the environment.",
    ],
    inorganic,
  ),
  entry(
    "alloy",
    ["Qotishma", "Сплав", "Alloy"],
    [
      "Ikki yoki undan ortiq komponentdan tashkil topgan metall material.",
      "Металлический материал из двух или более компонентов.",
      "A metallic material made of two or more components.",
    ],
    inorganic,
  ),
  entry(
    "solution",
    ["Eritma", "Раствор", "Solution"],
    [
      "Erituvchi va erigan moddadan iborat bir jinsli aralashma.",
      "Однородная смесь растворителя и растворённого вещества.",
      "A homogeneous mixture of solvent and solute.",
    ],
    solutions,
  ),
  entry(
    "concentration",
    ["Konsentratsiya", "Концентрация", "Concentration"],
    [
      "Eritmadagi modda miqdorining ko‘rsatkichi.",
      "Показатель количества вещества в растворе.",
      "A measure of how much substance a solution contains.",
    ],
    solutions,
  ),
  entry(
    "organic-compound",
    ["Organik birikma", "Органическое соединение", "Organic compound"],
    [
      "Uglerod atomlarini o‘z ichiga olgan birikma.",
      "Соединение, содержащее атомы углерода.",
      "A compound containing carbon atoms.",
    ],
    organic,
  ),
  entry(
    "hydrocarbon",
    ["Uglevodorod", "Углеводород", "Hydrocarbon"],
    [
      "Faqat uglerod va vodoroddan iborat organik birikma.",
      "Органическое соединение только из углерода и водорода.",
      "An organic compound containing only carbon and hydrogen.",
    ],
    organic,
  ),
  entry(
    "alkane",
    ["Alkan", "Алкан", "Alkane"],
    [
      "Faqat oddiy bog‘lanishli to‘yingan uglevodorod.",
      "Предельный углеводород только с одинарными связями.",
      "A saturated hydrocarbon with only single bonds.",
    ],
    organic,
  ),
  entry(
    "alcohol",
    ["Spirt", "Спирт", "Alcohol"],
    [
      "Gidroksil guruhi —OH bo‘lgan organik birikma.",
      "Органическое соединение с гидроксильной группой —OH.",
      "An organic compound containing the —OH group.",
    ],
    organic,
  ),
  entry(
    "polymer",
    ["Polimer", "Полимер", "Polymer"],
    [
      "Ko‘p marta takrorlanuvchi zvenolardan tuzilgan yirik molekula.",
      "Крупная молекула из множества повторяющихся звеньев.",
      "A large molecule made of many repeating units.",
    ],
    organic,
  ),
  entry(
    "isomer",
    ["Izomer", "Изомер", "Isomer"],
    [
      "Bir xil tarkibli, lekin tuzilishi boshqa birikma.",
      "Соединение того же состава, но иного строения.",
      "A compound with the same composition but a different structure.",
    ],
    organic,
  ),
];