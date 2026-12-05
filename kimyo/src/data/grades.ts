import type { BookCategory, GradeInfo, GradeNumber } from "@/lib/content/types";

export const gradeNumbers: GradeNumber[] = [7, 8, 9, 10, 11];

export const grades: GradeInfo[] = [
  {
    grade: 7,
    name: { uz: "7-sinf", ru: "7 класс", en: "Grade 7" },
    focus: {
      uz: "Kimyo asoslari: moddalar, atomlar, elementlar va aralashmalar bilan birinchi tanishuv.",
      ru: "Первое знакомство с химией: вещества, атомы, элементы и смеси.",
      en: "A first encounter with chemistry: substances, atoms, elements and mixtures.",
    },
  },
  {
    grade: 8,
    name: { uz: "8-sinf", ru: "8 класс", en: "Grade 8" },
    focus: {
      uz: "Davriy qonun, kimyoviy bog‘lanish turlari va eritmalar haqida tizimli bilim.",
      ru: "Периодический закон, виды химической связи и растворы.",
      en: "The periodic law, types of chemical bonding and solutions.",
    },
  },
  {
    grade: 9,
    name: { uz: "9-sinf", ru: "9 класс", en: "Grade 9" },
    focus: {
      uz: "Metallar va nometallar, ularning xossalari, birikmalari va amaliy qo‘llanishi.",
      ru: "Металлы и неметаллы, их свойства, соединения и применение.",
      en: "Metals and non-metals, their properties, compounds and applications.",
    },
  },
  {
    grade: 10,
    name: { uz: "10-sinf", ru: "10 класс", en: "Grade 10" },
    focus: {
      uz: "Organik kimyo asoslari: uglerod birikmalari va uglevodorodlar.",
      ru: "Основы органической химии: соединения углерода и углеводороды.",
      en: "Foundations of organic chemistry: carbon compounds and hydrocarbons.",
    },
  },
  {
    grade: 11,
    name: { uz: "11-sinf", ru: "11 класс", en: "Grade 11" },
    focus: {
      uz: "Spirtlar, kislotalar, oqsillar, uglevodlar va polimerlar — hayot kimyosi.",
      ru: "Спирты, кислоты, белки, углеводы и полимеры — химия жизни.",
      en: "Alcohols, acids, proteins, carbohydrates and polymers — the chemistry of life.",
    },
  },
];

const category = (
  grade: GradeNumber,
  slug: string,
  uz: string,
  ru: string,
  en: string,
): BookCategory => ({
  id: `g${grade}-${slug}`,
  grade,
  name: { uz, ru, en },
});

export const bookCategories: BookCategory[] = [
  category(7, "intro", "Kimyoga kirish", "Введение в химию", "Introduction to Chemistry"),
  category(7, "atoms", "Atomlar va elementlar", "Атомы и элементы", "Atoms and Elements"),
  category(7, "mixtures", "Toza moddalar va aralashmalar", "Чистые вещества и смеси", "Pure Substances and Mixtures"),
  category(7, "lab-safety", "Laboratoriya xavfsizligi", "Лабораторная безопасность", "Laboratory Safety"),
  category(7, "experiments", "Kuzatish va tajriba", "Наблюдение и опыт", "Observation and Experiment"),

  category(8, "periodic-law", "Davriy qonun", "Периодический закон", "Periodic Law"),
  category(8, "atomic-structure", "Atom tuzilishi", "Строение атома", "Atomic Structure"),
  category(8, "bonding", "Kimyoviy bog‘lanish", "Химическая связь", "Chemical Bonding"),
  category(8, "solutions", "Eritmalar", "Растворы", "Solutions"),
  category(8, "redox", "Oksidlanish-qaytarilish", "Окисление и восстановление", "Oxidation and Reduction"),

  category(9, "metals", "Metallar", "Металлы", "Metals"),
  category(9, "nonmetals", "Nometallar", "Неметаллы", "Non-metals"),
  category(9, "electrolytes", "Elektrolitlar", "Электролиты", "Electrolytes"),
  category(9, "salts", "Tuzlar", "Соли", "Salts"),
  category(9, "reactions", "Reaksiya turlari", "Типы реакций", "Reaction Types"),

  category(10, "organic", "Organik kimyo", "Органическая химия", "Organic Chemistry"),
  category(10, "hydrocarbons", "Uglevodorodlar", "Углеводороды", "Hydrocarbons"),
  category(10, "alcohols", "Spirtlar", "Спирты", "Alcohols"),
  category(10, "acids", "Karbon kislotalar", "Карбоновые кислоты", "Carboxylic Acids"),
  category(10, "oil-gas", "Neft va gaz", "Нефть и газ", "Oil and Gas"),

  category(11, "polymers", "Polimerlar", "Полимеры", "Polymers"),
  category(11, "biomolecules", "Oqsillar va uglevodlar", "Белки и углеводы", "Proteins and Carbohydrates"),
  category(11, "synthesis", "Organik sintez", "Органический синтез", "Organic Synthesis"),
  category(11, "technology", "Kimyoviy texnologiya", "Химическая технология", "Chemical Technology"),
  category(11, "environment", "Atrof-muhit kimyosi", "Химия окружающей среды", "Environmental Chemistry"),
];

export function getGradeInfo(grade: number): GradeInfo | undefined {
  return grades.find((item) => item.grade === grade);
}

export function getCategoriesForGrade(grade: number): BookCategory[] {
  return bookCategories.filter((item) => item.grade === grade);
}

export function getCategory(id: string): BookCategory | undefined {
  return bookCategories.find((item) => item.id === id);
}

export const gradeBookPlan: Partial<Record<GradeNumber, number>> = {
  7: 20,
  8: 20,
  9: 20,
  10: 20,
  11: 20,
};